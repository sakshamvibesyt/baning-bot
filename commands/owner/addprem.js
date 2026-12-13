/*
 * ============================================
 * ADD PREMIUM COMMAND (Owner Only)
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

module.exports = async (bot, chatId, args) => {
  if (chatId.toString() !== OWNER_TELEGRAM_ID) {
    return bot.sendMessage(chatId, `⛔ ${toMathItalic('Owner only!')}`);
  }

  const targetId = args[0];
  const days = parseInt(args[1]);

  if (!targetId || !days || isNaN(days)) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ ❌ ${toMathItalic('Invalid syntax!')}
╠✤│
╠✤│ 📖 ${toMathItalic('Usage')}: /addprem <${toMathItalic('user_id')}> <${toMathItalic('days')}>
╠✤│ 📝 ${toMathItalic('Example')}: /addprem 1234567890 30
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  telebase.addPremium(targetId, days);

  bot.sendMessage(chatId, 
    `✅ ${toMathItalic('Premium added!')}

👤 ${toMathItalic('User ID')}: ${targetId}
⏰ ${toMathItalic('Days')}: ${days}

💜 "${toMathItalic('Power granted')}" 🖤`
  );

  // Notify the user
  try {
    bot.sendMessage(targetId, 
      `🎉 ${toMathItalic('Premium activated!')}

💎 ${toMathItalic('Duration')}: ${days} ${toMathItalic('days')}

✨ ${toMathItalic('You can now use all commands!')}

${toMathItalic('Use')} /start

💜 "𝐂𝐫𝐢𝐭𝐭𝐢𝐱 ✘ 𝐁𝐀𝐍" 🖤`
    );
  } catch (err) {
    console.log('Could not notify user');
  }
};