const { sql, poolPromise } = require('../../config/db');
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const resetPassword = async (req, res) => {
    const { password } = req.body;
    const resetToken = req.params.resetToken;

    try {
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        const pool = await poolPromise;
        const result = await pool.request()
            .input('token', sql.NVarChar, hashedToken)
            .query('SELECT * FROM Users WHERE ResetPasswordToken = @token AND ResetPasswordExpire > GETDATE()');

        const user = result.recordset[0];
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired reset token" });
        }

        // Hash new password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Update User
        await pool.request()
            .input('userId', sql.Int, user.UserId)
            .input('password', sql.NVarChar, hashedPassword)
            .query('UPDATE Users SET Password = @password, ResetPasswordToken = NULL, ResetPasswordExpire = NULL WHERE UserId = @userId');

        res.status(200).json({ success: true, message: "Password reset successfully" });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

module.exports = { resetPassword };