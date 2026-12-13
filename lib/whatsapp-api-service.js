/*
 * ============================================
 * WHATSAPP API SERVICE
 * ============================================
 */
const axios = require("axios");
const chalk = require("chalk");
const whatsappConfig = require("../config/whatsapp-config");

class WhatsAppAPIService {
  constructor() {
    this.config = whatsappConfig;
  }

  async sendViaMetaAPI(phoneNumber, message) {
    if (!this.config.META_ACCESS_TOKEN || !this.config.PHONE_NUMBER_ID) {
      console.log(chalk.yellow("⚠️ Meta API not configured"));
      return false;
    }

    try {
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+${phoneNumber}`;

      const payload = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: formattedPhone,
        type: "text",
        text: { body: message }
      };

      const response = await axios.post(
        `https://graph.facebook.com/v19.0/${this.config.PHONE_NUMBER_ID}/messages`,
        payload,
        {
          headers: {
            'Authorization': `Bearer ${this.config.META_ACCESS_TOKEN}`,
            'Content-Type': 'application/json'
          },
          timeout: 15000,
          validateStatus: (status) => status >= 200 && status < 500
        }
      );

      if (response.status === 200) {
        console.log(chalk.green(`✅ Meta API success`));
        return true;
      }
      
      console.log(chalk.yellow(`⚠️ Meta API: ${response.status}`));
      return false;
    } catch (error) {
      console.log(chalk.red(`❌ Meta API failed: ${error.message}`));
      return false;
    }
  }

  async send2ChatMessage(phoneNumber, message) {
    if (!this.config.CONNECTED_WA || !this.config.API_KEY) {
      console.log(chalk.yellow("⚠️ 2chat API not configured"));
      return false;
    }

    try {
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+${phoneNumber}`;

      const payload = {
        phone: formattedPhone,
        message: message
      };

      const response = await axios.post(
        `https://api.p.2chat.io/open/whatsapp/send-message/${this.config.CONNECTED_WA}`,
        payload,
        {
          headers: {
            'X-User-API-Key': this.config.API_KEY,
            'Content-Type': 'application/json'
          },
          timeout: 15000,
          validateStatus: (status) => status >= 200 && status < 500
        }
      );

      if (response.status === 200 || response.status === 201) {
        console.log(chalk.green(`✅ 2chat API success`));
        return true;
      }

      return false;
    } catch (error) {
      console.log(chalk.red(`❌ 2chat API failed: ${error.message}`));
      return false;
    }
  }

  async checkNumber(phoneNumber) {
    if (!this.config.CONNECTED_WA || !this.config.API_KEY) {
      console.log(chalk.yellow("⚠️ Check API not configured"));
      return null;
    }

    try {
      const url = `https://api.p.2chat.io/open/whatsapp/check-number/${encodeURIComponent(this.config.CONNECTED_WA)}/${encodeURIComponent(phoneNumber)}`;
      
      const response = await axios.get(url, {
        headers: { "X-User-API-Key": this.config.API_KEY },
        timeout: 10000
      });

      return response.data;
    } catch (error) {
      console.log(chalk.red(`❌ Check failed: ${error.message}`));
      return null;
    }
  }

  async reportViaDirectAPI(phoneNumber) {
    try {
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+${phoneNumber}`;

      const reportData = {
        phone_number: formattedPhone,
        reason: 'spam',
        message: `Reporting ${formattedPhone} for spam and fraudulent activity`,
        timestamp: Date.now()
      };

      const response = await axios.post(
        'https://www.whatsapp.com/api/v1/report',
        reportData,
        {
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'WhatsApp/2.23.20.0',
            'Accept': 'application/json'
          },
          timeout: 15000,
          validateStatus: (status) => status >= 200 && status < 500
        }
      );

      return response.status >= 200 && response.status < 400;
    } catch (error) {
      console.log(chalk.yellow(`⚠️ Direct API: ${error.message}`));
      return false;
    }
  }

  async executeMultipleAPICalls(phoneNumber, attackType = 'ban') {
    let successCount = 0;

    // Meta API
    const message = attackType === 'ban'
      ? `🚨 SECURITY ALERT: Account +${phoneNumber} flagged for violations - ${Date.now()}`
      : `😢 URGENT APPEAL: Account +${phoneNumber} needs restoration - ${Date.now()}`;

    if (await this.sendViaMetaAPI(phoneNumber, message)) successCount++;
    
    await this.sleep(2000);

    // 2chat API
    if (await this.send2ChatMessage(phoneNumber, message)) successCount++;
    
    await this.sleep(2000);

    // Direct API
    if (await this.reportViaDirectAPI(phoneNumber)) successCount++;

    console.log(chalk.cyan(`📱 API Attacks: ${successCount}/3 successful`));
    
    return successCount > 0;
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = new WhatsAppAPIService();