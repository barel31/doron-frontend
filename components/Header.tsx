'use client'

import Image from 'next/image'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'
import ThemeToggle from './ThemeToggle'
import {ChevronDownIcon, CloseIcon, MenuIcon, PhoneIcon} from './icons'
import {cn} from '@/lib/utils'

export type NavItem = {name: string; href: string; children?: {name: string; href: string}[]}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header({
  items,
  phone,
  phoneHref,
  heroPaths,
}: {
  items: NavItem[]
  phone: string
  phoneHref: string
  /** Paths that start with a dark hero image, where the header can be transparent at the top. */
  heroPaths: string[]
}) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const overHero = heroPaths.includes(pathname) && !scrolled && !open
  const childActive = (item: NavItem) => item.children?.some((c) => isActive(pathname, c.href))

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300',
        overHero
          ? 'bg-transparent text-white'
          : 'bg-white/90 text-ink-900 shadow-[0_1px_0_rgb(17_26_46/0.08)] backdrop-blur-md dark:bg-ink-950/90 dark:text-ink-50 dark:shadow-[0_1px_0_rgb(255_255_255/0.06)]',
      )}
    >
      <div aria-hidden className="scroll-progress absolute inset-x-0 top-0 h-0.5 bg-gold-400" />

      <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:h-20 sm:px-6">
        <Link href="/" className="shrink-0 rounded-lg bg-white px-2 py-1 shadow-sm" aria-label="דורון חדד - עמוד הבית">
          <Image src="/logo.webp" alt="דורון חדד - עורך דין וטוען רבני" width={257} height={99} priority className="h-10 w-auto sm:h-12" />
        </Link>

        <nav aria-label="ניווט ראשי" className="hidden flex-1 justify-center nav:flex">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const active = isActive(pathname, item.href) || childActive(item)
              const linkClass = cn(
                'relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors',
                'after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-center after:scale-x-0 after:bg-gold-400 after:transition-transform hover:after:scale-x-100',
                active && 'text-gold-600 after:scale-x-100 dark:text-gold-300',
                active && overHero && 'text-gold-300',
              )

              if (!item.children?.length) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
                      {item.name}
                    </Link>
                  </li>
                )
              }

              return (
                <li key={item.href} className="group relative">
                  <Link href={item.href} className={linkClass} aria-haspopup="true">
                    {item.name}
                    <ChevronDownIcon className="text-sm transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute top-full right-0 pt-2 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="card min-w-56 p-2 text-ink-900 dark:text-ink-50">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={isActive(pathname, child.href) ? 'page' : undefined}
                            className="block rounded-xl px-4 py-2.5 text-[0.95rem] transition-colors hover:bg-ink-50 aria-[current=page]:text-gold-600 dark:hover:bg-ink-800 dark:aria-[current=page]:text-gold-300"
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1 nav:ms-0">
          <a
            href={phoneHref}
            className={cn(
              'btn hidden px-4 py-2 text-[0.95rem] sm:inline-flex',
              overHero ? 'bg-white/10 ring-1 ring-white/30 hover:bg-white/20' : 'bg-ink-900 text-white hover:bg-ink-800 dark:bg-gold-500 dark:text-ink-950 dark:hover:bg-gold-400',
            )}
            title="טלפון"
          >
            <PhoneIcon />
            <span dir="ltr">{phone}</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-2xl hover:bg-current/10 nav:hidden"
            aria-label={open ? 'סגירת תפריט' : 'פתיחת תפריט'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink-100 bg-white px-4 pb-10 sm:h-[calc(100dvh-5rem)] nav:hidden dark:border-ink-800 dark:bg-ink-950"
      >
        <nav aria-label="ניווט ראשי (נייד)" className="mx-auto max-w-lg pt-4">
          <ul className="divide-y divide-ink-100 dark:divide-ink-800">
            {items.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className="block rounded-xl px-3 py-3 text-lg font-medium aria-[current=page]:text-gold-600 dark:aria-[current=page]:text-gold-300"
                >
                  {item.name}
                </Link>
                {item.children?.length ? (
                  <ul className="mb-2 ms-4 border-s border-gold-300/60 ps-2">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={isActive(pathname, child.href) ? 'page' : undefined}
                          className="block rounded-xl px-3 py-2 text-base text-ink-700 aria-[current=page]:text-gold-600 dark:text-ink-200 dark:aria-[current=page]:text-gold-300"
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <a href={phoneHref} className="btn-gold mt-6 w-full text-lg">
            <PhoneIcon />
            <span dir="ltr">{phone}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
