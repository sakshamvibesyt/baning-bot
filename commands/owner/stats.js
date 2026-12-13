/*
 * ============================================
 * STATS COMMAND (Owner Only)
 * ============================================
 */
const telebase = require('../../lib/telebase');
const proxyManager = require('../../lib/proxy-manager');
const OWNER_TELEGRAM_ID = '7253440735';

const toMathItalic = (text) => {
  const fontMap = {
    'A': '𝑨', 'B': '𝑩', 'C': '𝑪', 'D': '𝑫', 'E': '𝑬', 'F': '𝑭', 'G': '𝑮', 'H': '𝑯',
    'I': '𝑰', 'J': '𝑱', 'K': '𝑲', 'L': '𝑳', 'M': '𝑴', 'N': '𝑵', 'O': '𝑶', 'P': '𝑷',
    'Q': '𝑸', 'R': '𝑹', 'S': '𝑺', 'T': '𝑻', 'U': '𝑼', 'V': '𝑽', 'W': '𝑾', 'X': '𝑿',
    'Y': '𝒀', 'Z': '𝒁',
    'a': '𝒂', 'b': '𝒃', 'c': '𝒄', 'd': '𝒅', 'e': '𝒆', 'f': '𝒇', 'g': '𝒈', 'h': '𝒉',
    'i': '𝒊', 'j': '𝒋', 'k': '𝒌', 'l': '𝒍', 'm': '𝒎', 'n': '𝒏', 'o': '𝒐', 'p': '𝒑',
    'q': '𝒒', 'r': '𝒓', 's': '𝒔', 't': '𝒕', 'u': '𝒖', 'v': '𝒗', 'w': '𝒘', 'x': '𝒙',
    'y': '𝒚', 'z': '𝒛',
    '0': '𝟎', '1': '𝟏', '2': '𝟐', '3': '𝟑', '4': '𝟒', '5': '𝟓', '6': '𝟔', '7': '𝟕',
    '8': '𝟖', '9': '𝟗'
  };
  return text.split('').map(char => fontMap[char] || char).join('');
};

const getUptime = (startTime) => {
  const uptime = (Date.now() - startTime) / 1000;
  const days = Math.floor(uptime / 86400);
  const hours = Math.floor((uptime % 86400) / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const seconds = Math.floor(uptime % 60);
  
  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
  return `${minutes}m ${seconds}s`;
};

module.exports = async (bot, chatId) => {
  if (chatId.toString() !== OWNER_TELEGRAM_ID) {
    return bot.sendMessage(chatId, `⛔ ${toMathItalic('Owner only!')}`);
  }

  const stats = telebase.getStats();
  const proxyStats = proxyManager.getProxyStats();
  const uptime = getUptime(global.botStartTime || Date.now());

  const statsText = `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ 📊 ${toMathItalic('Bot Statistics')}
┊✺└────••••────⊷
╚════════════════▣

👥 ${toMathItalic('Total users')}: ${stats.totalUsers}
💎 ${toMathItalic('Premium')}: ${stats.premiumUsers}
🚫 ${toMathItalic('Banned')}: ${stats.bannedUsers}
🔒 ${toMathItalic('Proxies')}: ${proxyStats.available}/${proxyStats.total}
⏰ ${toMathItalic('Uptime')}: ${uptime}

💜 "${toMathItalic('The realm grows')}" 🖤

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  bot.sendMessage(chatId, statsText);
};