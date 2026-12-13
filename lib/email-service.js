/*
 * ============================================
 * EMAIL SERVICE - Pure Email Logic
 * ============================================
 */
const nodemailer = require("nodemailer");
const chalk = require("chalk");
const fs = require("fs");
const path = require("path");

class EmailService {
  constructor() {
    this.smtpAccounts = [];
    this.loadAccounts();
  }

  loadAccounts() {
    try {
      const smtpPath = path.join(__dirname, '..', 'bot_data', 'smtp.json');
      const data = JSON.parse(fs.readFileSync(smtpPath, 'utf8'));
      
      // Auto-detect format: {accounts: [...]} or [...]
      this.smtpAccounts = data.accounts || data;
      
      console.log(chalk.cyan(`📧 Loaded ${this.smtpAccounts.length} SMTP accounts`));
    } catch (error) {
      console.log(chalk.red('❌ Failed to load SMTP accounts:', error.message));
      this.smtpAccounts = [];
    }
  }

  async sendEmail(fromAccount, toEmail, subject, body) {
  try {
    const transporter = nodemailer.createTransport({  // ← FIXED: Removed "er"
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: fromAccount.email,
        pass: fromAccount.password
      }
    });

      const mailOptions = {
        from: fromAccount.email,
        to: toEmail,
        subject: subject,
        text: body
      };

      await transporter.sendMail(mailOptions);
      return { success: true, from: fromAccount.email, to: toEmail };
    } catch (error) {
      return { success: false, error: error.message, from: fromAccount.email, to: toEmail };
    }
  }

  async sendBatchEmails(targetEmails, subject, body, onProgress) {
    let successCount = 0;
    let failedCount = 0;
    const results = [];

    if (this.smtpAccounts.length === 0) {
      throw new Error('No SMTP accounts available');
    }

    for (let i = 0; i < targetEmails.length; i++) {
      const toEmail = targetEmails[i];
      const account = this.smtpAccounts[i % this.smtpAccounts.length];

      const result = await this.sendEmail(account, toEmail, subject, body);
      results.push(result);

      if (result.success) {
        successCount++;
        console.log(chalk.green(`✅ Email sent to: ${toEmail}`));
      } else {
        failedCount++;
        console.log(chalk.red(`❌ Failed to send to ${toEmail}: ${result.error}`));
      }

      if (onProgress) {
        onProgress({
          current: i + 1,
          total: targetEmails.length,
          success: successCount,
          failed: failedCount
        });
      }

      // Delay between emails
      await this.sleep(2000);
    }

    return {
      total: targetEmails.length,
      success: successCount,
      failed: failedCount,
      results: results
    };
  }

  async sendMultipleRounds(targetEmails, subject, body, rounds, onProgress) {
    let totalSuccess = 0;
    let totalFailed = 0;
    let emailsSent = 0;

    for (let round = 0; round < rounds; round++) {
      for (let i = 0; i < targetEmails.length; i++) {
        const toEmail = targetEmails[i];
        const account = this.smtpAccounts[emailsSent % this.smtpAccounts.length];

        const result = await this.sendEmail(account, toEmail, subject, body);

        if (result.success) {
          totalSuccess++;
        } else {
          totalFailed++;
        }

        emailsSent++;

        if (onProgress) {
          onProgress({
            round: round + 1,
            totalRounds: rounds,
            emailsSent: emailsSent,
            totalEmails: targetEmails.length * rounds,
            success: totalSuccess,
            failed: totalFailed
          });
        }

        await this.sleep(2000);
      }

      // Cooldown between rounds
      if (round < rounds - 1) {
        await this.sleep(10000);
      }
    }

    return {
      totalEmails: emailsSent,
      success: totalSuccess,
      failed: totalFailed
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = new EmailService();