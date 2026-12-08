import {createImageUrlBuilder} from '@sanity/image-url'
import type {SanityImage} from './types'

const builder = createImageUrlBuilder({projectId: 'cprr9tyl', dataset: 'production'})

/** Base CDN URL with the editor's crop applied. Width/quality are added by the image loader. */
export function imageUrl(image?: SanityImage | null): string | null {
  if (!image?.asset?._ref) return null
  return builder.image(image).url()
}

/** 1200×630 share image (Open Graph), cropped around the hotspot. */
export function shareImageUrl(image?: SanityImage | null): string | null {
  if (!image?.asset?._ref) return null
  return builder.image(image).width(1200).height(630).fit('crop').auto('format').url()
}

/** CSS object-position that keeps the editor's hotspot in view. */
export function hotspotPosition(image?: SanityImage | null): string | undefined {
  const h = image?.hotspot
  return h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : undefined
}

/** Original pixel size, read from the asset id ("image-<id>-1200x800-jpg"). */
export function imageDimensions(image?: SanityImage | null): {width: number; height: number} {
  const match = image?.asset?._ref?.match(/-(\d+)x(\d+)-/)
  return match ? {width: Number(match[1]), height: Number(match[2])} : {width: 1200, height: 800}
}
