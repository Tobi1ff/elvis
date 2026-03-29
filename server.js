/**
 * Email Server for Portfolio Contact Form
 * * This server handles email sending from the contact form.
 * Run with: node server.js
 */

import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Load SMTP configuration 
// NOTE: Ensure smtp.config.js uses "export default" or rename it to .cjs
import SMTP_CONFIG from './smtp.config.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Fix for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransport({ // Note: corrected .createTransporter to .createTransport
    host: SMTP_CONFIG.host,
    port: SMTP_CONFIG.port,
    secure: SMTP_CONFIG.secure,
    auth: {
      user: SMTP_CONFIG.auth.user,
      pass: SMTP_CONFIG.auth.pass,
    },
    tls: {
      rejectUnauthorized: false, // Allow self-signed certificates
    },
  });
};

// API endpoint to send contact emails
app.post('/api/send-email', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    const transporter = createTransporter();
    await transporter.verify();

    const mailOptions = {
      from: {
        name: SMTP_CONFIG.fromName,
        address: SMTP_CONFIG.fromEmail,
      },
      to: SMTP_CONFIG.recipientEmail,
      replyTo: email,
      subject: `${SMTP_CONFIG.subjectPrefix} New message from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7a49ff, #00d4ff); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .header h1 { color: white; margin: 0; font-size: 24px; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .field { margin-bottom: 20px; }
            .field-label { font-weight: bold; color: #7a49ff; margin-bottom: 5px; }
            .field-value { background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #7a49ff; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📧 New Contact Form Message</h1>
            </div>
            <div class="content">
              <div class="field">
                <div class="field-label">Name:</div>
                <div class="field-value">${name}</div>
              </div>
              <div class="field">
                <div class="field-label">Email:</div>
                <div class="field-value">${email}</div>
              </div>
              <div class="field">
                <div class="field-label">Message:</div>
                <div class="field-value" style="white-space: pre-wrap;">${message}</div>
              </div>
            </div>
            <div class="footer">
              <p>This message was sent from your portfolio website contact form.</p>
              <p>© ${new Date().getFullYear()} Elvis Raganya Portfolio</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
New Contact Form Message
========================

Name: ${name}
Email: ${email}

Message:
${message}

---
This message was sent from your portfolio website contact form.
© ${new Date().getFullYear()} Elvis Raganya Portfolio
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);

    res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully! I will get back to you soon.',
    });

  } catch (error) {
    console.error('Error sending email:', error);
    
    let errorMessage = 'Failed to send email. Please try again later.';
    
    if (error.code === 'EAUTH') {
      errorMessage = 'Authentication failed. Please check your SMTP credentials in smtp.config.js';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Could not connect to email server. Please check your internet connection.';
    } else if (error.code === 'EENVELOPE') {
      errorMessage = 'Invalid email address. Please check the sender/recipient email.';
    }

    res.status(500).json({
      success: false,
      message: errorMessage,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    emailConfigured: !!SMTP_CONFIG.auth.user && !!SMTP_CONFIG.auth.pass && 
                     SMTP_CONFIG.auth.pass !== 'your-app-password-here',
  });
});

app.get('/api/test-email', async (req, res) => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    
    res.json({
      success: true,
      message: 'SMTP configuration is valid and working!',
      config: {
        host: SMTP_CONFIG.host,
        port: SMTP_CONFIG.port,
        user: SMTP_CONFIG.auth.user,
        recipient: SMTP_CONFIG.recipientEmail,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'SMTP configuration test failed',
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`
  🚀 Email Server running on: http://localhost:${PORT}
  Recipient: ${SMTP_CONFIG.recipientEmail}
  `);
  
  if (SMTP_CONFIG.auth.pass === 'your-app-password-here' || !SMTP_CONFIG.auth.pass) {
    console.log('⚠️  WARNING: SMTP password not configured in smtp.config.js');
  }
});

export default app;
