import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  // Pin the project root (a stray lockfile in a parent folder confuses detection).
  turbopack: {root: import.meta.dirname},
  // Do not write Next.js agent notes (AGENTS.md) into the repo during dev/build.
  agentRules: false,
  experimental: {agentUpgrade: false},
  // Images are served straight from the Sanity CDN with a custom loader (lib/image.ts),
  // so Vercel image optimisation is not needed for CMS images.
  images: {
    remotePatterns: [{protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**'}],
    qualities: [75, 80],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {key: 'X-Content-Type-Options', value: 'nosniff'},
          {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
          {key: 'X-Frame-Options', value: 'SAMEORIGIN'},
          {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()'},
        ],
      },
    ]
  },
  async redirects() {
    return [
      // The old site had both /contact and /contact-me; keep one canonical page.
      {source: '/contact', destination: '/contact-me', permanent: true},
    ]
  },
}

export default nextConfig
