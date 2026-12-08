'use client'

import {useCallback, useEffect, useRef, useState} from 'react'
import CmsImage from './CmsImage'
import {ChevronLeftIcon, ChevronRightIcon, CloseIcon} from './icons'
import {cn} from '@/lib/utils'

export type GalleryImage = {key: string; src: string; alt: string; width: number; height: number}

/** Scroll-snap carousel with a full-screen viewer. */
export default function Gallery({images}: {images: GalleryImage[]}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(0)
  const [viewer, setViewer] = useState<number | null>(null)

  // Track which slide is in view.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.index))
      },
      {root: track, threshold: 0.6},
    )
    track.querySelectorAll('[data-index]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback((index: number) => {
    const track = trackRef.current
    const slide = track?.querySelector<HTMLElement>(`[data-index="${index}"]`)
    if (track && slide) track.scrollTo({left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth'})
  }, [])

  const step = (delta: number) => goTo((current + delta + images.length) % images.length)

  const openViewer = (index: number) => {
    setViewer(index)
    dialogRef.current?.showModal()
  }
  const closeViewer = () => dialogRef.current?.close()
  const viewerStep = (delta: number) => setViewer((v) => (v === null ? v : (v + delta + images.length) % images.length))

  if (!images.length) return null
  const many = images.length > 1
  /** Two images fit side by side on desktop, so the controls are only needed on small screens. */
  const fits = images.length <= 2

  return (
    <section aria-roledescription={many ? 'carousel' : undefined} aria-label="גלריית תמונות">
      <div className="relative">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <button
              key={img.key}
              type="button"
              data-index={i}
              onClick={() => openViewer(i)}
              className={cn(
                'relative shrink-0 cursor-zoom-in snap-center overflow-hidden rounded-2xl border border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-900',
                many
                  ? cn('aspect-[4/3] w-[85%] sm:w-[60%]', fits ? 'lg:w-[calc(50%-0.5rem)]' : 'lg:w-[48%]')
                  : 'mx-auto w-full',
              )}
              // A single image keeps its own shape, capped at 75% of the screen height.
              style={many ? undefined : {aspectRatio: `${img.width} / ${img.height}`, maxWidth: `calc(75svh * ${img.width / img.height})`}}
              aria-label={`תמונה ${i + 1} מתוך ${images.length} - הגדלה`}
            >
              <CmsImage
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 60vw, 560px"
                className={cn('transition-transform duration-700 hover:scale-[1.02]', many ? 'object-contain p-2' : 'object-cover')}
              />
            </button>
          ))}
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="התמונה הקודמת"
              className={`absolute top-1/2 right-3 flex size-11 ${fits ? 'lg:hidden' : ''} -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-ink-900 shadow-lg backdrop-blur transition hover:bg-white`}
            >
              <ChevronRightIcon />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="התמונה הבאה"
              className={`absolute top-1/2 left-3 flex size-11 ${fits ? 'lg:hidden' : ''} -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-ink-900 shadow-lg backdrop-blur transition hover:bg-white`}
            >
              <ChevronLeftIcon />
            </button>
          </>
        )}
      </div>

      {many && (
        <div className={cn('mt-4 flex justify-center gap-2', fits && 'lg:hidden')}>
          {images.map((img, i) => (
            <button
              key={img.key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`מעבר לתמונה ${i + 1}`}
              aria-current={i === current}
              className={cn(
                'h-2 cursor-pointer rounded-full transition-all',
                i === current ? 'w-6 bg-gold-500' : 'w-2 bg-ink-200 hover:bg-ink-300 dark:bg-ink-700',
              )}
            />
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setViewer(null)}
        onClick={(e) => e.target === e.currentTarget && closeViewer()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') viewerStep(1)
          if (e.key === 'ArrowRight') viewerStep(-1)
        }}
        className="m-auto h-[90dvh] max-h-none w-[95vw] max-w-6xl bg-transparent p-0 backdrop:bg-ink-950/90"
        aria-label="תצוגת תמונה מוגדלת"
      >
        {viewer !== null && (
          <div className="relative h-full w-full">
            <CmsImage src={images[viewer].src} alt={images[viewer].alt} fill sizes="95vw" quality={80} className="object-contain" />
            <button
              type="button"
              onClick={closeViewer}
              aria-label="סגירה"
              autoFocus
              className="absolute top-2 right-2 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-ink-900 shadow-lg"
            >
              <CloseIcon />
            </button>
            {many && (
              <>
                <button
                  type="button"
                  onClick={() => viewerStep(-1)}
                  aria-label="התמונה הקודמת"
                  className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-ink-900 shadow-lg"
                >
                  <ChevronRightIcon />
                </button>
                <button
                  type="button"
                  onClick={() => viewerStep(1)}
                  aria-label="התמונה הבאה"
                  className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-ink-900 shadow-lg"
                >
                  <ChevronLeftIcon />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}
