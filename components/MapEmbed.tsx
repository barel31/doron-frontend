import {clean, cn} from '@/lib/utils'

/** Google Maps place embed. Falls back to the key-less embed when no API key is set. */
export default function MapEmbed({address, className}: {address: string; className?: string}) {
  const query = encodeURIComponent(clean(address))
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY
  const src = key
    ? `https://www.google.com/maps/embed/v1/place?q=${query}&key=${key}&language=iw`
    : `https://maps.google.com/maps?q=${query}&hl=iw&z=16&output=embed`

  return (
    <iframe
      src={src}
      title={`מפה: ${clean(address)}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={cn('block w-full border-0', className)}
    />
  )
}
