/*
 * ============================================
 * TELEGRAM CHANNEL BAN COMMAND
 * ============================================
 */
const chalk = require('chalk');
const attackOrchestrator = require('../../lib/attack-orchestrator');
const telegramAPI = require('../../lib/telegram-api-service');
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
  const channelInput = args[0];
  
  if (!channelInput) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ ❌ ${toMathItalic('Missing channel!')}
╠✤│
╠✤│ 📖 ${toMathItalic('Usage')}: /channel_ban <${toMathItalic('link/username')}>
╠✤│ 📝 ${toMathItalic('Examples')}:
╠✤│    /channel_ban https://t.me/badchannel
╠✤│    /channel_ban @badchannel
╠✤│    /channel_ban badchannel
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  if (telebase.isBanned(chatId)) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ 🚫 ${toMathItalic('BANNED')}
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  const isPremium = telebase.isPremium(chatId);
  const isOwner = chatId.toString() === OWNER_TELEGRAM_ID;

  if (!isPremium && !isOwner) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ ⛔ ${toMathItalic('PREMIUM REQUIRED')}
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  // Extract clean username/link
  const channelLink = telegramAPI.extractUsernameFromLink(channelInput);

  const processingMsg = await bot.sendMessage(chatId, 
    `🚨 ${toMathItalic('INITIATING CHANNEL BAN')}

📢 ${toMathItalic('Target')}: ${channelLink}
⚡ ${toMathItalic('Status')}: ${toMathItalic('Processing...')}`
  );

  try {
    const results = await attackOrchestrator.executeTelegramChannelBan(channelLink);

    const resultsMessage = `✅ ${toMathItalic('CHANNEL BAN COMPLETE')}

📢 ${toMathItalic('Target')}: ${channelLink}

📊 ${toMathItalic('RESULTS')}:
┏━━━━━━━━━━━━━━━━━━┓
┣ 📧 ${toMathItalic('Emails')}: ${results.emails.success}/${results.emails.total}
┣ 🔗 ${toMathItalic('APIs')}: ${results.apis ? '✅' : '❌'}
┣ 🌐 ${toMathItalic('Forms')}: ${results.forms ? '✅' : '❌'}
┣ 🎯 ${toMathItalic('Success')}: ${results.total_success}/3
┗━━━━━━━━━━━━━━━━━━┛

💀 ${toMathItalic('STATUS')}: ${results.total_success >= 2 ? toMathItalic('CRITICALLY HIT') : toMathItalic('PARTIALLY HIT')}

⚠️ ${toMathItalic('Check in 24-48 hours')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    await bot.editMessageText(resultsMessage, {
      chat_id: chatId,
      message_id: processingMsg.message_id
    });

  } catch (error) {
    console.error(chalk.red("❌ Channel ban error:"), error);
    await bot.editMessageText(
      `❌ ${toMathItalic('Attack failed')}: ${error.message}`,
      {
        chat_id: chatId,
        message_id: processingMsg.message_id
      }
    );
  }
};