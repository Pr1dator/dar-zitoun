import nodemailer from 'nodemailer'
import type { ContactPayload } from '../../shared/contact.js'
import { env, mailChannel } from './env.js'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderHtml(payload: ContactPayload): string {
  const rows: Array<[string, string]> = [
    ['Nom', payload.name],
    ['Email', payload.email],
    ['Téléphone', payload.phone || '—'],
    ['Sujet', payload.subject],
    ['Langue', payload.locale.toUpperCase()],
  ]

  return `<!doctype html>
<html lang="fr"><body style="font-family:Arial,Helvetica,sans-serif;color:#23281f;line-height:1.6">
  <h2 style="margin:0 0 16px">Nouveau message — darzitoun.tn</h2>
  <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
    ${rows
      .map(
        ([label, value]) =>
          `<tr><td style="color:#6b7062">${escapeHtml(label)}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
      )
      .join('')}
  </table>
  <p style="margin:20px 0 6px;color:#6b7062;font-size:13px">Message</p>
  <p style="white-space:pre-wrap;border-left:3px solid #b4623a;padding-left:12px">${escapeHtml(payload.message)}</p>
</body></html>`
}

export type MailResult = 'resend' | 'smtp' | 'skipped'

/**
 * Sends the notification. Returns 'skipped' when no provider is configured,
 * so the API can still store the message and answer with a truthful status.
 */
export async function sendContactNotification(payload: ContactPayload): Promise<MailResult> {
  if (mailChannel === 'none' || !env.MAIL_TO) {
    return 'skipped'
  }

  const subject = `Contact — ${payload.subject} (${payload.name})`
  const text = [
    `Nom: ${payload.name}`,
    `Email: ${payload.email}`,
    `Téléphone: ${payload.phone || '—'}`,
    `Langue: ${payload.locale}`,
    '',
    payload.message,
  ].join('\n')

  if (mailChannel === 'resend' && env.RESEND_API_KEY) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [env.MAIL_TO],
        reply_to: payload.email,
        subject,
        text,
        html: renderHtml(payload),
      }),
    })

    if (!response.ok) {
      throw new Error(`Resend rejected the message (${response.status})`)
    }

    return 'resend'
  }

  const port = Number(env.SMTP_PORT ?? 587)
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  })

  await transporter.sendMail({
    from: env.MAIL_FROM,
    to: env.MAIL_TO,
    replyTo: payload.email,
    subject,
    text,
    html: renderHtml(payload),
  })

  return 'smtp'
}
