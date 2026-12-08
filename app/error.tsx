'use client'

import Link from 'next/link'
import StatusPage from '@/components/StatusPage'

export default function ErrorPage({reset}: {error: Error & {digest?: string}; reset: () => void}) {
  return (
    <StatusPage title="משהו השתבש">
      <p className="mt-4 text-lg text-ink-600 dark:text-ink-300">מצטערים, אבל משהו קרה :( אפשר לנסות שוב.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-gold">
          נסו שוב
        </button>
        <Link href="/" className="btn-ghost">
          חזור לדף הבית
        </Link>
      </div>
    </StatusPage>
  )
}
