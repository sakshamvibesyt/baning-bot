/*
 * ============================================
 * ALL USERS COMMAND (Owner Only)
 * ============================================
 */
const telebase = require('../../lib/telebase');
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

module.exports = async (bot, chatId) => {
  if (chatId.toString() !== OWNER_TELEGRAM_ID) {
    return bot.sendMessage(chatId, `⛔ ${toMathItalic('Owner only!')}`);
  }

  const usersData = telebase.getAllUsersData();

  if (usersData.length === 0) {
    return bot.sendMessage(chatId, `⛔ ${toMathItalic('No users yet!')}`);
  }

  let usersText = `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ 👥 ${toMathItalic('All Users')}
┊✺└────••••────⊷
╚════════════════▣

`;

  usersData.slice(0, 20).forEach((user, index) => {
    const premium = telebase.isPremium(user.chatId) ? '💎' : '';
    usersText += `${index + 1}. ${user.firstName} ${premium}\n`;
    usersText += `   ID: ${user.chatId}\n`;
    usersText += `   @${user.username}\n\n`;
  });

  if (usersData.length > 20) {
    usersText += `\n... ${toMathItalic('and')} ${usersData.length - 20} ${toMathItalic('more')}\n`;
  }

  usersText += `\n📊 ${toMathItalic('Total')}: ${usersData.length}\n`;
  usersText += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  bot.sendMessage(chatId, usersText);
};