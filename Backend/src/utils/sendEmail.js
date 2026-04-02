const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
    try {
        const transporter = nodemailer.createTransport({
            host: "smtp.hostinger.com",
            port: 587,
            secure: false,
            auth: {
                user: "kalyan@tanalysis.in",
                pass: "Kalyan@123"
            }
        });

        const mailOptions = {
            from: "kalyan@tanalysis.in",
            to,
            subject,
            text
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.log(error);
    }
}
module.exports = { sendEmail };   
