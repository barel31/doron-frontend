import RichText from './RichText'
import Faq from './Faq'
import Gallery, {type GalleryImage} from './Gallery'
import {Cards, Testimonials} from './Cards'
import {imageDimensions, imageUrl} from '@/lib/image'
import type {CardItem, Route} from '@/lib/types'

/** Cards with neither image nor link are client quotes; the rest are article cards. */
export function isQuoteCards(cards: CardItem[]) {
  return cards.every((c) => !c.image?.asset && !c.link)
}

export function galleryImages(route: Route): GalleryImage[] {
  return (route.images ?? []).flatMap((img, i) => {
    const src = imageUrl(img)
    return src ? [{key: img._key ?? String(i), src, alt: img.alt ?? `${route.name} - תמונה ${i + 1}`, ...imageDimensions(img)}] : []
  })
}

/** Main content of a CMS page: rich text, FAQ, gallery and cards. */
export default function PageBody({route}: {route: Route}) {
  const cards = route.cards ?? []
  return (
    <div className="space-y-16">
      {route.content?.length ? <RichText value={route.content} className="mx-auto max-w-3xl" /> : null}
      {route.qAndA?.length ? (
        <div className="mx-auto max-w-3xl">
          <Faq items={route.qAndA} />
        </div>
      ) : null}
      {route.images?.length ? (
        <div className="mx-auto max-w-5xl">
          <Gallery images={galleryImages(route)} />
        </div>
      ) : null}
      {cards.length ? (
        isQuoteCards(cards) ? (
          <div className="mx-auto max-w-5xl">
            <Testimonials cards={cards} />
          </div>
        ) : (
          <Cards cards={cards} />
        )
      ) : null}
    </div>
  )
}
