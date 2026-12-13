/*
 * ============================================
 * TELEBASE - User & Premium Management
 * ============================================
 */
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

class Telebase {
  constructor() {
    this.dataDir = path.join(__dirname, '..', 'bot_data');
    this.usersFile = path.join(this.dataDir, 'users.json');
    this.premiumFile = path.join(this.dataDir, 'premium.json');
    this.bannedFile = path.join(this.dataDir, 'banned.json');
    
    this.ensureDataFiles();
  }

  ensureDataFiles() {
    try {
      fs.ensureDirSync(this.dataDir);
      
      if (!fs.existsSync(this.usersFile)) {
        fs.writeJsonSync(this.usersFile, {});
      }
      if (!fs.existsSync(this.premiumFile)) {
        fs.writeJsonSync(this.premiumFile, {});
      }
      if (!fs.existsSync(this.bannedFile)) {
        fs.writeJsonSync(this.bannedFile, []);
      }
      
      console.log(chalk.green('✅ Database files ready'));
    } catch (error) {
      console.log(chalk.red('❌ Database initialization error:', error.message));
    }
  }

  // USER MANAGEMENT
  saveUser(chatId, username, firstName) {
    try {
      const users = fs.readJsonSync(this.usersFile);
      users[chatId] = {
        username: username || 'unknown',
        firstName: firstName || 'User',
        joinedAt: Date.now()
      };
      fs.writeJsonSync(this.usersFile, users, { spaces: 2 });
    } catch (error) {
      console.log(chalk.red('❌ Save user error:', error.message));
    }
  }

  getAllUsersData() {
    try {
      const users = fs.readJsonSync(this.usersFile);
      return Object.entries(users).map(([chatId, data]) => ({
        chatId,
        ...data
      }));
    } catch (error) {
      return [];
    }
  }

  // PREMIUM MANAGEMENT
  addPremium(chatId, days) {
    try {
      const premium = fs.readJsonSync(this.premiumFile);
      const expiryDate = Date.now() + (days * 24 * 60 * 60 * 1000);
      
      premium[chatId] = {
        addedAt: Date.now(),
        expiryDate: expiryDate,
        days: days
      };
      
      fs.writeJsonSync(this.premiumFile, premium, { spaces: 2 });
      console.log(chalk.green(`✅ Premium added for ${chatId}: ${days} days`));
    } catch (error) {
      console.log(chalk.red('❌ Add premium error:', error.message));
    }
  }

  removePremium(chatId) {
    try {
      const premium = fs.readJsonSync(this.premiumFile);
      delete premium[chatId];
      fs.writeJsonSync(this.premiumFile, premium, { spaces: 2 });
      console.log(chalk.green(`✅ Premium removed for ${chatId}`));
    } catch (error) {
      console.log(chalk.red('❌ Remove premium error:', error.message));
    }
  }

  isPremium(chatId) {
    try {
      const premium = fs.readJsonSync(this.premiumFile);
      const userData = premium[chatId];
      
      if (!userData) return false;
      
      if (Date.now() > userData.expiryDate) {
        this.removePremium(chatId);
        return false;
      }
      
      return true;
    } catch (error) {
      return false;
    }
  }

  getPremiumData(chatId) {
    try {
      const premium = fs.readJsonSync(this.premiumFile);
      return premium[chatId] || null;
    } catch (error) {
      return null;
    }
  }

  // BAN MANAGEMENT
  banUser(chatId) {
    try {
      const banned = fs.readJsonSync(this.bannedFile);
      if (!banned.includes(chatId)) {
        banned.push(chatId);
        fs.writeJsonSync(this.bannedFile, banned, { spaces: 2 });
        console.log(chalk.yellow(`⛔ User banned: ${chatId}`));
      }
    } catch (error) {
      console.log(chalk.red('❌ Ban user error:', error.message));
    }
  }

  unbanUser(chatId) {
    try {
      let banned = fs.readJsonSync(this.bannedFile);
      banned = banned.filter(id => id !== chatId);
      fs.writeJsonSync(this.bannedFile, banned, { spaces: 2 });
      console.log(chalk.green(`✅ User unbanned: ${chatId}`));
    } catch (error) {
      console.log(chalk.red('❌ Unban user error:', error.message));
    }
  }

  isBanned(chatId) {
    try {
      const banned = fs.readJsonSync(this.bannedFile);
      return banned.includes(chatId);
    } catch (error) {
      return false;
    }
  }

  // STATISTICS
  getStats() {
    try {
      const users = fs.readJsonSync(this.usersFile);
      const premium = fs.readJsonSync(this.premiumFile);
      const banned = fs.readJsonSync(this.bannedFile);
      
      return {
        totalUsers: Object.keys(users).length,
        premiumUsers: Object.keys(premium).length,
        bannedUsers: banned.length
      };
    } catch (error) {
      return {
        totalUsers: 0,
        premiumUsers: 0,
        bannedUsers: 0
      };
    }
  }
}

module.exports = new Telebase();