import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import Hero from '@/components/Hero'
import PageBody from '@/components/PageBody'
import ContactSection from '@/components/ContactSection'
import {getContactInfo, getNavRoutes, getRoute} from '@/lib/sanity'
import {routeMetadata} from '@/lib/metadata'
import {CONTACT_SLUG, HOME_SLUG} from '@/lib/site'

export const revalidate = 60
// Pages added in the CMS after the build are rendered on first visit.
export const dynamicParams = true

type Props = {params: Promise<{slug: string}>}

export async function generateStaticParams() {
  const routes = await getNavRoutes()
  return routes.filter((r) => r.slug.current !== HOME_SLUG).map((r) => ({slug: r.slug.current}))
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const route = await getRoute(decodeURIComponent(slug))
  return route ? routeMetadata(route) : {title: 'העמוד לא נמצא', robots: {index: false}}
}

export default async function Page({params}: Props) {
  const {slug} = await params
  const decoded = decodeURIComponent(slug)
  const [route, contact] = await Promise.all([getRoute(decoded), getContactInfo()])
  if (!route || decoded === HOME_SLUG) notFound()

  const isContact = decoded === CONTACT_SLUG

  return (
    <>
      <Hero route={route} overlap={isContact} />
      {isContact && <ContactSection contact={contact} />}
      <div className="container-page py-14 sm:py-20">
        <PageBody route={route} />
      </div>
    </>
  )
}
