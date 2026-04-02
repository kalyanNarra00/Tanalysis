const { sql, poolPromise } = require('../../config/db');

const wipeUserData = async (req, res) => {
    try {
        const userId = req.user.id; // Using req.user.id from protect middleware

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: 'User ID is required'
            });
        }

        const pool = await poolPromise;

        // Delete all trades for the user
        await pool.request()
            .input('UserId', sql.Int, userId)
            .query('DELETE FROM Trades WHERE UserId = @UserId');

        // Note: You can also choose to delete Accounts or other user-associated data here if needed.
        // await pool.request()
        //     .input('UserId', sql.Int, userId)
        //     .query('DELETE FROM Accounts WHERE UserId = @UserId');

        res.status(200).json({
            success: true,
            message: 'All user data wiped successfully'
        });

    } catch (error) {
        console.error('Error in wipeUserData:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

module.exports = {
    wipeUserData
};
