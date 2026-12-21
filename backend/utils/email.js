const nodemailer = require('nodemailer');

function getSenderEmail() {
  return process.env.BREVO_SENDER_EMAIL || process.env.SMTP_EMAIL || '';
}

function isEmailConfigured() {
  if (process.env.BREVO_API_KEY && getSenderEmail()) return true;
  return Boolean(process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD);
}

function getFrontendUrl() {
  if (process.env.FRONTEND_URL) return process.env.FRONTEND_URL.replace(/\/$/, '');
  const firstOrigin = (process.env.CORS_ORIGINS || '').split(',').map((value) => value.trim()).find(Boolean);
  return firstOrigin || 'http://localhost:5173';
}

function createSmtpTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_PORT || 465) === '465',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });
}

async function sendViaBrevo({ toEmail, subject, html }) {
  const senderEmail = getSenderEmail();
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': process.env.BREVO_API_KEY
    },
    body: JSON.stringify({
      sender: { name: 'BACE Devotee Portal', email: senderEmail },
      to: [{ email: toEmail }],
      subject,
      htmlContent: html
    })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Brevo email API failed with status ${response.status}`);
  }
}

async function sendViaSmtp({ toEmail, subject, html }) {
  const transporter = createSmtpTransporter();
  await transporter.sendMail({
    from: `"BACE Devotee Portal" <${process.env.SMTP_EMAIL}>`,
    to: toEmail,
    subject,
    html
  });
}

async function sendMail({ toEmail, subject, html }) {
  if (process.env.BREVO_API_KEY) {
    await sendViaBrevo({ toEmail, subject, html });
    return;
  }

  if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
    await sendViaSmtp({ toEmail, subject, html });
    return;
  }

  throw new Error('Email is not configured. Set BREVO_API_KEY or SMTP_EMAIL and SMTP_PASSWORD.');
}

async function sendPasswordResetEmail(toEmail, resetToken, userName) {
  const resetUrl = `${getFrontendUrl()}/forgot-password?token=${resetToken}`;

  await sendMail({
    toEmail,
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
  });
}

async function sendBirthdayEmail({ toEmail, userName, quote, quoteSource }) {
  const displayName = userName || 'Devotee';

  await sendMail({
    toEmail,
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
  });
}

module.exports = { sendPasswordResetEmail, sendBirthdayEmail, isEmailConfigured };
