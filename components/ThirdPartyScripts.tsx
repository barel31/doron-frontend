import Script from 'next/script'

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS
/** Enable accessibility widget (licensed to this site). */
const ACCESSIBILITY_SCRIPT = 'https://cdn.enable.co.il/licenses/enable-L54321qjxobf0xe0-0326-80309/init.js'

export default function ThirdPartyScripts() {
  return (
    <>
      <Script src={ACCESSIBILITY_SCRIPT} strategy="lazyOnload" />
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
          </Script>
        </>
      )}
    </>
  )
}
