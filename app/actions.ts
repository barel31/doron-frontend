'use server'

import {contactSchema, type ContactData, type ContactFormState} from '@/lib/contact'
import {sendLeadEmail, sendLeadWhatsApp} from '@/lib/notify'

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

  // Send both in parallel; the lead is delivered if at least one channel works.
  const results = await Promise.allSettled([sendLeadEmail(parsed.data), sendLeadWhatsApp(parsed.data)])
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`[contact] ${i === 0 ? 'email' : 'whatsapp'} failed:`, r.reason)
  })

  return results.some((r) => r.status === 'fulfilled') ? {status: 'success'} : {status: 'error', values}
}
