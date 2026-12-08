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
  'עוד, עו"ד, עורך דין, דורון חדד, עורך דין רבני, עורך דין מקרקעין, עורך דין משפחה, עורך דין אזרחי, עורך דין הוצאה לפועל, עורך דין ירושה, עורך דין יחסי ציבור, עורך דין יחסי ציבור רמת גן, עורך דין רמת גן, עורך דין תל אביב, עורך דין גבעתיים, עורך דין רמת השרון, עורך דין רעננה, עורך דין כפר סבא, עורך דין ראשון לציון, עורך דין פתח תקווה, עורך דין ראש העין, עורך דין נתניה, עורך דין חדרה, עורך דין קריית אונו, עורך דין רמלה, עורך דין רחובות, עורך דין יבנה, עורך דין נס ציונה, עורך דין דורן חדד, טוען רבני'

/** How often (seconds) pages re-read content from the CMS. */
export const REVALIDATE_SECONDS = 60

export const HOME_SLUG = '/'
export const CONTACT_SLUG = 'contact-me'
export const RECOMMENDATIONS_SLUG = 'recommendations'

export function routeHref(slug: string): string {
  return slug === HOME_SLUG ? '/' : `/${slug}`
}
