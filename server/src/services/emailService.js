const nodemailer = require('nodemailer');
const config = require('../config/config');

class EmailService {
  constructor() {
    this.transporter = null;
    this.initialize();
  }

  initialize() {
    if (!config.features.emailNotifications) {
      console.log('📧 Email notifications disabled');
      return;
    }

    try {
      this.transporter = nodemailer.createTransport({
        service: config.email.service,
        auth: {
          user: config.email.user,
          pass: config.email.password
        }
      });

      console.log('✅ Email service initialized');
    } catch (error) {
      console.error('❌ Email service initialization failed:', error);
    }
  }

  async sendEmail(options) {
    if (!this.transporter) {
      console.log('Email service not available');
      return { success: false, message: 'Email service not configured' };
    }

    try {
      const mailOptions = {
        from: config.email.from,
        to: options.email,
        subject: options.subject,
        html: this.generateEmailTemplate(options.subject, options.message)
      };

      const info = await this.transporter.sendMail(mailOptions);
      
      return { 
        success: true, 
        messageId: info.messageId 
      };
    } catch (error) {
      console.error('Email send error:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  }

  async sendWelcomeEmail(user) {
    return this.sendEmail({
      email: user.email,
      subject: 'Welcome to MindfulBot!',
      message: `
        <h2>Welcome ${user.name}!</h2>
        <p>We're excited to have you on your mental wellness journey.</p>
        <p>Here's what you can do with MindfulBot:</p>
        <ul>
          <li>Chat with our AI companion anytime</li>
          <li>Track your daily mood</li>
          <li>Access mental health resources</li>
          <li>Get personalized insights</li>
        </ul>
        <p>Take care of yourself! 💜</p>
      `
    });
  }

  async sendPasswordResetEmail(user, resetToken) {
    const resetUrl = `${config.clientUrl}/reset-password?token=${resetToken}`;
    
    return this.sendEmail({
      email: user.email,
      subject: 'Password Reset Request',
      message: `
        <h2>Password Reset</h2>
        <p>You requested a password reset for your MindfulBot account.</p>
        <p>Click the link below to reset your password:</p>
        <a href="${resetUrl}" style="background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
        <p>This link will expire in 10 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `
    });
  }

  async sendMoodReminderEmail(user) {
    return this.sendEmail({
      email: user.email,
      subject: 'Daily Mood Check-in Reminder',
      message: `
        <h2>Hi ${user.name}!</h2>
        <p>Don't forget to log your mood today. 📊</p>
        <p>Taking a moment to check in with yourself helps track your emotional wellness over time.</p>
        <a href="${config.clientUrl}/mood-journal">Log Your Mood</a>
      `
    });
  }

  generateEmailTemplate(title, content) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; }
          .footer { background: #333; color: #999; padding: 20px; text-align: center; font-size: 12px; border-radius: 0 0 10px 10px; }
          a { color: #667eea; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🧠 MindfulBot</h1>
          </div>
          <div class="content">
            ${content}
          </div>
          <div class="footer">
            <p>© 2024 MindfulBot. All rights reserved.</p>
            <p>This is an automated message, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

module.exports = new EmailService();