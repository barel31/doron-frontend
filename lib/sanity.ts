import 'server-only'

import {cache} from 'react'
import {createClient} from '@sanity/client'
import type {ContactInfo, NavRoute, Route} from './types'
import {HOME_SLUG} from './site'

export const projectId = 'cprr9tyl'
export const dataset = 'production'

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  useCdn: true,
  perspective: 'published',
})

const ROUTE_FIELDS = /* groq */ `
  _id, _createdAt, _updatedAt, name, slug, keywords, isChild,
  "children": children[]->{_id, name, slug},
  image, header, content, images, qAndA, cards
`

const NAV_QUERY = /* groq */ `
  *[_type == "routes" && defined(slug.current)] | order(_createdAt asc) {
    _id, name, slug, isChild, _updatedAt,
    "children": children[]->{_id, name, slug}
  }
`

const ROUTE_QUERY = /* groq */ `*[_type == "routes" && slug.current == $slug][0]{${ROUTE_FIELDS}}`

const CONTACT_QUERY = /* groq */ `*[_type == "contactInfo"][0]{
  name, nameEnglish, phone, mobile, email, fax, address, facebook, linkedin, image, bio
}`

/** All pages, home first, in the order they were created. Deduped per request. */
export const getNavRoutes = cache(async (): Promise<NavRoute[]> => {
  const routes = await client.fetch<NavRoute[]>(NAV_QUERY, {}, {tag: 'nav'})
  const home = routes.find((r) => r.slug.current === HOME_SLUG)
  return home ? [home, ...routes.filter((r) => r !== home)] : routes
})

export const getRoute = cache(async (slug: string): Promise<Route | null> =>
  client.fetch<Route | null>(ROUTE_QUERY, {slug}, {tag: 'route'}),
)

export const getContactInfo = cache(async (): Promise<ContactInfo> =>
  client.fetch<ContactInfo>(CONTACT_QUERY, {}, {tag: 'contact'}),
)
