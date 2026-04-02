const { sql, poolPromise } = require('../../config/db');

const addTrade = async (req, res) => {
    let transaction;
    try {
        const {
            user: userId,
            symbol,
            side,
            quantity,
            openDate,
            closeDate,
            entryPrice,
            exitPrice,
            stopLoss,
            takeProfit,
            commission,
            fees,
            riskAmount,
            riskReward,
            pnl,
            setupType,
            timeframe,
            marketCondition,
            tradingSession,
            tradeGrade,
            confidence,
            setupQuality,
            execution,
            emotionalState,
            psychology,
            preTradeNotes,
            postTradeNotes,
            mistakes,
            lessons,
            newsEvents,
            economicEvents,
            brokenRules,
            status,
            tags,
            accounts,
            images
        } = req.body;

        // Basic validation
        if (!userId || !symbol || !side || !quantity || !openDate) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields: user, symbol, side, quantity, and openDate are required."
            });
        }

        const pool = await poolPromise;
        transaction = new sql.Transaction(pool);
        await transaction.begin();

        const request = new sql.Request(transaction);

        // Insert main trade record
        const tradeInsertQuery = `
            INSERT INTO Trades (
                UserId, Symbol, Side, Quantity, OpenDate, CloseDate, EntryPrice, ExitPrice, 
                StopLoss, TakeProfit, Commission, Fees, RiskAmount, RiskReward, Pnl, 
                SetupType, Timeframe, MarketCondition, TradingSession, TradeGrade, 
                Confidence, SetupQuality, Execution, EmotionalState, 
                Greed, Fear, Fomo, Revenge, Overconfidence, Patience,
                PreTradeNotes, PostTradeNotes, Status
            ) 
            OUTPUT INSERTED.TradeId
            VALUES (
                @userId, @symbol, @side, @quantity, @openDate, @closeDate, @entryPrice, @exitPrice,
                @stopLoss, @takeProfit, @commission, @fees, @riskAmount, @riskReward, @pnl,
                @setupType, @timeframe, @marketCondition, @tradingSession, @tradeGrade,
                @confidence, @setupQuality, @execution, @emotionalState,
                @greed, @fear, @fomo, @revenge, @overconfidence, @patience,
                @preTradeNotes, @postTradeNotes, @status
            )`;

        request.input('userId', sql.Int, userId)
            .input('symbol', sql.NVarChar, symbol)
            .input('side', sql.NVarChar, side)
            .input('quantity', sql.Decimal(18, 8), quantity)
            .input('openDate', sql.Date, openDate)
            .input('closeDate', sql.Date, closeDate || null)
            .input('entryPrice', sql.Decimal(18, 8), entryPrice || null)
            .input('exitPrice', sql.Decimal(18, 8), exitPrice || null)
            .input('stopLoss', sql.Decimal(18, 8), stopLoss || null)
            .input('takeProfit', sql.Decimal(18, 8), takeProfit || null)
            .input('commission', sql.Decimal(18, 4), commission || null)
            .input('fees', sql.Decimal(18, 4), fees || null)
            .input('riskAmount', sql.Decimal(18, 4), riskAmount || null)
            .input('riskReward', sql.Decimal(18, 4), riskReward || null)
            .input('pnl', sql.Decimal(18, 4), pnl || 0)
            .input('setupType', sql.NVarChar, setupType || null)
            .input('timeframe', sql.NVarChar, timeframe || null)
            .input('marketCondition', sql.NVarChar, marketCondition || null)
            .input('tradingSession', sql.NVarChar, tradingSession || null)
            .input('tradeGrade', sql.NVarChar, tradeGrade || null)
            .input('confidence', sql.Int, confidence || null)
            .input('setupQuality', sql.Int, setupQuality || null)
            .input('execution', sql.Int, execution || null)
            .input('emotionalState', sql.NVarChar, emotionalState || null)
            .input('greed', sql.Bit, psychology?.greed || false)
            .input('fear', sql.Bit, psychology?.fear || false)
            .input('fomo', sql.Bit, psychology?.fomo || false)
            .input('revenge', sql.Bit, psychology?.revenge || false)
            .input('overconfidence', sql.Bit, psychology?.overconfidence || false)
            .input('patience', sql.Bit, psychology?.patience || false)
            .input('preTradeNotes', sql.NVarChar, preTradeNotes || null)
            .input('postTradeNotes', sql.NVarChar, postTradeNotes || null)
            .input('status', sql.NVarChar, status || null);

        const tradeResult = await request.query(tradeInsertQuery);
        const tradeId = tradeResult.recordset[0].TradeId;

        // Insert Array fields (Mistakes, Lessons, Tags, etc.)
        const insertArrayValues = async (items, category) => {
            if (items && Array.isArray(items)) {
                for (const value of items) {
                    const arrayReq = new sql.Request(transaction);
                    await arrayReq.input('tradeId', sql.Int, tradeId)
                        .input('category', sql.NVarChar, category)
                        .input('value', sql.NVarChar, value)
                        .query('INSERT INTO TradeArrays (TradeId, Category, Value) VALUES (@tradeId, @category, @value)');
                }
            }
        };

        await insertArrayValues(mistakes, 'Mistake');
        await insertArrayValues(lessons, 'Lesson');
        await insertArrayValues(newsEvents, 'News');
        await insertArrayValues(economicEvents, 'Economic');
        await insertArrayValues(tags, 'Tag');
        await insertArrayValues(brokenRules, 'Broken Rule');
        await insertArrayValues(accounts, 'Account');

        // Insert Images
        if (images && Array.isArray(images)) {
            for (const img of images) {
                const imgReq = new sql.Request(transaction);
                await imgReq.input('tradeId', sql.Int, tradeId)
                    .input('externalId', sql.NVarChar, img.id)
                    .input('url', sql.NVarChar, img.url)
                    .input('base64Data', sql.NVarChar, img.base64Data)
                    .input('timeframe', sql.NVarChar, img.timeframe)
                    .input('description', sql.NVarChar, img.description)
                    .query('INSERT INTO TradeImages (TradeId, ExternalId, Url, Base64Data, Timeframe, Description) VALUES (@tradeId, @externalId, @url, @base64Data, @timeframe, @description)');
            }
        }

        await transaction.commit();

        res.status(201).json({
            success: true,
            message: "Trade added successfully",
            tradeId
        });
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error("Add Trade Error:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

module.exports = { addTrade };
