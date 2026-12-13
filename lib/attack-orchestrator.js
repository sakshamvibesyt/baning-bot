/*
 * ============================================
 * ATTACK ORCHESTRATOR - Coordinates All Attacks
 * ============================================
 */
const chalk = require("chalk");
const fs = require("fs");
const path = require("path");
const emailService = require("./email-service");
const whatsappAPI = require("./whatsapp-api-service");
const telegramAPI = require("./telegram-api-service");
const formService = require("./form-service");
const emailTargets = require("../config/email-targets");

class AttackOrchestrator {
  
  // ============================================
  // WHATSAPP BAN ATTACK
  // ============================================
  async executeWhatsAppBan(phoneNumber, onProgress) {
    const results = {
      emails: { success: 0, total: 0 },
      apis: false,
      forms: false,
      total_success: 0
    };

    try {
      // Load templates
      const templates = this.loadTemplates('whatsapp', 'ban');
      if (templates.length === 0) {
        throw new Error('No ban templates found');
      }

      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      const { subject, body } = this.parseTemplate(randomTemplate, phoneNumber);

      // PHASE 1: Email Attack
      console.log(chalk.yellow(`📧 Starting email attack...`));
      const emailResult = await emailService.sendBatchEmails(
        emailTargets.whatsapp.ban,
        subject,
        body,
        (progress) => {
          if (onProgress) {
            onProgress({
              phase: 'emails',
              ...progress
            });
          }
        }
      );

      results.emails = emailResult;
      results.total_success += emailResult.success > 0 ? 1 : 0;

      // PHASE 2: API Attacks
      console.log(chalk.yellow(`🔗 Starting API attacks...`));
      results.apis = await whatsappAPI.executeMultipleAPICalls(phoneNumber, 'ban');
      if (results.apis) results.total_success++;

      // PHASE 3: Web Forms
      console.log(chalk.yellow(`🌐 Starting form submissions...`));
      const formMessage = `URGENT SECURITY ALERT: Phone number +${phoneNumber} engaged in fraud, scams, harassment. Multiple victims. Immediate permanent ban required.`;
      results.forms = await formService.submitMultipleForms('whatsapp', phoneNumber, formMessage, 3);
      if (results.forms) results.total_success++;

    } catch (error) {
      console.error(chalk.red(`❌ WhatsApp ban error: ${error.message}`));
      throw error;
    }

    return results;
  }

  // ============================================
  // WHATSAPP UNBAN APPEAL
  // ============================================
  async executeWhatsAppUnban(phoneNumber, onProgress) {
    const results = {
      emails: { success: 0, total: 0 },
      apis: false,
      forms: false,
      total_success: 0
    };

    try {
      const templates = this.loadTemplates('whatsapp', 'unban');
      if (templates.length === 0) {
        throw new Error('No unban templates found');
      }

      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      const { subject, body } = this.parseTemplate(randomTemplate, phoneNumber);

      // Email appeals
      console.log(chalk.yellow(`💝 Starting unban appeals...`));
      const emailResult = await emailService.sendBatchEmails(
        emailTargets.whatsapp.unban,
        subject,
        body,
        (progress) => {
          if (onProgress) {
            onProgress({
              phase: 'appeals',
              ...progress
            });
          }
        }
      );

      results.emails = emailResult;
      results.total_success += emailResult.success > 0 ? 1 : 0;

      // API appeals
      console.log(chalk.yellow(`🔗 Starting API appeals...`));
      results.apis = await whatsappAPI.executeMultipleAPICalls(phoneNumber, 'unban');
      if (results.apis) results.total_success++;

      // Form appeals
      console.log(chalk.yellow(`🌐 Starting form appeals...`));
      const formMessage = `URGENT HUMANITARIAN APPEAL: Phone +${phoneNumber} wrongfully banned. Medical emergency - family communication critical. Please restore immediately.`;
      results.forms = await formService.submitMultipleForms('whatsapp', phoneNumber, formMessage, 3);
      if (results.forms) results.total_success++;

    } catch (error) {
      console.error(chalk.red(`❌ WhatsApp unban error: ${error.message}`));
      throw error;
    }

    return results;
  }

  // ============================================
  // TELEGRAM USER BAN
  // ============================================
  async executeTelegramUserBan(userIdentifier, onProgress) {
    const results = {
      emails: { success: 0, total: 0 },
      apis: false,
      forms: false,
      total_success: 0
    };

    try {
      const templates = this.loadTemplates('telegram', 'ban');
      if (templates.length === 0) {
        throw new Error('No Telegram ban templates found');
      }

      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      const { subject, body } = this.parseTemplate(randomTemplate, userIdentifier, 'telegram');

      // Email reports
      console.log(chalk.yellow(`📧 Starting Telegram ban emails...`));
      const emailResult = await emailService.sendBatchEmails(
        emailTargets.telegram.ban,
        subject,
        body,
        (progress) => {
          if (onProgress) {
            onProgress({
              phase: 'emails',
              ...progress
            });
          }
        }
      );

      results.emails = emailResult;
      results.total_success += emailResult.success > 0 ? 1 : 0;

      // API reports
      console.log(chalk.yellow(`🔗 Starting Telegram API reports...`));
      results.apis = await telegramAPI.reportUserViaAPI(userIdentifier, 'spam and abuse');
      if (results.apis) results.total_success++;

      // Web forms
      console.log(chalk.yellow(`🌐 Starting Telegram form submissions...`));
      const formMessage = `URGENT: User ${userIdentifier} engaged in spam, harassment, and violations. Multiple reports received. Immediate action required.`;
      results.forms = await formService.submitMultipleForms('telegram', userIdentifier, formMessage, 3);
      if (results.forms) results.total_success++;

    } catch (error) {
      console.error(chalk.red(`❌ Telegram ban error: ${error.message}`));
      throw error;
    }

    return results;
  }

