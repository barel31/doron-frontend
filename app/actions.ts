'use server'

import {contactSchema, type ContactData, type ContactFormState} from '@/lib/contact'
import {sendLeadEmail, sendLeadWhatsAppAlert} from '@/lib/notify'

export async function submitContactForm(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get('company') ?? '').trim()) return {status: 'success'}

  const values: Partial<ContactData> = {
    name: String(formData.get('name') ?? ''),
    tel: String(formData.get('tel') ?? ''),
    email: String(formData.get('email') ?? ''),
    message: String(formData.get('message') ?? ''),
  }

  const parsed = contactSchema.safeParse(values)
  if (!parsed.success) {
    const errors: Partial<Record<keyof ContactData, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactData
      errors[key] ??= issue.message
    }
    return {status: 'invalid', errors, values}
  }

  // Email is the sole delivery channel for inquiry details.
  try {
    await sendLeadEmail(parsed.data)
  } catch {
    console.error('[contact] email delivery failed')
    return {status: 'error', values}
  }

  // Alert only after delivery. A WhatsApp failure must not prompt a duplicate submission.
  try {
    await sendLeadWhatsAppAlert()
  } catch {
    console.warn('[contact] WhatsApp alert failed')
  }

  return {status: 'success'}
}
