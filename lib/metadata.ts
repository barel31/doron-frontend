import type {Metadata} from 'next'
import {shareImageUrl} from './image'
import {firstText} from './portableText'
import {HOME_SLUG, PAGE_DESCRIPTIONS, SHARE_BANNER, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_TITLE, routeHref} from './site'
import type {Route} from './types'

/** Title, description, canonical URL and share image for a CMS page. */
export function routeMetadata(route: Route): Metadata {
  const isHome = route.slug.current === HOME_SLUG
  const path = routeHref(route.slug.current)
  const fullTitle = isHome ? SITE_TITLE : `${route.name} | ${SITE_TITLE}`
  const description =
    PAGE_DESCRIPTIONS[route.slug.current] || firstText(route.content) || firstText(route.header) || SITE_DESCRIPTION
  const keywords = route.keywords?.trim() ? `${route.keywords.trim()}, ${SITE_KEYWORDS}` : SITE_KEYWORDS
  // The home page and pages without a photo share the branded banner.
  const image = (!isHome && shareImageUrl(route.image)) || SHARE_BANNER
  const images = [{url: image, width: 1200, height: 630}]

  return {
    title: isHome ? {absolute: SITE_TITLE} : route.name,
    description,
    keywords,
    alternates: {canonical: path},
    openGraph: {type: 'website', locale: 'he_IL', siteName: SITE_NAME, title: fullTitle, description, url: path, images},
    twitter: {card: 'summary_large_image', title: fullTitle, description, images: images.map((i) => i.url)},
  }
}
