const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, html) => {
  console.log("📤 Sending email to:", to);

  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    html
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent to:", to);
  } catch (err) {
    console.error("❌ Email sending error:", err);
  }
};

module.exports = sendEmail;

