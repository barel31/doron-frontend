import type {MetadataRoute} from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'עו"ד דורון חדד - עורך דין וטוען רבני',
    short_name: 'עו"ד דורון חדד',
    description:
      'עורך דין וטוען רבני דורון חדד מתמחה בשירותי משפט בבני ברק ובאזור המרכז. השירותים כוללים ייעוץ משפטי בענייני משפחה, גירושין, דיני עבודה, ונדל"ן. פנו עוד היום לייעוץ מקצועי ומותאם אישית.',
    lang: 'he',
    dir: 'rtl',
    id: '/',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f6f1',
    theme_color: '#111a2e',
    icons: [
      {src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
      {src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any'},
      {src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
    ],
  }
}
