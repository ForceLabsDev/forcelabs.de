/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        // Belt-and-braces: keeps crawlers out even for non-HTML responses
        // where a <meta> tag cannot be injected (e.g. PDFs, images).
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/impressum',
        destination: '/kontakt',
        permanent: true,
      },
    ]
  },
}
