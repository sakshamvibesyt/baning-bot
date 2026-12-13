/*
 * ============================================
 * 😈 𝙕𝘼𝙈𝙄 𝙒𝙊𝙇𝙁 ✘ 𝗕𝗔𝗡 - FULL SYSTEM v4.0
 * Created by: ᒪᗝᖇᗪ ♰ ᗪEᐯIᑎE
 * Telegram: @ZAMI_WOLF_001
 * ============================================
 */
const TelegramBot = require('node-telegram-bot-api');
const chalk = require('chalk');

// Local Data Management (Libraries)
// මෙම ෆයිල් ඔබේ lib ෆෝල්ඩරයේ තිබිය යුතුය.
const telebase = require('./lib/telebase'); 
const proxyManager = require('./lib/proxy-manager');

// ============================================
// CONFIGURATION
// ============================================
const OWNER_TELEGRAM_ID = '8133810686';
const TELEGRAM_BOT_TOKEN = '9157560845:AAEFRTCmI2SJYE111PbB4ho1Y6qPpQ2DVuI';
const OWNER_USERNAME = '@rajan_210';
const WHATSAPP_CHANNEL_LINK = 'https://t.me/rajan_210';

// ඔබ ලබාදුන් Catbox Photo Link එක
const MENU_IMAGE_URL = 'https://files.catbox.moe/i2y3x5.png'; 

const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

// Helper for fancy fonts
const toMathItalic = (text) => {
  const fontMap = {
    'A': '𝑨', 'B': '𝑩', 'C': '𝑪', 'D': '𝑫', 'E': '𝑬', 'F': '𝑭', 'G': '𝑮', 'H': '𝑯',
    'I': '𝑰', 'J': '𝑱', 'K': '𝑲', 'L': '𝑳', 'M': '𝑴', 'N': '𝑵', 'O': '𝑶', 'P': '𝑷',
    'Q': '𝑸', 'R': '𝑹', 'S': '𝑺', 'T': '𝑻', 'U': '𝑼', 'V': '𝑽', 'W': '𝑾', 'X': '𝑿',
    'Y': '𝒀', 'Z': '𝒁', 'a': '𝒂', 'b': '𝒃', 'c': '𝒄', 'd': '𝒅', 'e': '𝒆', 'f': '𝒇',
    'g': '𝒈', 'h': '𝒉', 'i': '𝒊', 'j': '𝒋', 'k': '𝒌', 'l': '𝒍', 'm': '𝒎', 'n': '𝒏',
    'o': '𝒐', 'p': '𝒑', 'q': '𝒒', 'r': '𝒓', 's': '𝒔', 't': '𝒕', 'u': '𝒖', 'v': '𝒗',
    'w': '𝒘', 'x': '𝒙', 'y': '𝒚', 'z': '𝒛', '0': '𝟎', '1': '𝟏', '2': '𝟐', '3': '𝟑',
    '4': '𝟒', '5': '𝟓', '6': '𝟔', '7': '𝟕', '8': '𝟖', '9': '𝟗'
  };
  return text.split('').map(char => fontMap[char] || char).join('');
};

// ============================================
// SHARED PRICE LIST MESSAGE
// ============================================
const getPriceListMessage = () => {
  return `╔════════════════════════╗
║     💎 PREMIUM PLANS 💎    
║      ZAMI-WOLF BAN BOT 2026      
╚════════════════════════╝

3 Days access 
• SL2k       (≈ $1 USD)
• Will be paired by owner 

1 Week Access 
• RS4,000     (≈ $3 USD)
• Will be paired by owner 

1 Month Premium
• RS10,000     (≈ $7 USD)
• Full access + unlimited pairing

3 Months Premium
• RS25,000     (≈ $17 USD)
• Save ~17% compared to monthly

6 Months Premium
• RS45,000     (≈ $30 USD)
• Best mid-term value

1 Year Premium
• RS80,000     (≈ $50 USD)
• Save more than 30%

Lifetime Premium
• RS150,000    (≈ $100 USD)
• One-time payment – forever access
• No renewal needed ♾️

┏━━━━━━━━━━━━━━━━━━━━━━━━┓
┃     OWNER SPECIAL PRICE    
┗━━━━━━━━━━━━━━━━━━━━━━━━┛

For serious users & resellers:
• Lifetime : RS120,000     (special deal)
• 1 Year   : RS65,000      (discounted)

📩 Direct message required for owner prices
Contact → ${OWNER_USERNAME}

╰ POWERED BY FG-MAFIAN 😈👑 ╯`;
};

