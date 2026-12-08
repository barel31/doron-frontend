import Link from 'next/link'
import {PortableText, type PortableTextComponents} from '@portabletext/react'
import CmsImage from './CmsImage'
import {imageDimensions, imageUrl} from '@/lib/image'
import type {RichTextValue, SanityImage, YouTubeBlock} from '@/lib/types'
import {cn, isExternalHref, youTubeId} from '@/lib/utils'

function YouTube({value}: {value: YouTubeBlock}) {
  const id = youTubeId(value?.url)
  if (!id) return null
  const isShort = value.url?.includes('/shorts/')
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl bg-ink-900 shadow-lg',
        isShort ? 'aspect-[9/16] w-full max-w-xs' : 'aspect-video w-full max-w-3xl',
      )}
    >
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title="סרטון יוטיוב"
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

function InlineImage({value}: {value: SanityImage}) {
  const src = imageUrl(value)
  if (!src) return null
  const {width, height} = imageDimensions(value)
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl">
      <CmsImage
        src={src}
        alt={value.alt ?? ''}
        width={width}
        height={height}
        sizes="(max-width: 768px) 100vw, 400px"
        className="h-auto max-h-96 w-auto object-contain transition-transform duration-500 hover:scale-[1.02]"
      />
    </a>
  )
}

const components: PortableTextComponents = {
  block: {
    normal: ({children, value}) => {
      const isEmpty = value.children?.every((c) => 'text' in c && !String(c.text ?? '').trim())
      return isEmpty ? <div aria-hidden className="h-3" /> : <p className="my-3 text-lg leading-[1.85]">{children}</p>
    },
    h1: ({children}) => (
      <h2 className="mt-10 mb-5 font-serif text-4xl leading-tight font-bold text-ink-900 first:mt-0 md:text-5xl dark:text-white">
        {children}
      </h2>
    ),
    h2: ({children}) => (
      <h2 className="mt-10 mb-4 font-serif text-3xl leading-tight font-bold text-ink-900 first:mt-0 md:text-4xl dark:text-white">
        {children}
      </h2>
    ),
    h3: ({children}) => (
      <h3 className="mt-9 mb-3 font-serif text-2xl leading-snug font-bold text-ink-900 first:mt-0 md:text-3xl dark:text-white">
        {children}
      </h3>
    ),
    h4: ({children}) => (
      <h4 className="mt-7 mb-2 text-xl leading-snug font-semibold text-ink-800 first:mt-0 md:text-2xl dark:text-ink-50">
        {children}
      </h4>
    ),
    h5: ({children}) => (
      <h5 className="mt-6 mb-2 text-lg leading-snug font-semibold text-ink-800 first:mt-0 md:text-xl dark:text-ink-100">
        {children}
      </h5>
    ),
    goldH1: ({children}) => (
      <h2 className="gold-effect-text mt-10 mb-5 font-serif text-4xl leading-tight font-bold first:mt-0 md:text-5xl">
        {children}
      </h2>
    ),
    goldText: ({children}) => <p className="gold-effect-text my-3 text-lg leading-[1.85] font-medium">{children}</p>,
    blockquote: ({children}) => (
      <blockquote className="my-6 border-s-4 border-gold-400 bg-gold-50/60 py-3 ps-5 pe-4 text-xl leading-relaxed text-ink-800 italic dark:bg-ink-900 dark:text-ink-100">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => <ul className="my-4 space-y-2 ps-1">{children}</ul>,
    number: ({children}) => <ol className="my-4 list-decimal space-y-2 ps-6 marker:font-semibold marker:text-gold-600">{children}</ol>,
    checkmarks: ({children}) => <ul className="my-4 space-y-2 ps-1">{children}</ul>,
  },
  listItem: {
    bullet: ({children}) => (
      <li className="relative ps-6 text-lg leading-[1.8] before:absolute before:top-[0.75em] before:right-0 before:size-2 before:-translate-y-1/2 before:rotate-45 before:bg-gold-500">
        {children}
      </li>
    ),
    number: ({children}) => <li className="ps-1 text-lg leading-[1.8]">{children}</li>,
    checkmarks: ({children}) => (
      <li className="relative ps-7 text-lg leading-[1.8] before:absolute before:right-0 before:font-bold before:text-gold-600 before:content-['✓']">
        {children}
      </li>
    ),
  },
  marks: {
    strong: ({children}) => <strong className="font-semibold text-ink-900 dark:text-white">{children}</strong>,
    em: ({children}) => <em className="font-medium">{children}</em>,
    underline: ({children}) => <span className="underline underline-offset-4">{children}</span>,
    'strike-through': ({children}) => <s>{children}</s>,
    link: ({value, children}) => {
      const href: string = value?.href ?? ''
      const className =
        'font-medium text-gold-700 underline decoration-gold-400/60 underline-offset-4 transition-colors hover:decoration-gold-500 dark:text-gold-300'
      if (isExternalHref(href)) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
          </a>
        )
      }
      if (href.startsWith('/')) {
        return (
          <Link href={href} className={className}>
            {children}
          </Link>
        )
      }
      return (
        <a href={href} className={className}>
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({value}) => <InlineImage value={value} />,
    youtube: ({value}) => <YouTube value={value} />,
    breakTag: () => (
      <div role="separator" className="my-10 flex items-center gap-4 text-gold-400">
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-300/70 dark:to-gold-500/40" />
        <span className="size-1.5 rotate-45 bg-current" />
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-300/70 dark:to-gold-500/40" />
      </div>
    ),
  },
}

const isMedia = (block: RichTextValue[number]) => block._type === 'image' || block._type === 'youtube'

/**
 * Renders CMS rich text. Consecutive images/videos are laid out side by side in a row,
 * like on the original site.
 */
export default function RichText({value, className}: {value?: RichTextValue | null; className?: string}) {
  if (!value?.length) return null

  const runs: {media: boolean; blocks: RichTextValue}[] = []
  for (const block of value) {
    const media = isMedia(block)
    const last = runs.at(-1)
    if (last && last.media === media) last.blocks.push(block)
    else runs.push({media, blocks: [block]})
  }

  return (
    <div className={className}>
      {runs.map((run) =>
        run.media ? (
          <div key={run.blocks[0]._key} className="my-6 flex flex-wrap items-start gap-4">
            <PortableText value={run.blocks} components={components} />
          </div>
        ) : (
          <PortableText key={run.blocks[0]._key} value={run.blocks} components={components} />
        ),
      )}
    </div>
  )
}
