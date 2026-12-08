'use client'

import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {useActionState, useEffect, useId} from 'react'
import {submitContactForm} from '@/app/actions'
import type {ContactData, ContactFormState} from '@/lib/contact'
import {cn, telHref} from '@/lib/utils'

type Field = {name: keyof ContactData; label: string; type: string; autoComplete: string; inputMode?: 'tel' | 'email'}

const FIELDS: Field[] = [
  {name: 'name', label: 'שם', type: 'text', autoComplete: 'name'},
  {name: 'tel', label: 'טלפון', type: 'tel', autoComplete: 'tel', inputMode: 'tel'},
  {name: 'email', label: 'אימייל', type: 'email', autoComplete: 'email', inputMode: 'email'},
]

export default function ContactForm({
  layout = 'stacked',
  withMessage = false,
  phone,
}: {
  layout?: 'inline' | 'stacked'
  withMessage?: boolean
  /** Shown as a fallback when sending fails. */
  phone?: string
}) {
  const router = useRouter()
  const id = useId()
  const [state, action, pending] = useActionState<ContactFormState, FormData>(submitContactForm, {status: 'idle'})

  useEffect(() => {
    if (state.status === 'success') router.push('/thank-you')
  }, [state, router])

  const errors = state.status === 'invalid' ? state.errors : {}
  const values = state.status === 'invalid' || state.status === 'error' ? state.values : {}
  const inline = layout === 'inline'

  return (
    <form action={action} noValidate className="w-full">
      <div className={cn('grid gap-3', inline ? 'sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]' : 'grid-cols-1')}>
        {FIELDS.map((field) => (
          <div key={field.name}>
            <label htmlFor={`${id}-${field.name}`} className={cn('mb-1.5 block text-sm font-medium', inline && 'sr-only')}>
              {field.label} <span className="text-gold-600 dark:text-gold-300">*</span>
            </label>
            <input
              id={`${id}-${field.name}`}
              name={field.name}
              type={field.type}
              inputMode={field.inputMode}
              autoComplete={field.autoComplete}
              placeholder={inline ? `${field.label} *` : undefined}
              defaultValue={values[field.name]}
              required
              dir={field.type === 'text' ? undefined : 'rtl'}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${id}-${field.name}-error` : undefined}
              className={cn('field', errors[field.name] && 'border-red-500 focus:border-red-500 focus:ring-red-500/15')}
            />
            {errors[field.name] && (
              <p id={`${id}-${field.name}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        {withMessage && (
          <div>
            <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-medium">
              הודעה
            </label>
            <textarea
              id={`${id}-message`}
              name="message"
              rows={4}
              defaultValue={values.message}
              aria-invalid={Boolean(errors.message)}
              className="field resize-y"
            />
            {errors.message && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
          </div>
        )}

        {/* Honeypot against spam bots */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <button type="submit" disabled={pending} className={cn('btn-gold', inline ? 'sm:col-span-2 lg:col-span-1' : 'mt-1 w-full')}>
          {pending ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              שולח…
            </>
          ) : (
            'שליחה'
          )}
        </button>
      </div>

      <div aria-live="polite">
        {state.status === 'error' && (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 dark:bg-red-950/60 dark:text-red-200">
            לא הצלחנו לשלוח את ההודעה כרגע.
            {phone && (
              <>
                {' '}
                ניתן להתקשר ישירות:{' '}
                <a href={telHref(phone)} className="font-semibold underline" dir="ltr">
                  {phone}
                </a>
              </>
            )}
          </p>
        )}
      </div>

      <p className={cn('mt-3 text-sm opacity-75', inline && 'text-center lg:text-start')}>
        הפרטים ישמשו לצורך מענה בלבד —{' '}
        <Link href="/privacy" className="underline underline-offset-4 hover:opacity-100">
          לקריאה נוספת
        </Link>
      </p>
    </form>
  )
}
