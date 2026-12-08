import Image from 'next/image'
import Link from 'next/link'
import type {ContactInfo} from '@/lib/types'
import {clean} from '@/lib/utils'
import ContactDetails from './ContactDetails'
import MapEmbed from './MapEmbed'
import ThemeToggle from './ThemeToggle'
import type {NavItem} from './Header'
import {FacebookIcon, LinkedInIcon} from './icons'

function isRealProfile(url?: string) {
  // The CMS pre-fills bare "https://www.facebook.com/" style values; only show real profile links.
  const value = clean(url)
  if (!/^https?:\/\//.test(value)) return false
  try {
    return new URL(value).pathname.replace(/\//g, '').length > 0
  } catch {
    return false
  }
}

export default function Footer({items, contact}: {items: NavItem[]; contact: ContactInfo}) {
  const socials = [
    {href: clean(contact.facebook), label: 'פייסבוק', icon: <FacebookIcon />},
    {href: clean(contact.linkedin), label: 'לינקדאין', icon: <LinkedInIcon />},
  ].filter((s) => isRealProfile(s.href))

  return (
    <footer className="relative bg-ink-950 text-ink-100">
      <div aria-hidden className="h-px bg-gradient-to-l from-transparent via-gold-500/60 to-transparent" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1.2fr_1.4fr]">
        <div>
          <Link href="/" className="inline-block rounded-lg bg-white px-2 py-1">
            <Image src="/logo.webp" alt="דורון חדד - עורך דין וטוען רבני" width={257} height={99} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 leading-relaxed text-ink-300">
            עורך דין וטוען רבני
            <br />
            מקרקעין - משפחה - אזרחי - הוצאה לפועל
          </p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-full bg-white/5 text-lg text-ink-200 transition-colors hover:bg-gold-500 hover:text-ink-950"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        <nav aria-label="ניווט באתר">
          <h2 className="mb-4 font-serif text-lg font-bold text-white">ניווט באתר</h2>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-300 transition-colors hover:text-gold-300">
                  {item.name}
                </Link>
                {item.children?.length ? (
                  <ul className="mt-2 ms-3 space-y-2 border-s border-white/10 ps-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="text-sm text-ink-400 transition-colors hover:text-gold-300">
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-serif text-lg font-bold text-white">יצירת קשר</h2>
          <ContactDetails contact={contact} tone="dark" />
        </div>

        <div>
          <h2 className="mb-4 font-serif text-lg font-bold text-white">מפה</h2>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            <MapEmbed address={contact.address} className="h-64 grayscale-[35%]" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-sm text-ink-400 sm:flex-row">
          <p>
            כל הזכויות שמורות © {new Date().getFullYear()} {clean(contact.name) ? `עו"ד ${clean(contact.name)}` : ''}
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span>ערכת נושא:</span>
              <ThemeToggle className="size-9 text-lg text-ink-200" />
            </div>
            <p>
              נבנה על ידי{' '}
              <a
                href="https://www.linkedin.com/in/barel-shraga/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-200 underline-offset-4 hover:text-gold-300 hover:underline"
              >
                barel31
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
