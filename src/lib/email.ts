import nodemailer from 'nodemailer';

/**
 * Dispatches notification emails to NOTIFICATION_EMAIL (defaults to info@visionenergyme.com).
 * Uses the Resend HTTP API when RESEND_API_KEY is set, otherwise falls back to SMTP via nodemailer.
 */
export async function sendNotificationEmail(
  subject: string,
  htmlContent: string,
  replyTo?: string
): Promise<boolean> {
  const from =
    process.env.RESEND_FROM ||
    process.env.SMTP_FROM ||
    'Vision Energy System <noreply@visionenergyme.com>';
  const to = process.env.NOTIFICATION_EMAIL || 'info@visionenergyme.com';

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject,
          html: htmlContent,
          ...(replyTo ? { reply_to: replyTo } : {}),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Email System Error] Resend API error:', response.status, errorText);
        return false;
      }

      console.log('[Email System] Notification sent via Resend API to:', to);
      return true;
    } catch (error) {
      console.error('[Email System Error] Failed to send email via Resend API:', error);
      return false;
    }
  }

  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.log(
      '[Email System] Neither RESEND_API_KEY nor SMTP credentials are configured. Skipping email dispatch. Notification subject:',
      subject
    );
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      subject,
      html: htmlContent,
      ...(replyTo ? { replyTo } : {}),
    });

    console.log('[Email System] Notification sent via SMTP to:', to);
    return true;
  } catch (error) {
    console.error('[Email System Error] Failed to send email via SMTP:', error);
    return false;
  }
}
