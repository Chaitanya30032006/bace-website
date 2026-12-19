const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD // Gmail App Password
  }
});

async function sendPasswordResetEmail(toEmail, resetToken, userName) {
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/forgot-password?token=${resetToken}`;

  const mailOptions = {
    from: `"BACE Devotee Portal" <${process.env.SMTP_EMAIL}>`,
    to: toEmail,
    subject: 'Password Reset Request - BACE Devotee Portal',
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; border: 1px solid #eee; border-radius: 12px;">
        <h2 style="color: #c2410c; margin-bottom: 8px;">Hare Krishna${userName ? `, ${userName}` : ''}!</h2>
        <p style="color: #475569; font-size: 14px;">You requested a password reset for your BACE Devotee Portal account.</p>
        <p style="color: #475569; font-size: 14px;">Click the button below to reset your password. This link expires in 1 hour.</p>
        <a href="${resetUrl}" style="display: inline-block; margin: 20px 0; padding: 12px 28px; background: linear-gradient(to right, #ea580c, #d97706); color: white; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px;">
          Reset Password
        </a>
        <p style="color: #94a3b8; font-size: 12px;">If you didn't request this, you can safely ignore this email.</p>
        <p style="color: #94a3b8; font-size: 11px; margin-top: 24px; border-top: 1px solid #eee; padding-top: 12px;">
          — BACE Devotee Portal Team
        </p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
}

async function sendBirthdayEmail({ toEmail, userName, quote, quoteSource }) {
  const displayName = userName || 'Devotee';

  const mailOptions = {
    from: `"BACE Devotee Portal" <${process.env.SMTP_EMAIL}>`,
    to: toEmail,
    subject: `Happy Birthday, ${displayName}! Hare Krishna from Mayapur BACE`,
    html: `
      <div style="font-family: Georgia, 'Times New Roman', serif; max-width: 560px; margin: 0 auto; padding: 0; background: #fffaf3; border: 1px solid #f3e0c4; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #c2410c, #d97706); padding: 28px 24px; text-align: center;">
          <p style="margin: 0 0 6px; color: #ffedd5; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; font-family: Arial, sans-serif;">Mayapur BACE</p>
          <h1 style="margin: 0; color: #ffffff; font-size: 26px;">Happy Birthday, ${displayName}</h1>
          <p style="margin: 10px 0 0; color: #ffedd5; font-size: 14px; font-family: Arial, sans-serif;">Hare Krishna</p>
        </div>
        <div style="padding: 28px 24px;">
          <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 16px;">
            Dear ${displayName},
          </p>
          <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">
            The devotees of Mayapur BACE wish you a blessed birthday. May this year bring you stronger devotion, good association, and steady progress in Krishna consciousness.
          </p>
          <div style="background: #fff7ed; border-left: 4px solid #ea580c; padding: 16px 18px; border-radius: 8px; margin: 0 0 20px;">
            <p style="margin: 0 0 10px; color: #9a3412; font-size: 12px; letter-spacing: 1px; text-transform: uppercase; font-family: Arial, sans-serif;">A thought from Srila Prabhupada</p>
            <p style="margin: 0; color: #1e293b; font-size: 16px; line-height: 1.7; font-style: italic;">
              "${quote}"
            </p>
            <p style="margin: 10px 0 0; color: #9a3412; font-size: 12px; font-family: Arial, sans-serif;">
              ${quoteSource}
            </p>
          </div>
          <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0;">
            Your servant in the service of the Vaishnavas,<br/>
            Mayapur BACE
          </p>
        </div>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
}

module.exports = { sendPasswordResetEmail, sendBirthdayEmail };
