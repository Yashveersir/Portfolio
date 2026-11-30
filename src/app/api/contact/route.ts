import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import mongoose from 'mongoose';

/* ── MongoDB Connection (singleton) ── */
async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('⚠️ MONGO_URI not set — skipping database.');
    return;
  }
  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB error:', err);
  }
}

/* ── Message Schema ── */
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Message =
  mongoose.models.Message || mongoose.model('Message', messageSchema);

/* ── Nodemailer Transporter ── */
function getTransporter() {
  if (process.env.BREVO_SMTP_KEY) {
    return nodemailer.createTransport({
      host: 'smtp-relay.brevo.com',
      port: 587,
      auth: {
        user: process.env.BREVO_SMTP_USER || process.env.EMAIL_USER,
        pass: process.env.BREVO_SMTP_KEY,
      },
    });
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

/* ── Professional Email Templates ── */
function senderConfirmationHtml(name: string, message: string) {
  return `
  <div style="background-color: #0b0f19; padding: 40px 10px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f8fafc;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #111827; border-radius: 14px; overflow: hidden; border: 1px solid #1f2937; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5); margin: 0 auto;">
      <tr>
        <td height="5" style="background: linear-gradient(90deg, #06b6d4 0%, #6366f1 50%, #8b5cf6 100%);"></td>
      </tr>
      <tr>
        <td style="padding: 36px 40px 20px 40px; text-align: center;">
          <div style="display: inline-block; padding: 12px; background-color: rgba(6, 182, 212, 0.1); border-radius: 50%; margin-bottom: 16px; border: 1px solid rgba(6, 182, 212, 0.25);">
            <span style="font-size: 28px; line-height: 1;">✉️</span>
          </div>
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">Message Secured</h1>
          <p style="color: #94a3b8; font-size: 13px; margin: 8px 0 0 0; text-transform: uppercase; letter-spacing: 1px;">Yashveer Singh Portfolio</p>
        </td>
      </tr>
      <tr>
        <td style="padding: 20px 40px 30px 40px;">
          <p style="color: #e2e8f0; font-size: 16px; line-height: 1.6; margin: 0 0 16px 0;">
            Hi <strong style="color: #38bdf8;">${name}</strong>,
          </p>
          <p style="color: #94a3b8; font-size: 15px; line-height: 1.6; margin: 0 0 24px 0;">
            Thank you for reaching out! I have received your message and will get back to you shortly. For your records, here is a copy of your transmission:
          </p>
          <div style="background-color: #030712; border-left: 4px solid #06b6d4; border-top: 1px solid #1f2937; border-right: 1px solid #1f2937; border-bottom: 1px solid #1f2937; padding: 18px 20px; border-radius: 8px; margin-bottom: 28px;">
            <p style="margin: 0 0 8px 0; font-size: 11px; color: #06b6d4; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px;">Your Message</p>
            <p style="color: #f1f5f9; font-size: 14px; margin: 0; line-height: 1.6; white-space: pre-wrap; font-style: italic;">"${message}"</p>
          </div>
          <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td align="center">
                <a href="https://yashveersingh.xyz" style="display: inline-block; background-color: #06b6d4; color: #04060c; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; margin: 4px;">
                  Explore Portfolio ↗
                </a>
                <a href="https://www.linkedin.com/in/yashveer-singh-41bb36280" style="display: inline-block; background-color: #1f2937; color: #ffffff; border: 1px solid #374151; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 13px; margin: 4px;">
                  Connect on LinkedIn
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="background-color: #0a0f1d; padding: 24px 40px; text-align: center; border-top: 1px solid #1f2937;">
          <p style="margin: 0; color: #94a3b8; font-size: 13px;">Best regards,</p>
          <p style="margin: 4px 0 0 0; color: #ffffff; font-size: 15px; font-weight: 700;">Yashveer Singh</p>
          <p style="margin: 2px 0 0 0; color: #06b6d4; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Full Stack Software Engineer</p>
          <p style="margin: 16px 0 0 0; color: #4b5563; font-size: 11px;">Automated notification via <a href="https://yashveersingh.xyz" style="color: #6366f1; text-decoration: none;">yashveersingh.xyz</a>.</p>
        </td>
      </tr>
    </table>
  </div>`;
}

function ownerNotificationHtml(name: string, email: string, message: string) {
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  return `
  <div style="background-color: #0b0f19; padding: 40px 10px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f8fafc;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #111827; border-radius: 14px; overflow: hidden; border: 1px solid #1f2937; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5); margin: 0 auto;">
      <tr>
        <td height="5" style="background: linear-gradient(90deg, #f59e0b 0%, #ef4444 50%, #ec4899 100%);"></td>
      </tr>
      <tr>
        <td style="padding: 36px 40px 20px 40px; text-align: center;">
          <div style="display: inline-block; padding: 12px; background-color: rgba(245, 158, 11, 0.1); border-radius: 50%; margin-bottom: 16px; border: 1px solid rgba(245, 158, 11, 0.25);">
            <span style="font-size: 28px; line-height: 1;">🔔</span>
          </div>
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">New Portfolio Inquiry</h1>
          <p style="color: #94a3b8; font-size: 12px; margin: 8px 0 0 0; font-family: monospace;">${timestamp} IST</p>
        </td>
      </tr>
      <tr>
        <td style="padding: 20px 40px 30px 40px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f2937; color: #94a3b8; font-size: 11px; font-weight: 700; text-transform: uppercase; width: 110px; letter-spacing: 1px;">From</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f2937; color: #94a3b8; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #1f2937; color: #38bdf8; font-size: 15px; font-weight: 600;">
                <a href="mailto:${email}" style="color: #38bdf8; text-decoration: none;">${email}</a>
              </td>
            </tr>
          </table>
          
          <div style="background-color: #030712; border-left: 4px solid #f59e0b; border-top: 1px solid #1f2937; border-right: 1px solid #1f2937; border-bottom: 1px solid #1f2937; padding: 18px 20px; border-radius: 8px; margin-bottom: 28px;">
            <p style="margin: 0 0 8px 0; font-size: 11px; color: #f59e0b; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px;">Message</p>
            <p style="color: #f1f5f9; font-size: 14px; margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          
          <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td align="center">
                <a href="mailto:${email}?subject=Re: Portfolio Inquiry&body=Hi ${encodeURIComponent(name)},%0D%0A%0D%0A" style="display: inline-block; background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); color: #ffffff; padding: 13px 30px; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 14px rgba(6, 182, 212, 0.3);">
                  ⚡ Quick Reply to ${name}
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="background-color: #0a0f1d; padding: 20px 40px; text-align: center; border-top: 1px solid #1f2937;">
          <p style="margin: 0; color: #4b5563; font-size: 11px;">Sent from the automated contact dispatcher on <a href="https://yashveersingh.xyz" style="color: #6366f1; text-decoration: none;">yashveersingh.xyz</a>.</p>
        </td>
      </tr>
    </table>
  </div>`;
}

/* ── POST /api/contact ── */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      );
    }

    // Server-side validation
    const trimmedName = String(name).trim();
    const trimmedEmail = String(email).trim();
    const trimmedMessage = String(message).trim();

    if (trimmedName.length > 100) {
      return NextResponse.json({ error: 'Name is too long (max 100 chars).' }, { status: 400 });
    }
    if (trimmedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }
    if (trimmedMessage.length < 10) {
      return NextResponse.json({ error: 'Message too short (min 10 chars).' }, { status: 400 });
    }
    if (trimmedMessage.length > 2000) {
      return NextResponse.json({ error: 'Message too long (max 2000 chars).' }, { status: 400 });
    }

    // Basic sanitization — strip HTML tags to prevent XSS in email templates
    const sanitize = (s: string) => s.replace(/<[^>]*>/g, '');
    const safeName = sanitize(trimmedName);
    const safeEmail = trimmedEmail; // Already validated format
    const safeMessage = sanitize(trimmedMessage);

    // 1. Save to MongoDB
    try {
      await connectDB();
      await Message.create({ name: safeName, email: safeEmail, message: safeMessage });
      console.log(`✅ Message from ${safeName} saved to MongoDB`);
    } catch (dbErr) {
      console.error('⚠️ DB save failed (continuing):', dbErr);
    }

    // 2. Send emails
    const senderEmail = process.env.BREVO_SMTP_USER || process.env.EMAIL_USER;
    const recipientEmail = process.env.EMAIL_USER || process.env.BREVO_SMTP_USER;
    const hasBrevoApi = !!process.env.BREVO_API_KEY;
    const hasEmailConfig = hasBrevoApi ||
                           (process.env.BREVO_SMTP_KEY && senderEmail) ||
                           (process.env.EMAIL_USER && process.env.EMAIL_PASS);

    if (hasEmailConfig) {
      try {
        if (!senderEmail || !recipientEmail) {
          throw new Error('Missing sender or recipient email address configuration.');
        }

        if (hasBrevoApi) {
          const url = 'https://api.brevo.com/v3/smtp/email';
          const apiKey = process.env.BREVO_API_KEY!;
          
          await Promise.all([
            // Confirmation to sender
            fetch(url, {
              method: 'POST',
              headers: {
                'accept': 'application/json',
                'api-key': apiKey,
                'content-type': 'application/json',
              },
              body: JSON.stringify({
                sender: { name: 'Yashveer Singh', email: senderEmail },
                to: [{ email: safeEmail, name: safeName }],
                subject: '✅ Message Received — Yashveer Singh',
                htmlContent: senderConfirmationHtml(safeName, safeMessage),
              }),
            }).then(async (res) => {
              if (!res.ok) {
                const err = await res.text();
                throw new Error(`Brevo API Sender Confirmation Error: ${err}`);
              }
            }),
            // Notification to owner
            fetch(url, {
              method: 'POST',
              headers: {
                'accept': 'application/json',
                'api-key': apiKey,
                'content-type': 'application/json',
              },
              body: JSON.stringify({
                sender: { name: 'Portfolio Alert', email: senderEmail },
                to: [{ email: recipientEmail, name: 'Yashveer Singh' }],
                subject: `🔔 New Contact: ${safeName}`,
                htmlContent: ownerNotificationHtml(safeName, safeEmail, safeMessage),
              }),
            }).then(async (res) => {
              if (!res.ok) {
                const err = await res.text();
                throw new Error(`Brevo API Owner Notification Error: ${err}`);
              }
            }),
          ]);
          console.log(`✉️ Emails sent via Brevo API to ${safeEmail} and owner`);
        } else {
          // SMTP Fallback
          const transporter = getTransporter();
          await Promise.all([
            // Confirmation to sender
            transporter.sendMail({
              from: `"Yashveer Singh" <${senderEmail}>`,
              to: safeEmail,
              subject: '✅ Message Received — Yashveer Singh',
              html: senderConfirmationHtml(safeName, safeMessage),
            }),
            // Notification to owner
            transporter.sendMail({
              from: `"Portfolio Alert" <${senderEmail}>`,
              to: recipientEmail,
              subject: `🔔 New Contact: ${safeName}`,
              html: ownerNotificationHtml(safeName, safeEmail, safeMessage),
            }),
          ]);
          console.log(`✉️ Emails sent via SMTP to ${safeEmail} and owner`);
        }
      } catch (emailErr) {
        console.error('⚠️ Email send failed:', emailErr);
      }
    } else {
      console.warn('⚠️ Email credentials not configured — emails skipped');
    }

    return NextResponse.json(
      { success: true, message: 'Message sent successfully!' },
      { status: 201 }
    );
  } catch (error) {
    console.error('❌ Contact API error:', error);
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    );
  }
}
