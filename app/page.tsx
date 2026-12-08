import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import Link from 'next/link'
import Hero from '@/components/Hero'
import PageBody from '@/components/PageBody'
import ContactForm from '@/components/ContactForm'
import {Testimonials} from '@/components/Cards'
import {PhoneIcon} from '@/components/icons'
import {getContactInfo, getRoute} from '@/lib/sanity'
import {routeMetadata} from '@/lib/metadata'
import {CONTACT_SLUG, HOME_SLUG, RECOMMENDATIONS_SLUG, routeHref} from '@/lib/site'
import {clean, telHref} from '@/lib/utils'
import {legalServiceJsonLd} from '@/lib/structuredData'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const route = await getRoute(HOME_SLUG)
  return route ? routeMetadata(route) : {}
}

export default async function HomePage() {
  const [route, recommendations, contact] = await Promise.all([
    getRoute(HOME_SLUG),
    getRoute(RECOMMENDATIONS_SLUG),
    getContactInfo(),
  ])
  if (!route) notFound()

  const mobile = clean(contact.mobile || contact.phone)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: legalServiceJsonLd(contact)}} />
      <Hero route={route} home>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={telHref(mobile)} className="btn-gold">
            <PhoneIcon />
            <span dir="ltr">{mobile}</span>
          </a>
          <Link href={routeHref(CONTACT_SLUG)} className="btn-ghost border-white/30 text-white hover:bg-white/10">
            צור קשר
          </Link>
        </div>
      </Hero>

      {/* Quick contact bar */}
      <section aria-label="השארת פרטים" className="relative z-10 container-page -mt-10 sm:-mt-12">
        <div className="card grid gap-5 p-6 sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-10">
          <a href={telHref(mobile)} className="group text-center font-serif text-xl leading-snug font-bold text-ink-900 sm:text-2xl lg:text-start dark:text-white">
            לייעוץ ראשוני התקשרו{' '}
            <span dir="ltr" className="whitespace-nowrap text-gold-600 group-hover:underline dark:text-gold-300">
              {mobile}
            </span>{' '}
            או השאירו פרטים:
          </a>
          <ContactForm layout="inline" phone={mobile} />
        </div>
      </section>

      <div className="container-page py-16 sm:py-20">
        <PageBody route={route} />
      </div>

      {recommendations?.cards?.length ? (
        <div className="border-t border-ink-100 bg-white py-16 sm:py-20 dark:border-ink-800 dark:bg-ink-900">
          <div className="container-page max-w-5xl">
            <Testimonials cards={recommendations.cards} title="מה הלקוחות שלנו אומרים עלינו" />
          </div>
        </div>
      ) : null}
    </>
  )
}
