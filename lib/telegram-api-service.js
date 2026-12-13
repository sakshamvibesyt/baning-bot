/*
 * ============================================
 * TELEGRAM API SERVICE
 * ============================================
 */
const axios = require("axios");
const chalk = require("chalk");
const telegramConfig = require("../config/telegram-config");

class TelegramAPIService {
  constructor() {
    this.config = telegramConfig;
  }

  async reportUserViaAPI(userId, reason) {
    try {
      // Telegram doesn't have direct report API, but we can use abuse endpoints
      const reportData = {
        user_id: userId,
        reason: reason,
        description: `Reporting user ${userId} for: ${reason}`,
        timestamp: Date.now()
      };

      const endpoints = [
        'https://telegram.org/support/abuse',
        'https://telegram.org/support/spam'
      ];

      let success = false;

      for (const endpoint of endpoints) {
        try {
          const response = await axios.post(endpoint, reportData, {
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
              'Accept': 'application/json'
            },
            timeout: 15000,
            validateStatus: (status) => status >= 200 && status < 500
          });

          if (response.status >= 200 && response.status < 400) {
            console.log(chalk.green(`✅ Report sent to ${endpoint}`));
            success = true;
          }
        } catch (error) {
          console.log(chalk.yellow(`⚠️ ${endpoint} failed: ${error.message}`));
        }

        await this.sleep(2000);
      }

      return success;
    } catch (error) {
      console.log(chalk.red(`❌ Telegram API error: ${error.message}`));
      return false;
    }
  }

  async reportChannelViaAPI(channelLink, reason) {
    try {
      const reportData = {
        channel: channelLink,
        reason: reason,
        description: `Reporting channel ${channelLink} for: ${reason}`,
        timestamp: Date.now()
      };

      const endpoints = [
        'https://telegram.org/support/abuse',
        'https://telegram.org/support/dmca'
      ];

      let success = false;

      for (const endpoint of endpoints) {
        try {
          const response = await axios.post(endpoint, reportData, {
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
              'Accept': 'application/json'
            },
            timeout: 15000,
            validateStatus: (status) => status >= 200 && status < 500
          });

          if (response.status >= 200 && response.status < 400) {
            console.log(chalk.green(`✅ Channel report sent to ${endpoint}`));
            success = true;
          }
        } catch (error) {
          console.log(chalk.yellow(`⚠️ ${endpoint} failed: ${error.message}`));
        }

        await this.sleep(2000);
      }

      return success;
    } catch (error) {
      console.log(chalk.red(`❌ Channel report error: ${error.message}`));
      return false;
    }
  }

  extractUsernameFromLink(input) {
    // Extract username from various formats:
    // https://t.me/username
    // @username
    // username
    // t.me/username
    
    let username = input.trim();
    
    if (username.includes('t.me/')) {
      username = username.split('t.me/')[1];
    }
    
    if (username.startsWith('@')) {
      username = username.substring(1);
    }
    
    // Remove any query parameters or paths
    username = username.split('?')[0].split('/')[0];
    
    return username;
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = new TelegramAPIService();
