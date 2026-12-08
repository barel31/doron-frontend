import Link from 'next/link'
import StatusPage from '@/components/StatusPage'
import {ScaleIcon} from '@/components/icons'

export default function NotFound() {
  return (
    <StatusPage icon={<ScaleIcon />} title="העמוד לא נמצא :(">
      <Link href="/" className="btn-gold mt-8">
        חזור לדף הבית
      </Link>
    </StatusPage>
  )
}
