const nodemailer = require('nodemailer');

const createTransporter = () => {
  const host = process.env.SMTP_HOST || 'smtp.ethereal.email';
  const port = parseInt(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  // Safe fallback if SMTP settings are left on default or placeholder credentials
  if (!user || user === 'mockuser@ethereal.email' || pass === 'mockpass') {
    console.log('📬 [Mailer Config] Mailer is using sandbox/mock credentials. Emails will print to the console.');
    return {
      sendMail: async (options) => {
        console.log('\n📬 ====== MOCK EMAIL SENT ======');
        console.log(`From:    ${options.from || 'She Can Foundation <no-reply@shecanfoundation.org>'}`);
        console.log(`To:      ${options.to}`);
        console.log(`Subject: ${options.subject}`);
        console.log('--------------------------------------------------');
        console.log(options.html || options.text);
        console.log('==================================================\n');
        return { messageId: `mock-msg-${Date.now()}` };
      }
    };
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: false
    }
  });
};

const transporter = createTransporter();

module.exports = transporter;
