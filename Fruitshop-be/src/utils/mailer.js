const sgMail = require('@sendgrid/mail');
require('dotenv').config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendMail = async ({ to, subject, html, attachments = [] }) => {
  try {
    const formattedAttachments = attachments.map(att => {

      // 🔥 VALIDATE CỨNG
      if (!Buffer.isBuffer(att.content)) {
        throw new Error("Attachment content is NOT buffer");
      }

      return {
        filename: att.filename,
        content: att.content.toString('base64'), 
        type: 'application/pdf',
        disposition: 'attachment'
      };
    });

    const msg = {
      to,
      from: process.env.EMAIL_FROM,
      subject,
      html,
      attachments: formattedAttachments
    };

    await sgMail.send(msg);

    console.log('✅ Mail sent to:', to);

  } catch (err) {
    console.error('❌ Send mail error:', err.response?.body || err.message);
    throw err;
  }
};

module.exports = { sendMail };