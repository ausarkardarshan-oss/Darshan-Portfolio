/* global process */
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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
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

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      fallback: 'mailto',
      error: 'Email service is not configured yet (missing BREVO_API_KEY).',
    });
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'ausarkardarshan@gmail.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'Darshan Portfolio Contact';
  const toEmail = process.env.CONTACT_TO_EMAIL || 'ausarkardarshan@gmail.com';

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessageHtml = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br />');

  try {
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
        replyTo: { email: cleanEmail, name: cleanName },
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
      }),
    });

    if (!brevoResponse.ok) {
      const errorData = await brevoResponse.json().catch(() => ({}));
      return res.status(502).json({
        fallback: 'mailto',
        error: errorData?.message || 'Brevo failed to deliver the email. Please try the direct email option.',
      });
    }

    const result = await brevoResponse.json().catch(() => ({}));
    return res.status(200).json({
      ok: true,
      messageId: result?.messageId || null,
      message: 'Your message has been sent successfully. Thank you for reaching out!',
    });
  } catch {
    return res.status(502).json({
      fallback: 'mailto',
      error: 'Unable to reach the email service right now. You can use the direct email fallback below.',
    });
  }
}
