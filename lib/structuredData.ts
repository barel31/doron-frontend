import {SHARE_BANNER, SITE_DESCRIPTION, SITE_NAME, SITE_URL} from './site'
import type {ContactInfo} from './types'
import {clean} from './utils'

/** Tells search engines this site is the law office: name, phones and address from the CMS. */
export function legalServiceJsonLd(contact: ContactInfo): string {
  const phones = [contact.mobile, contact.phone].map((p) => clean(p)).filter(Boolean)

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${SITE_URL}/#office`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}${SHARE_BANNER}`,
    logo: `${SITE_URL}/icons/icon-512.png`,
    telephone: phones[0],
    email: clean(contact.email) || undefined,
    address: {'@type': 'PostalAddress', streetAddress: clean(contact.address) || undefined, addressLocality: 'בני ברק', addressCountry: 'IL'},
  }).replace(/</g, '\u003c')
}
