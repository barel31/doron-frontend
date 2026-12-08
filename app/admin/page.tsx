import type {Metadata} from 'next'
import Link from 'next/link'
import StatusPage from '@/components/StatusPage'
import {getNavRoutes} from '@/lib/sanity'
import {routeHref} from '@/lib/site'
import {formatDateTime} from '@/lib/utils'

export const revalidate = 60
export const metadata: Metadata = {title: 'עודכן לאחרונה', robots: {index: false, follow: false}}

/** Quick check of when each page was last edited in the CMS. */
export default async function AdminPage() {
  const routes = [...(await getNavRoutes())].sort((a, b) => b._updatedAt.localeCompare(a._updatedAt))
  return (
    <StatusPage title="עודכן לאחרונה">
      <ul className="mt-8 divide-y divide-ink-100 text-start dark:divide-ink-800">
        {routes.map((r) => (
          <li key={r._id} className="flex items-center justify-between gap-4 py-3">
            <Link href={routeHref(r.slug.current)} className="font-medium hover:text-gold-600 dark:hover:text-gold-300">
              {r.name}
            </Link>
            <time dateTime={r._updatedAt} dir="ltr" className="shrink-0 text-sm whitespace-nowrap text-ink-500 tabular-nums dark:text-ink-400">
              {formatDateTime(r._updatedAt)}
            </time>
          </li>
        ))}
      </ul>
    </StatusPage>
  )
}