  // ============================================
  // TELEGRAM USER UNBAN
  // ============================================
  async executeTelegramUserUnban(userIdentifier, onProgress) {
    const results = {
      emails: { success: 0, total: 0 },
      forms: false,
      total_success: 0
    };

    try {
      const templates = this.loadTemplates('telegram', 'unban');
      if (templates.length === 0) {
        throw new Error('No Telegram unban templates found');
      }

      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      const { subject, body } = this.parseTemplate(randomTemplate, userIdentifier, 'telegram');

      // Email appeals
      console.log(chalk.yellow(`💝 Starting Telegram unban appeals...`));
      const emailResult = await emailService.sendBatchEmails(
        emailTargets.telegram.unban,
        subject,
        body,
        (progress) => {
          if (onProgress) {
            onProgress({
              phase: 'appeals',
              ...progress
            });
          }
        }
      );

      results.emails = emailResult;
      results.total_success += emailResult.success > 0 ? 1 : 0;

      // Web forms
      console.log(chalk.yellow(`🌐 Starting appeal forms...`));
      const formMessage = `URGENT APPEAL: User ${userIdentifier} wrongfully banned. This is a legitimate account. Please review and restore access immediately.`;
      results.forms = await formService.submitMultipleForms('telegram', userIdentifier, formMessage, 3);
      if (results.forms) results.total_success++;

    } catch (error) {
      console.error(chalk.red(`❌ Telegram unban error: ${error.message}`));
      throw error;
    }

    return results;
  }

  // ============================================
  // TELEGRAM CHANNEL BAN
  // ============================================
  async executeTelegramChannelBan(channelLink, onProgress) {
    const results = {
      emails: { success: 0, total: 0 },
      apis: false,
      forms: false,
      total_success: 0
    };

    try {
      const templates = this.loadTemplates('telegram', 'channel');
      if (templates.length === 0) {
        throw new Error('No channel ban templates found');
      }

      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      const { subject, body } = this.parseTemplate(randomTemplate, channelLink, 'telegram');

      // Email reports
      console.log(chalk.yellow(`📧 Starting channel ban emails...`));
      const emailResult = await emailService.sendBatchEmails(
        emailTargets.telegram.channel,
        subject,
        body,
        (progress) => {
          if (onProgress) {
            onProgress({
              phase: 'emails',
              ...progress
            });
          }
        }
      );

      results.emails = emailResult;
      results.total_success += emailResult.success > 0 ? 1 : 0;

      // API reports
      console.log(chalk.yellow(`🔗 Starting channel API reports...`));
      results.apis = await telegramAPI.reportChannelViaAPI(channelLink, 'DMCA and abuse');
      if (results.apis) results.total_success++;

      // Web forms
      console.log(chalk.yellow(`🌐 Starting channel form reports...`));
      const formMessage = `URGENT DMCA REPORT: Channel ${channelLink} distributing copyrighted content, spam, and illegal material. Multiple violations. Immediate takedown required.`;
      results.forms = await formService.submitMultipleForms('telegram', channelLink, formMessage, 3);
      if (results.forms) results.total_success++;

    } catch (error) {
      console.error(chalk.red(`❌ Channel ban error: ${error.message}`));
      throw error;
    }

    return results;
  }

  // ============================================
  // HELPER FUNCTIONS
  // ============================================
  loadTemplates(platform, type) {
    try {
      const templatesDir = path.join(__dirname, '..', 'templates', platform, type);
      
      if (!fs.existsSync(templatesDir)) {
        console.log(chalk.yellow(`⚠️ Templates directory not found: ${templatesDir}`));
        return [];
      }

      const files = fs.readdirSync(templatesDir);
      const templates = [];

      for (const file of files) {
        if (file.endsWith('.txt')) {
          const content = fs.readFileSync(path.join(templatesDir, file), 'utf8');
          templates.push(content);
        }
      }

      console.log(chalk.cyan(`📝 Loaded ${templates.length} templates from ${platform}/${type}`));
      return templates;
    } catch (error) {
      console.log(chalk.red(`❌ Error loading templates: ${error.message}`));
      return [];
    }
  }

  parseTemplate(template, identifier, platform = 'whatsapp') {
    const subjectMatch = template.match(/Subject: (.+)/);
    const subject = subjectMatch ? subjectMatch[1] : 'Security Report';
    const body = template.replace(/Subject: .+\n\n/, '');

    // Replace placeholders
    const replacements = {
      '$(number)': identifier,
      '$(username)': identifier,
      '$(user_id)': identifier,
      '$(channel)': identifier,
      '$(timestamp)': new Date().toISOString(),
      '$(report_id)': `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };

    let parsedSubject = subject;
    let parsedBody = body;

    for (const [placeholder, value] of Object.entries(replacements)) {
      parsedSubject = parsedSubject.replace(new RegExp(placeholder.replace(/[()$]/g, '\\$&'), 'g'), value);
      parsedBody = parsedBody.replace(new RegExp(placeholder.replace(/[()$]/g, '\\$&'), 'g'), value);
    }

    return { subject: parsedSubject, body: parsedBody };
  }
}

module.exports = new AttackOrchestrator();