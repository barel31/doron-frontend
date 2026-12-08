import type {ReactNode} from 'react'
import type {ContactInfo} from '@/lib/types'
import {clean, cn, telHref} from '@/lib/utils'
import {FaxIcon, MailIcon, MapPinIcon, MobileIcon, PhoneIcon} from './icons'

type Row = {label: string; value: string; href?: string; icon: ReactNode; ltr?: boolean}

export function contactRows(contact: ContactInfo, {withFax = true} = {}): Row[] {
  const email = clean(contact.email)
  const rows: Row[] = [
    {label: 'נייד', value: clean(contact.mobile), href: telHref(contact.mobile), icon: <MobileIcon />, ltr: true},
    {label: 'טלפון', value: clean(contact.phone), href: telHref(contact.phone), icon: <PhoneIcon />, ltr: true},
    {label: 'פקס', value: clean(contact.fax), icon: <FaxIcon />, ltr: true},
    {label: 'אימייל', value: email, href: `mailto:${email}`, icon: <MailIcon />, ltr: true},
    {
      label: 'כתובת',
      value: clean(contact.address),
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clean(contact.address))}`,
      icon: <MapPinIcon />,
    },
  ]
  return rows.filter((r) => r.value && (withFax || r.label !== 'פקס'))
}

export default function ContactDetails({
  contact,
  tone = 'light',
  withFax = true,
}: {
  contact: ContactInfo
  tone?: 'light' | 'dark'
  withFax?: boolean
}) {
  return (
    <ul className="space-y-1">
      {contactRows(contact, {withFax}).map((row) => {
        const body = (
          <>
            <span
              className={cn(
                'flex size-10 shrink-0 items-center justify-center rounded-full text-lg',
                tone === 'dark' ? 'bg-white/5 text-gold-300' : 'bg-gold-50 text-gold-600 dark:bg-ink-800 dark:text-gold-300',
              )}
            >
              {row.icon}
            </span>
            <span className="min-w-0">
              <span className={cn('block text-xs', tone === 'dark' ? 'text-ink-300' : 'text-ink-500 dark:text-ink-300')}>
                {row.label}
              </span>
              <span className="block break-words" dir={row.ltr ? 'ltr' : undefined} style={row.ltr ? {textAlign: 'right'} : undefined}>
                {row.value}
              </span>
            </span>
          </>
        )
        const className = cn(
          'flex items-center gap-3 rounded-xl p-2 -mx-2',
          row.href && (tone === 'dark' ? 'transition-colors hover:bg-white/5' : 'transition-colors hover:bg-ink-50 dark:hover:bg-ink-800/60'),
        )
        const external = row.href?.startsWith('https://')
        return (
          <li key={row.label}>
            {row.href ? (
              <a
                href={row.href}
                className={className}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                {body}
              </a>
            ) : (
              <div className={className}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
