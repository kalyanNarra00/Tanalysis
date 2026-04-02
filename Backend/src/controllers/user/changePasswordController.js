const { sql, poolPromise } = require('../../config/db');
const bcrypt = require('bcrypt');

const changePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Both current password and new password are required'
            });
        }

        const pool = await poolPromise;
        const result = await pool.request()
            .input('userId', sql.Int, userId)
            .query('SELECT * FROM Users WHERE UserId = @userId');

        const user = result.recordset[0];

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const isPasswordValid = await bcrypt.compare(currentPassword, user.Password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid current password' });
        }

        const saltRounds = 10;
        const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

        await pool.request()
            .input('userId', sql.Int, userId)
            .input('password', sql.NVarChar, hashedNewPassword)
            .query('UPDATE Users SET Password = @password WHERE UserId = @userId');

        res.status(200).json({
            success: true,
            message: 'Password updated successfully'
        });

    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during password update',
            error: error.message
        });
    }
};

module.exports = { changePassword };
