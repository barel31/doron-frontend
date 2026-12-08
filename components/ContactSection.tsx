import ContactForm from './ContactForm'
import ContactDetails from './ContactDetails'
import MapEmbed from './MapEmbed'
import type {ContactInfo} from '@/lib/types'
import {clean} from '@/lib/utils'

/** Form, contact details and map, used on the contact page. */
export default function ContactSection({contact}: {contact: ContactInfo}) {
  const phone = clean(contact.mobile || contact.phone)
  return (
    <section aria-label="יצירת קשר" className="relative z-10 container-page -mt-10 grid gap-6 sm:-mt-14 lg:grid-cols-3">
      <div className="card p-6 sm:p-8">
        <h2 className="mb-6 font-serif text-2xl font-bold text-ink-900 dark:text-white">יצירת קשר</h2>
        <ContactForm withMessage phone={phone} />
      </div>
      <div className="card p-6 sm:p-8">
        <h2 className="mb-4 font-serif text-2xl font-bold text-ink-900 dark:text-white">פרטי יצירת קשר</h2>
        <ContactDetails contact={contact} />
      </div>
      <div className="card flex flex-col overflow-hidden">
        <h2 className="p-6 pb-4 font-serif text-2xl font-bold text-ink-900 sm:p-8 sm:pb-4 dark:text-white">מיקום על המפה</h2>
        <MapEmbed address={clean(contact.address)} className="min-h-80 w-full flex-1" />
      </div>
    </section>
  )
}
