import 'server-only'

import nodemailer from 'nodemailer'
import type {ContactData} from './contact'

const DEFAULT_SUBJECT = 'פנייה חדשה מהאתר - עו"ד דורון חדד'

/** WhatsApp number that receives a copy of every lead (international format, no +). */
const WHATSAPP_CHAT_ID = '972525444634@c.us'

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]!)

export async function sendLeadEmail(data: ContactData): Promise<void> {
  const user = process.env.GMAIL_EMAIL_ADDRESS
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) throw new Error('Email is not configured (GMAIL_EMAIL_ADDRESS / GMAIL_APP_PASSWORD)')

  const subject = process.env.EMAIL_SUBJECT || DEFAULT_SUBJECT
  const rows: [string, string][] = [
    ['שם', data.name],
    ['טלפון', data.tel],
    ['אימייל', data.email],
    ...(data.message ? ([['הודעה', data.message]] as [string, string][]) : []),
  ]

  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;background:#f8f6f1;padding:24px">
  <div style="max-width:560px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e3e8f1">
    <div style="background:#111a2e;color:#dcbc6c;padding:18px 24px;font-size:20px;font-weight:bold">${escapeHtml(subject)}</div>
    <table style="width:100%;border-collapse:collapse;font-size:16px;color:#111a2e">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:12px 24px;border-top:1px solid #eee;width:90px;color:#6b81a6">${label}</td><td style="padding:12px 24px;border-top:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
        )
        .join('')}
    </table>
  </div>
</div>`

  const transporter = nodemailer.createTransport({service: 'gmail', auth: {user, pass}})
  await transporter.sendMail({
    from: {name: 'אתר עו"ד דורון חדד', address: user},
    to: user,
    replyTo: {name: data.name, address: data.email},
    subject,
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html,
  })
}

export async function sendLeadWhatsApp(data: ContactData): Promise<void> {
  const {GREEN_API_BASE_URL, GREEN_API_INSTANCE_ID, GREEN_API_API_TOKEN} = process.env
  if (!GREEN_API_BASE_URL || !GREEN_API_INSTANCE_ID || !GREEN_API_API_TOKEN) {
    throw new Error('WhatsApp is not configured (GREEN_API_*)')
  }

  const message = [
    '🌟 *פניה חדשה ליצירת קשר מהאתר* 🌟',
    '',
    `👤 *שם:* ${data.name}`,
    `📞 *טלפון:* ${data.tel}`,
    `✉️ *אימייל:* ${data.email}`,
    data.message ? `📝 *הודעה:* ${data.message}` : '',
  ]
    .join('\n')
    .trim()

  const url = `${GREEN_API_BASE_URL.replace(/\/+$/, '')}/waInstance${GREEN_API_INSTANCE_ID}/sendMessage/${GREEN_API_API_TOKEN}`
  const res = await fetch(url, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({chatId: WHATSAPP_CHAT_ID, message}),
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`WhatsApp request failed with status ${res.status}`)
}
