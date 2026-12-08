import type {MetadataRoute} from 'next'
import {getNavRoutes} from '@/lib/sanity'
import {HOME_SLUG, SITE_URL, routeHref} from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await getNavRoutes()
  return routes.map((r) => ({
    url: `${SITE_URL}${r.slug.current === HOME_SLUG ? '' : routeHref(r.slug.current)}`,
    lastModified: new Date(r._updatedAt),
    changeFrequency: 'weekly',
    priority: r.slug.current === HOME_SLUG ? 1 : 0.7,
  }))
}
