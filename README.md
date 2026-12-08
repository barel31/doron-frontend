# Doron Hadad Law Office: website

The public website of Adv. Doron Hadad (Hebrew, right to left). All page content comes from
**Sanity CMS** (see [doron-cms](https://github.com/barel31/doron-cms)), so the office can edit
pages without touching code.

Live site: <https://doron-hadad.vercel.app>

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions, ISR)
- **React 19**, **TypeScript**, **Tailwind CSS 4**
- **Sanity** content via `@sanity/client`, images straight from the Sanity CDN
- `next-themes` for light and dark mode, `zod` for form validation, `nodemailer` for email
- Vercel Analytics and Speed Insights, optional Google Analytics
- Enable accessibility widget (cdn.enable.co.il)

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Hero with call buttons, quick contact form, home content, testimonials |
| `/[slug]` | Any CMS page (about, services, articles, recommendations, expertise, privacy, family-law, estates, ...) |
| `/contact-me` | Contact form, contact details and map (`/contact` redirects here) |
| `/thank-you` | Shown after a message is sent |
| `/admin` | When each page was last edited (not indexed) |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated from CMS data |

Each CMS page can have rich text, an FAQ (`qna`, rendered as an accordion with FAQ structured
data), an image gallery with a lightbox, and cards (article links or testimonial quotes).
Pages refresh from the CMS every 60 seconds.

## Contact form

The form posts to a server action (`app/actions.ts`). It validates the fields, drops bot
submissions (hidden honeypot field), then sends the lead in parallel:

- by **email** through Gmail (`lib/notify.ts`)
- by **WhatsApp** through Green API (`lib/notify.ts`)

If one channel fails the other still goes out; the visitor is sent to `/thank-you` when at
least one succeeds.

## Environment variables

Create `.env.local` (never commit it):

| Name | Needed | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_PRODUCTION_URL` | recommended | Public site URL for canonical links, sitemap and Open Graph (defaults to `https://doron-hadad.vercel.app`) |
| `NEXT_PUBLIC_BASE_URL` | no | Second-choice site URL |
| `GMAIL_EMAIL_ADDRESS` | yes | Gmail account that sends and receives leads |
| `GMAIL_APP_PASSWORD` | yes | Gmail app password for that account |
| `EMAIL_SUBJECT` | no | Lead email subject (has a Hebrew default) |
| `GREEN_API_BASE_URL` | yes | Green API base URL for WhatsApp |
| `GREEN_API_INSTANCE_ID` | yes | Green API instance |
| `GREEN_API_API_TOKEN` | yes | Green API token |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | no | Maps Embed API key; without it a keyless embed is used |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS` | no | GA4 measurement ID; GA loads only when set |

The Sanity project (`cprr9tyl`, dataset `production`) is public and read-only, so it needs no key.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build && npm start
```

## Project layout

```
app/          routes, layout, server action, sitemap/robots/manifest
components/   UI (Header, Footer, Hero, PageBody, Faq, Gallery, Cards, ContactForm, ...)
lib/          Sanity queries and types, image URLs, metadata, site constants, email/WhatsApp
public/       logo, favicon and static files
```

## Deployment

Vercel builds every push. Pushes to `main` go to production; other branches get a preview URL.
