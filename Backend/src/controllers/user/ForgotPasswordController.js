const { sql, poolPromise } = require('../../config/db');
const crypto = require('crypto');
const sendEmail = require('../../utils/sendEmail');

const forgotPaaword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is Required" });
        }

        const pool = await poolPromise;
        const result = await pool.request()
            .input('email', sql.NVarChar, email)
            .query('SELECT * FROM Users WHERE Email = @email');

        const user = result.recordset[0];
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(20).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        const expireDate = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

        // Save to DB
        await pool.request()
            .input('userId', sql.Int, user.UserId)
            .input('token', sql.NVarChar, hashedToken)
            .input('expire', sql.DateTime, expireDate)
            .query('UPDATE Users SET ResetPasswordToken = @token, ResetPasswordExpire = @expire WHERE UserId = @userId');

        const resetPasswordUrl = `http://localhost:5173/reset-password/${resetToken}`;
        const message = `Please click on the link to reset your password: ${resetPasswordUrl}`;

        try {
            await sendEmail(user.Email, "Reset Password", message);
            return res.status(200).json({ success: true, message: "Reset password link sent to your email" });
        } catch (error) {
            // Clear token if email fails
            await pool.request()
                .input('userId', sql.Int, user.UserId)
                .query('UPDATE Users SET ResetPasswordToken = NULL, ResetPasswordExpire = NULL WHERE UserId = @userId');

            console.error('Email send error:', error);
            return res.status(500).json({ success: false, message: "Failed to send reset password link" });
        }
    } catch (error) {
        console.error('Forgot password error:', error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

module.exports = { forgotPaaword };