// ============================================
// ZAMI-WOLF PHOTO MENU GENERATOR
// ============================================
const sendZamiwolfMenu = async (chatId) => {
  const isPremium = telebase.isPremium(chatId);
  const isOwner = chatId.toString() === OWNER_TELEGRAM_ID;
  const proxyStats = proxyManager.getProxyStats();
  
  const menuText = `😈 ${toMathItalic('ZAMI-WOLF MENU')} | ${isPremium || isOwner ? '💎 Premium' : 'Free 🆓'}

${toMathItalic('FREE COMMANDS')}:
/menu  

/stats

/help  

/premium_price

/checkid 

${toMathItalic('PREMIUM COMMANDS')} 💎:
/tgban_user 

/tgban_channel

/tgban_group 

/check_tg_ban

/ban_temp 

/ban_perm

/unban_temp 

/unban_perm

/check_ban 

/add_session

${isPremium || isOwner ? `✅ ${toMathItalic('Access Allowed')}` : `Want unlimited power? Upgrade to Premium!\nMessage ${OWNER_USERNAME} 👑`}

${toMathItalic('Main APIs')}: 0 | ${toMathItalic('Premium Sessions')}: 1
${toMathItalic('Total in-app power')}: 1 seasons 🔥
${toMathItalic('Proxies')}: ${proxyStats.available}/30,000 working ⚡
━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  const keyboard = {
    inline_keyboard: [
      [{ text: '📢 JOIN CHANNEL', url: WHATSAPP_CHANNEL_LINK }],
      [{ text: '👑 OWNER (ZAMI-WOLF)', url: `https://t.me/${OWNER_USERNAME.replace('@', '')}` }]
    ]
  };

  bot.sendPhoto(chatId, MENU_IMAGE_URL, {
    caption: menuText,
    reply_markup: keyboard
  }).catch((err) => {
    bot.sendMessage(chatId, menuText, { reply_markup: keyboard });
  });
};

// ============================================
// COMMAND HANDLERS
// ============================================

// --- FREE COMMANDS ---

bot.onText(/\/(start|menu|help)/, (msg) => {
  sendZamiwolfMenu(msg.chat.id);
});

bot.onText(/\/premium_price/, (msg) => {
  bot.sendMessage(msg.chat.id, getPriceListMessage());
});

// ✅ නිවැරදි කරන ලද FREE /checkid විධානය
bot.onText(/\/checkid/, (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name || "User";
  const username = msg.from.username ? `@${msg.from.username}` : "No Username";

  const idMessage = `╔════════════════▣
║  🆔 ${toMathItalic('USER INFORMATION')}
╠════════════════▣
║ 👤 Name: ${firstName}
║ 🔗 User: ${username}
║ 📟 ID: ${chatId}
╚════════════════▣`;

  bot.sendMessage(chatId, idMessage);
});

bot.onText(/\/stats/, (msg) => {
  bot.sendMessage(msg.chat.id, `📊 ${toMathItalic('ZAMIWOLF Status')}\n\nStatus: Operational ⚡\nSystem: Online`);
});

// --- PREMIUM COMMANDS HANDLER ---

const handlePremiumCommand = (msg, actionName) => {
  const chatId = msg.chat.id;
  const isPremium = telebase.isPremium(chatId);
  const isOwner = chatId.toString() === OWNER_TELEGRAM_ID;

  // Premium නැතිනම් ඔබ දුන් ₦ Price List එක පෙන්වයි
  if (!isPremium && !isOwner) {
    const keyboard = {
      inline_keyboard: [[{ text: '📩 BUY PREMIUM', url: `https://t.me/${OWNER_USERNAME.replace('@', '')}` }]]
    };
    return bot.sendMessage(chatId, getPriceListMessage(), { reply_markup: keyboard });
  }
  
  // Premium ඇති අයට පමණි
  const args = msg.text.split(' ').slice(1);
  if (args.length === 0) {
    return bot.sendMessage(chatId, `❌ Usage: /${actionName} <target>`);
  }
  bot.sendMessage(chatId, `🔥 ${toMathItalic('ZAMIWOLF POWER')} \nAction: ${actionName}\nStatus: Processing...`);
};

const premiumCommands = [
  'tgban_user', 'tgban_channel', 'tgban_group', 'check_tg_ban',
  'ban_temp', 'ban_perm', 'unban_temp', 'unban_perm', 'check_ban', 'add_session', 'info'
];

premiumCommands.forEach(cmd => {
  bot.onText(new RegExp(`\\/${cmd}`), (msg) => handlePremiumCommand(msg, cmd));
});

// ============================================
// SYSTEM STARTUP
// ============================================
console.log(chalk.red("💜 𝙕𝘼𝙈𝙄 𝙒𝙊𝙇𝙁 ✘ 𝗕𝗔𝗡 v4.0 ONLINE 🖤"));
console.log(chalk.yellow("CheckID is now FREE. Premium commands are LOCKED."));