/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Dec 2026: Google indexed duplicate copies of the site on the Vercel production
      // aliases. 301 every path there to the same path on the real domain so the
      // copies drop out of the index and any signals consolidate on cash4homefl.com.
      // Matches only the production aliases, so preview deployment URLs keep working.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'cash4homefl(-marketing-bull)?\\.vercel\\.app' }],
        destination: 'https://cash4homefl.com/:path*',
        statusCode: 301,
      },
      // P3 from 2026-06-05 20:00 + 21:00 dream scans: stale external link
      // points at /we-buy-houses-damaged-house (with -house suffix); the
      // real route is /we-buy-houses-damaged. 301 the suffix variant.
      { source: '/we-buy-houses-damaged-house', destination: '/we-buy-houses-damaged', permanent: true },
      // Seller stories page removed (Oct 2026): the reviews on it were placeholders, not real sellers.
      { source: '/reviews', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
