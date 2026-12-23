/* global process */
import nodemailer from 'nodemailer';

const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function parseRequestBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body);
    }
    if (Buffer.isBuffer(req.body)) {
      return JSON.parse(req.body.toString('utf8'));
    }
    return req.body;
  }

  if (typeof req.on !== 'function') {
    return {};
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

function buildEmailContent({ cleanName, cleanEmail, cleanSubject, cleanMessage }) {
  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessageHtml = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br />');

  return {
    subject: `[Portfolio] ${cleanSubject}`,
    htmlContent: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 12px; color: #4f46e5;">New Portfolio Inquiry</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="margin: 0; white-space: normal;">${safeMessageHtml}</p>
      </div>
    `,
    textContent: `New Portfolio Inquiry\nName: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\n${cleanMessage}`,
  };
}

async function attemptSmtpSend({
  smtpHost,
  smtpPort,
  smtpUser,
  smtpPass,
  senderName,
  senderEmail,
  toEmail,
  replyToEmail,
  replyToName,
  content,
}) {
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const info = await transporter.sendMail({
    from: `"${senderName}" <${senderEmail}>`,
    to: `"Darshan Pramod Ausarkar" <${toEmail}>`,
    replyTo: `"${replyToName}" <${replyToEmail}>`,
    subject: content.subject,
    text: content.textContent,
    html: content.htmlContent,
  });

  return info?.messageId || null;
}

async function sendViaBrevoSmtp(params) {
  try {
    return await attemptSmtpSend(params);
  } catch (err) {
    const isDnsError =
      err?.code === 'EDNS' ||
      err?.code === 'ENOTFOUND' ||
      err?.code === 'EAI_AGAIN' ||
      /ENOTFOUND|EAI_AGAIN/i.test(err?.message || '');
    if (isDnsError && params.smtpHost.trim().toLowerCase() === 'smtp-relay.brevo.com') {
      return await attemptSmtpSend({
        ...params,
        smtpHost: 'smtp-relay.sendinblue.com',
      });
    }
    throw err;
  }
}

async function sendViaBrevoApi({
  apiKey,
  senderName,
  senderEmail,
  toEmail,
  replyToEmail,
  replyToName,
  content,
}) {
  const brevoResponse = await fetch(BREVO_ENDPOINT, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email: toEmail, name: 'Darshan Pramod Ausarkar' }],
      replyTo: { email: replyToEmail, name: replyToName },
      subject: content.subject,
      htmlContent: content.htmlContent,
      textContent: content.textContent,
    }),
  });

  if (!brevoResponse.ok) {
    const errorData = await brevoResponse.json().catch(() => ({}));
    throw new Error(errorData?.message || 'Brevo API failed to deliver the email.');
  }

  const result = await brevoResponse.json().catch(() => ({}));
  return result?.messageId || null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body;
  try {
    body = await parseRequestBody(req);
  } catch {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }

  const { name = '', email = '', subject = '', message = '', website = '' } = body || {};

  // Honeypot anti-spam check: silently accept bot submissions without calling Brevo
  if (String(website).trim().length > 0) {
    return res.status(200).json({ ok: true, message: 'Message received.' });
  }

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanSubject = String(subject).trim();
  const cleanMessage = String(message).trim();

  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({ error: 'Please provide a valid name (2–100 characters).' });
  }
  if (!isValidEmail(cleanEmail) || cleanEmail.length > 150) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (cleanSubject.length < 3 || cleanSubject.length > 160) {
    return res.status(400).json({ error: 'Please provide a subject (3–160 characters).' });
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
    return res.status(400).json({ error: 'Please provide a message (10–4000 characters).' });
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'ausarkardarshan@gmail.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'Darshan Portfolio Contact';
  const toEmail = process.env.CONTACT_TO_EMAIL || 'ausarkardarshan@gmail.com';

  const smtpUser = process.env.BREVO_SMTP_USER;
  const rawApiKey = process.env.BREVO_API_KEY || '';
  const smtpPass =
    process.env.BREVO_SMTP_KEY ||
    process.env.BREVO_SMTP_PASS ||
    (rawApiKey.startsWith('xsmtpsib-') ? rawApiKey : '');
  const smtpHost = process.env.BREVO_SMTP_HOST || 'smtp-relay.brevo.com';
  const smtpPort = Number(process.env.BREVO_SMTP_PORT || 587);

  const hasSmtpConfig = Boolean(smtpUser && smtpPass);
  const hasRestApiConfig = Boolean(rawApiKey && !rawApiKey.startsWith('xsmtpsib-'));

  if (!hasSmtpConfig && !hasRestApiConfig) {
    return res.status(503).json({
      fallback: 'mailto',
      error:
        'Email service is not configured yet (set BREVO_SMTP_USER + BREVO_SMTP_KEY, or BREVO_API_KEY).',
    });
  }

  const content = buildEmailContent({ cleanName, cleanEmail, cleanSubject, cleanMessage });

  try {
    const messageId = hasSmtpConfig
      ? await sendViaBrevoSmtp({
          smtpHost,
          smtpPort,
          smtpUser,
          smtpPass,
          senderName,
          senderEmail,
          toEmail,
          replyToEmail: cleanEmail,
          replyToName: cleanName,
          content,
        })
      : await sendViaBrevoApi({
          apiKey: rawApiKey,
          senderName,
          senderEmail,
          toEmail,
          replyToEmail: cleanEmail,
          replyToName: cleanName,
          content,
        });

    return res.status(200).json({
      ok: true,
      messageId,
      message: 'Your message has been sent successfully. Thank you for reaching out!',
    });
  } catch (err) {
    return res.status(502).json({
      fallback: 'mailto',
      error: err?.message || 'Unable to deliver email right now. You can use the direct email fallback below.',
    });
  }
}
