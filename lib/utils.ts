import {clsx, type ClassValue} from 'clsx'
import {twMerge} from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Removes invisible bidi control characters that sometimes sneak into CMS text (e.g. U+202C). */
export function clean(value?: string | null): string {
  return (value ?? '').replace(/[‎‏‪-‮⁦-⁩]/g, '').trim()
}

/** "050-4741117" -> "tel:+972504741117" */
export function telHref(phone?: string | null): string {
  const digits = clean(phone).replace(/[^\d+]/g, '')
  if (!digits) return ''
  if (digits.startsWith('+')) return `tel:${digits}`
  if (digits.startsWith('0')) return `tel:+972${digits.slice(1)}`
  return `tel:${digits}`
}

export function isExternalHref(href?: string | null): boolean {
  return /^https?:\/\//i.test(href ?? '')
}

/** Pulls the video id out of watch, embed, shorts and youtu.be links. */
export function youTubeId(url?: string | null): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname.endsWith('youtu.be')) return u.pathname.slice(1).split('/')[0] || null
    const v = u.searchParams.get('v')
    if (v) return v
    const match = u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)
    return match ? match[1] : null
  } catch {
    return null
  }
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat('he-IL', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Asia/Jerusalem',
  }).format(new Date(value))
}
