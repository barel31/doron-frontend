import Link from 'next/link'
import CmsImage from './CmsImage'
import {ArrowIcon, ExternalIcon, QuoteIcon} from './icons'
import {hotspotPosition, imageUrl} from '@/lib/image'
import type {CardItem} from '@/lib/types'
import {clean, isExternalHref} from '@/lib/utils'

function CardLink({href, children, className}: {href: string; children: React.ReactNode; className?: string}) {
  return isExternalHref(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

function ArticleCard({card}: {card: CardItem}) {
  const src = imageUrl(card.image)
  const href = clean(card.link)
  const external = isExternalHref(href)
  let source = ''
  if (external) {
    try {
      source = new URL(href).hostname.replace(/^www\./, '')
    } catch {}
  }

  return (
    <article className="card group relative flex flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl">
      {src && (
        <div className="relative aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-ink-800">
          <CmsImage
            src={src}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={{objectPosition: hotspotPosition(card.image)}}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {source && <p className="mb-2 text-xs font-medium tracking-wide text-gold-600 dark:text-gold-300" dir="ltr" style={{textAlign: 'right'}}>{source}</p>}
        {card.title && (
          <h3 className="font-serif text-xl leading-snug font-bold text-ink-900 dark:text-white">
            {href ? (
              <CardLink href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
                {card.title}
              </CardLink>
            ) : (
              card.title
            )}
          </h3>
        )}
        {card.content && <p className="mt-3 line-clamp-5 leading-relaxed text-ink-600 dark:text-ink-300">{card.content}</p>}
        {href && (
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-gold-700 dark:text-gold-300">
            קרא עוד
            {external ? <ExternalIcon /> : <ArrowIcon className="transition-transform group-hover:-translate-x-1" />}
          </span>
        )}
      </div>
    </article>
  )
}

export function Cards({cards}: {cards: CardItem[]}) {
  if (!cards.length) return null
  return (
    <section aria-label="כרטיסיות" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <ArticleCard key={card._key} card={card} />
      ))}
    </section>
  )
}

/** Client recommendations: quote style cards (title = client name, content = quote). */
export function Testimonials({cards, title}: {cards: CardItem[]; title?: string}) {
  const valid = cards.filter((c) => c.content)
  if (!valid.length) return null
  return (
    <section aria-labelledby={title ? 'testimonials-title' : undefined}>
      {title && (
        <div className="mb-10 text-center">
          <h2 id="testimonials-title" className="font-serif text-3xl font-bold text-ink-900 sm:text-4xl dark:text-white">
            {title}
          </h2>
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {valid.map((card) => {
          const src = imageUrl(card.image)
          return (
            <figure key={card._key} className="card relative flex flex-col p-8">
              <QuoteIcon className="absolute top-6 left-6 text-5xl text-gold-200 dark:text-gold-700/50" />
              <blockquote className="relative pe-12 text-lg leading-[1.8] text-ink-700 dark:text-ink-200">{card.content}</blockquote>
              {card.title && (
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5 dark:border-ink-800">
                  {src ? (
                    <span className="relative size-11 overflow-hidden rounded-full">
                      <CmsImage src={src} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="flex size-11 items-center justify-center rounded-full bg-ink-900 font-serif text-lg font-bold text-gold-300 dark:bg-ink-800">
                      {card.title.trim().charAt(0)}
                    </span>
                  )}
                  <span className="font-semibold text-ink-900 dark:text-white">{card.title}</span>
                </figcaption>
              )}
            </figure>
          )
        })}
      </div>
    </section>
  )
}
