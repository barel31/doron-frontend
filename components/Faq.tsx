import type {QAndA} from '@/lib/types'
import {ChevronDownIcon} from './icons'

/** Native <details> accordion: works without JavaScript and is keyboard accessible. */
export default function Faq({items}: {items: QAndA[]}) {
  const valid = items.filter((q) => q.question && q.answer)
  if (!valid.length) return null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: valid.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {'@type': 'Answer', text: q.answer},
    })),
  }

  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="mb-6 font-serif text-3xl font-bold text-ink-900 dark:text-white">
        שאלות נפוצות
      </h2>
      <div className="card divide-y divide-ink-100 overflow-hidden dark:divide-ink-800">
        {valid.map((item) => (
          <details key={item._key} name="faq" className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-start text-lg font-medium transition-colors hover:bg-ink-50/70 sm:px-6 dark:hover:bg-ink-800/50 [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600 transition-transform duration-300 group-open:rotate-180 dark:bg-ink-800 dark:text-gold-300">
                <ChevronDownIcon />
              </span>
            </summary>
            <div className="px-5 pb-5 text-lg leading-[1.85] whitespace-pre-line text-ink-700 sm:px-6 dark:text-ink-200">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}} />
    </section>
  )
}
