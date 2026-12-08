import {z} from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'נא להזין שם').max(80, 'השם ארוך מדי'),
  tel: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s\-()]{7,18}$/, 'נא להזין מספר טלפון תקין'),
  email: z.email('נא להזין כתובת אימייל תקינה').trim().max(120),
  message: z.string().trim().max(2000, 'ההודעה ארוכה מדי').optional().default(''),
})

export type ContactData = z.infer<typeof contactSchema>

export type ContactFormState =
  | {status: 'idle'}
  | {status: 'invalid'; errors: Partial<Record<keyof ContactData, string>>; values: Partial<ContactData>}
  | {status: 'error'; values: Partial<ContactData>}
  | {status: 'success'}
