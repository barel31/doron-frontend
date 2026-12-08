'use client'

import Image, {type ImageLoader, type ImageProps} from 'next/image'

/** Sanity's CDN resizes and converts to WebP/AVIF itself, so we only add width/quality. */
const sanityLoader: ImageLoader = ({src, width, quality}) => {
  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', 'max')
  return url.toString()
}

type Props = Omit<ImageProps, 'loader' | 'src'> & {src: string}

export default function CmsImage({alt, ...props}: Props) {
  return <Image loader={sanityLoader} alt={alt} {...props} />
}
