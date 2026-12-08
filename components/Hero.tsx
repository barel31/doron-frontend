import {PortableText, type PortableTextComponents, type PortableTextBlockComponent} from '@portabletext/react'
import CmsImage from './CmsImage'
import {hotspotPosition, imageUrl} from '@/lib/image'
import type {Route} from '@/lib/types'
import {cn} from '@/lib/utils'

/** The first header line is the page's <h1>; the rest are taglines. */
const line: PortableTextBlockComponent = ({children, index}) =>
  index === 0 ? (
    <h1 className="font-serif text-4xl leading-[1.15] font-bold text-balance text-white sm:text-5xl lg:text-6xl">
      {children}
    </h1>
  ) : (
    <p className="mt-3 text-lg leading-relaxed text-balance text-ink-100 sm:text-xl lg:text-2xl">{children}</p>
  )

const headerComponents: PortableTextComponents = {
  block: {normal: line, h1: line, h2: line, h3: line, h4: line, h5: line, goldH1: line, goldText: line, blockquote: line},
  marks: {link: ({children}) => <>{children}</>},
}

export default function Hero({
  route,
  home = false,
  overlap = false,
  children,
}: {
  route: Route
  home?: boolean
  /** Leave room at the bottom for cards that overlap the hero. */
  overlap?: boolean
  /** Extra content under the title, such as call-to-action buttons. */
  children?: React.ReactNode
}) {
  const src = imageUrl(route.image)
  const hasHeader = Boolean(route.header?.length)

  return (
    <section
      className={cn(
        'relative isolate flex items-end overflow-hidden bg-ink-900',
        home ? 'min-h-[78svh] pt-32 pb-16 sm:pb-24' : 'min-h-[22rem] pt-36 sm:min-h-[26rem]',
        !home && (overlap ? 'pb-20 sm:pb-28' : 'pb-12 sm:pb-16'),
      )}
    >
      {src && (
        <CmsImage
          src={src}
          alt={route.image?.alt ?? ''}
          fill
          priority
          sizes="100vw"
          quality={80}
          className="-z-20 object-cover"
          style={{objectPosition: hotspotPosition(route.image)}}
        />
      )}
      {/* Navy wash for legible text on any photo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/95 via-ink-950/55 to-ink-950/20"
      />
      {/* Keeps the menu readable over bright photos */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink-950/75 to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-ink-950/60 via-transparent to-transparent" />

      <div className="container-page animate-fade-up">
        <div className={cn('max-w-3xl', home && 'border-s-2 border-gold-400 ps-6 sm:ps-8')}>
          {hasHeader ? (
            <PortableText value={route.header!} components={headerComponents} />
          ) : (
            <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">{route.name}</h1>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
