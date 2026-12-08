/** Public address of the site, used for canonical links, sitemap and Open Graph. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_PRODUCTION_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  'https://doron-hadad.vercel.app'
).replace(/\/+$/, '')

export const SITE_NAME = 'עו"ד דורון חדד'
export const SITE_TITLE = 'דורון חדד - עורך דין וטוען רבני בבני ברק'
export const SITE_DESCRIPTION =
  'עורך דין וטוען רבני דורון חדד מספק ייעוץ משפטי מקצועי בתחומי מקרקעין, משפחה, אזרחי, הוצאה לפועל, ירושה ועוד. משרדו ממוקם בבני ברק ונותן שירותים ללקוחות באזור.'
export const SHARE_BANNER = '/og-banner.jpg'
export const SITE_KEYWORDS =
  'דורון חדד, עורך דין בבני ברק, טוען רבני בבני ברק, עורך דין מקרקעין, עורך דין משפחה, עורך דין ירושה וצוואות, עורך דין הוצאה לפועל, עורך דין אזרחי'

/** Google preview text for pages whose CMS content is only a short label. */
export const PAGE_DESCRIPTIONS: Record<string, string> = {
  expertise: 'תחומי ההתמחות של עו"ד וטוען רבני דורון חדד בבני ברק: דיני משפחה ומקרקעין.',
  articles: 'כתבות על עו"ד וטוען רבני דורון חדד, משרד עורכי דין בבני ברק.',
  recommendations: 'המלצות לקוחות על עו"ד וטוען רבני דורון חדד, משרד עורכי דין בבני ברק.',
  'contact-me': `יצירת קשר עם משרד עו"ד וטוען רבני דורון חדד, ז'בוטינסקי 9, בני ברק: טלפון, וואטסאפ וטופס פנייה.`,
}

/** How often (seconds) pages re-read content from the CMS. */
export const REVALIDATE_SECONDS = 60

export const HOME_SLUG = '/'
export const CONTACT_SLUG = 'contact-me'
export const RECOMMENDATIONS_SLUG = 'recommendations'

export function routeHref(slug: string): string {
  return slug === HOME_SLUG ? '/' : `/${slug}`
}
