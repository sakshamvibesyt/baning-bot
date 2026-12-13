/*
 * ============================================
 * FORM SERVICE - Web Form Submissions
 * ============================================
 */
const axios = require("axios");
const chalk = require("chalk");

class FormService {
  constructor() {
    this.userAgents = [
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1'
    ];
  }

  getRandomUserAgent() {
    return this.userAgents[Math.floor(Math.random() * this.userAgents.length)];
  }

  async submitWhatsAppForm(phoneNumber, message, formType = 'abuse_report') {
    const endpoints = [
      'https://www.whatsapp.com/contact/noclient',
      'https://www.whatsapp.com/contact/general',
      'https://www.whatsapp.com/contact'
    ];

    let successCount = 0;

    for (const endpoint of endpoints) {
      try {
        const formData = {
          subject: 'messenger',
          message: `Report for phone number +${phoneNumber}:\n\n${message}`,
          phone_number: phoneNumber,
          form_type: formType
        };

        const response = await axios.post(endpoint, formData, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'User-Agent': this.getRandomUserAgent(),
            'Referer': 'https://www.whatsapp.com/contact',
            'Origin': 'https://www.whatsapp.com',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
          },
          timeout: 30000,
          validateStatus: (status) => status >= 200 && status < 500
        });

        if (response.status >= 200 && response.status < 400) {
          successCount++;
          console.log(chalk.green(`✅ WhatsApp form submitted to ${endpoint}`));
        }
      } catch (error) {
        console.log(chalk.yellow(`⚠️ Form ${endpoint}: ${error.message}`));
      }

      await this.sleep(3000);
    }

    return successCount > 0;
  }

  async submitTelegramForm(identifier, message, formType = 'abuse') {
    const endpoints = [
      'https://telegram.org/support',
      'https://telegram.org/support/abuse',
      'https://telegram.org/faq'
    ];

    let successCount = 0;

    for (const endpoint of endpoints) {
      try {
        const formData = {
          message: `Report for ${identifier}:\n\n${message}`,
          type: formType,
          identifier: identifier
        };

        const response = await axios.post(endpoint, formData, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'User-Agent': this.getRandomUserAgent(),
            'Referer': 'https://telegram.org/support',
            'Origin': 'https://telegram.org',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
          },
          timeout: 30000,
          validateStatus: (status) => status >= 200 && status < 500
        });

        if (response.status >= 200 && response.status < 400) {
          successCount++;
          console.log(chalk.green(`✅ Telegram form submitted to ${endpoint}`));
        }
      } catch (error) {
        console.log(chalk.yellow(`⚠️ Telegram form ${endpoint}: ${error.message}`));
      }

      await this.sleep(3000);
    }

    return successCount > 0;
  }

  async submitMultipleForms(platform, identifier, message, rounds = 1) {
    let totalSuccess = 0;

    for (let i = 0; i < rounds; i++) {
      console.log(chalk.cyan(`📋 Form submission round ${i + 1}/${rounds}`));

      let success = false;
      if (platform === 'whatsapp') {
        success = await this.submitWhatsAppForm(identifier, message);
      } else if (platform === 'telegram') {
        success = await this.submitTelegramForm(identifier, message);
      }

      if (success) totalSuccess++;

      if (i < rounds - 1) {
        await this.sleep(5000);
      }
    }

    console.log(chalk.cyan(`📋 Forms: ${totalSuccess}/${rounds} successful`));
    return totalSuccess > 0;
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = new FormService();