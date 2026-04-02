const { sql, poolPromise } = require('../../config/db');
const tradeCache = require('../../utils/cache');

const getTrades = async (req, res) => {
    try {
        const { userId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 100;
        const skip = (page - 1) * limit;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: 'User ID is required'
            });
        }

        // Cache first page for quick dashboard loads
        const cacheKey = `trades_${userId}_${page}_${limit}`;
        if (page === 1) {
            const cachedData = tradeCache.get(cacheKey);
            if (cachedData) {
                return res.status(200).json(cachedData);
            }
        }

        const pool = await poolPromise;

        // Get total count for frontend pagination logic
        const countResult = await pool.request()
            .input('userId', sql.Int, userId)
            .query('SELECT COUNT(*) as total FROM Trades WHERE UserId = @userId');
        const totalCount = countResult.recordset[0].total;

        // Get paginated trades (excluding potentially huge/unnecessary fields if applicable)
        const result = await pool.request()
            .input('userId', sql.Int, userId)
            .input('skip', sql.Int, skip)
            .input('limit', sql.Int, limit)
            .query(`
                SELECT * FROM Trades 
                WHERE UserId = @userId 
                ORDER BY OpenDate DESC
                OFFSET @skip ROWS FETCH NEXT @limit ROWS ONLY
            `);

        const trades = result.recordset;

        const responseData = {
            success: true,
            count: trades.length,
            totalCount,
            totalPages: Math.ceil(totalCount / limit),
            currentPage: page,
            trades
        };

        if (page === 1) {
            tradeCache.set(cacheKey, responseData);
        }

        res.status(200).json(responseData);
    } catch (error) {
        console.error('Error in getTrades:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

const clearTradeCache = (userId) => {
    // Basic cache invalidation strategy
    const keys = tradeCache.keys();
    keys.forEach(key => {
        if (key.startsWith(`trades_${userId}`)) {
            tradeCache.del(key);
        }
    });
};

module.exports = {
    getTrades,
    clearTradeCache
};
