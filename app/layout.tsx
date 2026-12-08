import './globals.css'

import type {Metadata, Viewport} from 'next'
import {Frank_Ruhl_Libre, Rubik} from 'next/font/google'
import {Analytics} from '@vercel/analytics/next'
import {SpeedInsights} from '@vercel/speed-insights/next'
import Header, {type NavItem} from '@/components/Header'
import Footer from '@/components/Footer'
import ThemeProvider from '@/components/ThemeProvider'
import ThirdPartyScripts from '@/components/ThirdPartyScripts'
import {getContactInfo, getNavRoutes} from '@/lib/sanity'
import {SHARE_BANNER, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_TITLE, SITE_URL, routeHref} from '@/lib/site'
import {clean, telHref} from '@/lib/utils'

const rubik = Rubik({subsets: ['hebrew', 'latin'], variable: '--font-rubik', display: 'swap'})
const frank = Frank_Ruhl_Libre({subsets: ['hebrew', 'latin'], variable: '--font-frank', display: 'swap'})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default: SITE_TITLE, template: `%s | ${SITE_TITLE}`},
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  openGraph: {type: 'website', locale: 'he_IL', siteName: SITE_NAME, title: SITE_TITLE, description: SITE_DESCRIPTION, url: '/', images: [{url: SHARE_BANNER, width: 1200, height: 630}]},
  twitter: {card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION},
  other: {'google-site-verification': 'oLou05k7JXCvfbsQl-8YhBq73nsGZwf6lViRe6E4lwI'},
}

export const viewport: Viewport = {
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#f8f6f1'},
    {media: '(prefers-color-scheme: dark)', color: '#0a1120'},
  ],
}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const [routes, contact] = await Promise.all([getNavRoutes(), getContactInfo()])

  const items: NavItem[] = routes
    .filter((r) => !r.isChild)
    .map((r) => ({
      name: r.name,
      href: routeHref(r.slug.current),
      children: r.children?.filter(Boolean).map((c) => ({name: c.name, href: routeHref(c.slug.current)})),
    }))
  const heroPaths = routes.map((r) => routeHref(r.slug.current))
  const phone = clean(contact.mobile || contact.phone)

  return (
    <html lang="he" dir="rtl" suppressHydrationWarning className={`${rubik.variable} ${frank.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-gold-500 px-5 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:right-3"
        >
          דילוג לתוכן
        </a>
        <ThemeProvider>
          <Header items={items} phone={phone} phoneHref={telHref(phone)} heroPaths={heroPaths} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer items={items} contact={contact} />
        </ThemeProvider>
        <ThirdPartyScripts />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
