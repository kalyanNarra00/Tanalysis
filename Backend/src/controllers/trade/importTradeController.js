const { GoogleGenerativeAI } = require('@google/generative-ai');
const { sql, poolPromise } = require('../../config/db');

const MODEL_ID = 'gemini-1.5-flash';

const GEMINI_VISION_PROMPT = `ROLE:
You are an expert VISION + OCR financial data extraction model. Your ONLY goal is to read the trade history TABLE shown in the provided image and output a precise structured JSON array. You must be completely accurate and not hallucinate any data.

TARGET SCHEMA (array of objects, order preserved top-to-bottom as in the table):
[
  {
    "symbol": "STRING",
    "side": "BUY|SELL",
    "quantity": NUMBER,
    "openDate": "YYYY-MM-DDTHH:MM:SS",
    "closeDate": "YYYY-MM-DDTHH:MM:SS",
    "entryPrice": NUMBER,
    "exitPrice": NUMBER,
    "fee": NUMBER,
    "swap": NUMBER,
    "pnl": NUMBER
  }
]


FIELD INTERPRETATION:
- symbol: Instrument ticker exactly as shown (e.g., XAUUSD). Uppercase if clearly uppercase; do NOT invent.
- side: MUST be BUY or SELL (map LONG -> BUY, SHORT -> SELL if those appear). If ambiguous, skip the row.
- quantity: Numeric size/lot. If unreadable, skip the row (do not guess). Accept decimals.
- openDate / closeDate: See DATE COMPLETION ALGORITHM below.
- entryPrice / exitPrice: Prices as decimals. Strip currency symbols ($, €) and commas. If a thousands separator or decimal point appears, interpret according to standard US/ISO formatting (e.g., 3,344.78 -> 3344.78).
- fee: Commission or fee column value. Preserve sign. If shown in parenthesis (0.80), treat as -0.80. If blank, default to 0.
- swap: Overnight swap/financing. If absent or blank, default to 0.
- pnl: Profit/Loss value for that row. Preserve sign. Parentheses or a leading minus sign means negative. If colored red and no sign, assume negative.

DATE COMPLETION ALGORITHM (CRITICAL):
For this task, the current date is August 25, 2025. Use these components to complete any missing date information:
- CurrentYear: \`2025\`
- CurrentMonth: \`08\`
- CurrentDay: \`25\`

1. Full Datetime Provided: If a cell has a full datetime with a 4-digit year (e.g., \`2024-12-15 17:18\`), use it exactly as provided, even if the year is not 2025.
2. Year is Missing: If a cell has a month and day but no year (e.g., \`08-20 17:18\`), complete it using \`CurrentYear\`. Result: \`2025-08-20T17:18:00\`.
3. Year and Month are Missing: If a cell has only a time (e.g., \`17:01\`), complete it using \`CurrentYear\`, \`CurrentMonth\`, and \`CurrentDay\`. Result: \`2025-08-25T17:01:00\`.
4. Formatting: Always output the full ISO 8601 format: \`YYYY-MM-DDTHH:MM:SS\`. If seconds are missing, use \`:00\`.
5. Blank Close Date: If the close date/time cell is blank, set \`closeDate\` to be the same as the \`openDate\`.

STRICT OUTPUT RULES:
- Return ONLY a valid JSON array.
- Do not include any leading/trailing text, explanations, or markdown fences (\`\`\`json\`\`\`).
- Every object in the array must include all keys defined in the schema.
- If no valid trade rows can be extracted, output an empty array \`[]\`.`;

const importTradesFromImage = async (req, res) => {
    let transaction;
    try {
        const { imageBase64, userId } = req.body;

        if (!imageBase64 || !userId) {
            return res.status(400).json({ success: false, message: 'Image base64 data and User ID are required' });
        }

        const cleanedBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey || apiKey === 'your_gemini_api_key_here') {
            return res.status(500).json({ success: false, message: 'Gemini API key not configured' });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: MODEL_ID });

        console.log('Extracting trades from image via Gemini...');
        const result = await model.generateContent([
            GEMINI_VISION_PROMPT,
            { inlineData: { data: cleanedBase64, mimeType: 'image/png' } }
        ]);

        const responseText = result.response.text().trim();
        let extractedTrades;
        try {
            const firstOpen = responseText.indexOf('[');
            const lastClose = responseText.lastIndexOf(']');
            extractedTrades = JSON.parse(responseText.slice(firstOpen, lastClose + 1));
        } catch (parseError) {
            return res.status(502).json({ success: false, message: 'Failed to extract JSON from Gemini' });
        }

        if (!Array.isArray(extractedTrades)) {
            return res.status(502).json({ success: false, message: 'Extracted data is not an array' });
        }

        const pool = await poolPromise;
        transaction = new sql.Transaction(pool);
        await transaction.begin();

        const savedTrades = [];
        for (const tradeData of extractedTrades) {
            const request = new sql.Request(transaction);
            const query = `
                INSERT INTO Trades (
                    UserId, Symbol, Side, Quantity, OpenDate, CloseDate, 
                    EntryPrice, ExitPrice, Pnl, Status, Fees
                )
                OUTPUT INSERTED.TradeId
                VALUES (
                    @userId, @symbol, @side, @quantity, @openDate, @closeDate, 
                    @entryPrice, @exitPrice, @pnl, @status, @fees
                )`;

            request.input('userId', sql.Int, userId)
                .input('symbol', sql.NVarChar, tradeData.symbol)
                .input('side', sql.NVarChar, tradeData.side)
                .input('quantity', sql.Decimal(18, 8), tradeData.quantity)
                .input('openDate', sql.Date, tradeData.openDate.split('T')[0])
                .input('closeDate', sql.Date, tradeData.closeDate ? tradeData.closeDate.split('T')[0] : null)
                .input('entryPrice', sql.Decimal(18, 8), tradeData.entryPrice || null)
                .input('exitPrice', sql.Decimal(18, 8), tradeData.exitPrice || null)
                .input('pnl', sql.Decimal(18, 4), tradeData.pnl || 0)
                .input('status', sql.NVarChar, tradeData.closeDate ? 'CLOSED' : 'OPEN')
                .input('fees', sql.Decimal(18, 4), (tradeData.fee || 0) + (tradeData.swap || 0));

            const insertResult = await request.query(query);
            savedTrades.push({ id: insertResult.recordset[0].TradeId, ...tradeData });
        }

        await transaction.commit();

        res.status(200).json({
            success: true,
            message: `Successfully imported ${savedTrades.length} trades.`,
            data: savedTrades
        });

    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error('Import trades error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during trade import',
            error: error.message
        });
    }
};

module.exports = { importTradesFromImage };
