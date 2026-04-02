const { sql, poolPromise } = require('../../config/db');

const userLogout = async (req, res) => {
    try {
        const userId = req.user?.id; // Assuming userId is available from auth middleware

        if (!userId) {
            return res.status(200).json({ success: true, message: "User logged out successfully" });
        }

        const pool = await poolPromise;
        await pool.request()
            .input('userId', sql.Int, userId)
            .query('UPDATE Users SET IsActive = 0 WHERE UserId = @userId');

        res.status(200).json({ success: true, message: "User logged out successfully" });

    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

module.exports = { userLogout };
