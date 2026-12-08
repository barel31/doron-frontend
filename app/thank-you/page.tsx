import type {Metadata} from 'next'
import Link from 'next/link'
import StatusPage from '@/components/StatusPage'
import {CheckCircleIcon} from '@/components/icons'

export const metadata: Metadata = {title: 'תודה על פנייתך', robots: {index: false, follow: true}}

export default function ThankYouPage() {
  return (
    <StatusPage icon={<CheckCircleIcon />} title="תודה על פנייתך">
      <p className="mt-4 text-lg text-ink-600 dark:text-ink-300">ההודעה נשלחה בהצלחה. אנו נחזור אליך בהקדם.</p>
      <Link href="/" className="btn-gold mt-8">
        חזור לדף הבית
      </Link>
    </StatusPage>
  )
}
