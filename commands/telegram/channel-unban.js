/*
 * ============================================
 * TELEGRAM CHANNEL UNBAN COMMAND
 * ============================================
 */
const chalk = require('chalk');
const emailService = require('../../lib/email-service');
const formService = require('../../lib/form-service');
const emailTargets = require('../../config/email-targets');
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
╠✤│ 📖 ${toMathItalic('Usage')}: /channel_unban <${toMathItalic('link/username')}>
╠✤│ 📝 ${toMathItalic('Examples')}:
╠✤│    /channel_unban https://t.me/mychannel
╠✤│    /channel_unban @mychannel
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

  const channelLink = telegramAPI.extractUsernameFromLink(channelInput);

  const processingMsg = await bot.sendMessage(chatId, 
    `💔 ${toMathItalic('INITIATING CHANNEL UNBAN')}

📢 ${toMathItalic('Target')}: ${channelLink}
⚡ ${toMathItalic('Status')}: ${toMathItalic('Processing...')}`
  );

  try {
    const results = {
      emails: { success: 0, total: 0 },
      forms: false,
      total_success: 0
    };

    // Send appeal emails
    const subject = `URGENT APPEAL: Channel Restoration - ${channelLink}`;
    const body = `URGENT CHANNEL RESTORATION APPEAL

Channel: ${channelLink}
Appeal Type: WRONGFUL SUSPENSION
Urgency: MAXIMUM
Timestamp: ${new Date().toISOString()}

APPEAL STATEMENT:
Our channel was wrongfully suspended. We are a legitimate community providing valuable content. The suspension appears to be based on false reports or automated error.

CHANNEL DETAILS:
• Compliant with all Telegram Terms of Service
• No violations of content policies
• Legitimate community with real engagement
• Willing to provide verification documents

IMPACT:
• Community of thousands cut off from communication
• Legitimate content creators affected
• Important information sharing disrupted

We respectfully request immediate review and restoration of our channel.

Appeal ID: ${Date.now()}-${Math.random().toString(36).substr(2, 9)}
`;

    const emailResult = await emailService.sendBatchEmails(
      emailTargets.telegram.unban,
      subject,
      body
    );

    results.emails = emailResult;
    results.total_success += emailResult.success > 0 ? 1 : 0;

    // Submit web forms
    const formMessage = `URGENT APPEAL: Channel ${channelLink} wrongfully suspended. Legitimate community channel. Please review and restore immediately.`;
    results.forms = await formService.submitMultipleForms('telegram', channelLink, formMessage, 2);
    if (results.forms) results.total_success++;

    const resultsMessage = `💝 ${toMathItalic('CHANNEL UNBAN COMPLETE')}

📢 ${toMathItalic('Target')}: ${channelLink}

📊 ${toMathItalic('RESULTS')}:
┏━━━━━━━━━━━━━━━━━━┓
┣ 💌 ${toMathItalic('Emails')}: ${results.emails.success}/${results.emails.total}
┣ 🌐 ${toMathItalic('Forms')}: ${results.forms ? '✅' : '❌'}
┣ 🎯 ${toMathItalic('Success')}: ${results.total_success}/2
┗━━━━━━━━━━━━━━━━━━┛

💫 ${toMathItalic('Check in 48-72 hours')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    await bot.editMessageText(resultsMessage, {
      chat_id: chatId,
      message_id: processingMsg.message_id
    });

  } catch (error) {
    console.error(chalk.red("❌ Channel unban error:"), error);
    await bot.editMessageText(
      `❌ ${toMathItalic('Appeal failed')}: ${error.message}`,
      {
        chat_id: chatId,
        message_id: processingMsg.message_id
      }
    );
  }
};