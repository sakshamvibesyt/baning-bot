/*
 * ============================================
 * PROXY MANAGER - Optional Proxy Support
 * ============================================
 */
const chalk = require('chalk');

class ProxyManager {
  constructor() {
    this.proxies = [];
    console.log(chalk.yellow('⚠️ Proxy manager initialized (no proxies loaded)'));
  }

  getRandomProxy() {
    if (this.proxies.length === 0) {
      return null;
    }
    return this.proxies[Math.floor(Math.random() * this.proxies.length)];
  }

  getProxyStats() {
    return {
      total: this.proxies.length,
      available: this.proxies.length,
      blacklisted: 0
    };
  }
}

module.exports = new ProxyManager();