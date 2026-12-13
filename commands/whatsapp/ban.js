/*
 * ============================================
 * WHATSAPP BAN COMMAND
 * ============================================
 */
const chalk = require('chalk');
const attackOrchestrator = require('../../lib/attack-orchestrator');
const telebase = require('../../lib/telebase');

const OWNER_TELEGRAM_ID = '7253440735';

const toMathItalic = (text) => {
  const fontMap = {
    'A': '𝑴', 'B': '𝑩', 'C': '𝑪', 'D': '𝑫', 'E': '𝑬', 'F': '𝑭', 'G': '𝑮', 'H': '𝑯',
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
  const phoneNumber = args[0];
  
  // Validate input
  if (!phoneNumber) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ ❌ ${toMathItalic('Missing number!')}
╠✤│
╠✤│ 📖 ${toMathItalic('Usage')}: /ban <${toMathItalic('number')}>
╠✤│ 📝 ${toMathItalic('Example')}: /ban 2349078643437
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  const cleaned = phoneNumber.replace(/[^0-9]/g, '');
  
  if (cleaned.length < 10) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ ❌ ${toMathItalic('Number too short!')}
╠✤│
╠✤│ ⚠️ ${toMathItalic('Minimum 10 digits')}
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  // Check if banned
  if (telebase.isBanned(chatId)) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ 🚫 ${toMathItalic('BANNED')}
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  // Check premium
  const isPremium = telebase.isPremium(chatId);
  const isOwner = chatId.toString() === OWNER_TELEGRAM_ID;

  if (!isPremium && !isOwner) {
    return bot.sendMessage(chatId, 
      `╔════════════════▣
┊✺┌────     ──⊷
╠✤│ ⛔ ${toMathItalic('PREMIUM REQUIRED')}
╠✤│
╠✤│ 📱 ${toMathItalic('Your ID')}: ${chatId}
┊✺└────••••────⊷
╚════════════════▣`
    );
  }

  // Start attack
  const processingMsg = await bot.sendMessage(chatId, 
    `🚨 ${toMathItalic('INITIATING BAN PROTOCOL')}

📞 ${toMathItalic('Target')}: +${cleaned}
⚡ ${toMathItalic('Status')}: ${toMathItalic('Processing...')}`
  );

  try {
    const results = await attackOrchestrator.executeWhatsAppBan(cleaned, (progress) => {
      // Optional: Update progress in real-time
      console.log(chalk.cyan(`Progress: ${progress.phase} - ${progress.current}/${progress.total}`));
    });

    const resultsMessage = `✅ ${toMathItalic('BAN ATTACK COMPLETE')}

📞 ${toMathItalic('Target')}: +${cleaned}

📊 ${toMathItalic('RESULTS')}:
┏━━━━━━━━━━━━━━━━━━┓
┣ 📧 ${toMathItalic('Emails')}: ${results.emails.success}/${results.emails.total}
┣ 🔗 ${toMathItalic('APIs')}: ${results.apis ? '✅' : '❌'}
┣ 🌐 ${toMathItalic('Forms')}: ${results.forms ? '✅' : '❌'}
┣ 🎯 ${toMathItalic('Success')}: ${results.total_success}/3
┗━━━━━━━━━━━━━━━━━━┛

💀 ${toMathItalic('STATUS')}: ${results.total_success >= 2 ? toMathItalic('CRITICALLY HIT') : toMathItalic('PARTIALLY HIT')}

⚠️ ${toMathItalic('Check in 2-3 minutes')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    await bot.editMessageText(resultsMessage, {
      chat_id: chatId,
      message_id: processingMsg.message_id
    });

  } catch (error) {
    console.error(chalk.red("❌ Ban error:"), error);
    await bot.editMessageText(
      `❌ ${toMathItalic('Attack failed')}: ${error.message}`,
      {
        chat_id: chatId,
        message_id: processingMsg.message_id
      }
    );
  }
};