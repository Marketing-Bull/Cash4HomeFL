import { readFileSync } from 'node:fs';

const siteData = JSON.parse(readFileSync(new URL('./data/site-data.json', import.meta.url), 'utf8'));
const cities = siteData.counties.flatMap((county) => county.cities);

// Dec 2026: the zip pages were the same template with only the zip swapped in and got
// no search impressions. Each one now 301s to its city page, which lists the zips it covers.
function zipRedirects() {
  return siteData.zipPages.map((zip) => {
    const name = zip.primaryCity.toLowerCase();
    const city =
      cities.find((entry) => entry.name.toLowerCase() === name) ??
      cities.find((entry) => name.startsWith(entry.name.toLowerCase()));
    const county = zip.county === 'Palm Beach County' ? '/palm-beach-county' : '/broward-county';
    return {
      source: `/sell-my-house-fast/${zip.zip}`,
      destination: city ? `/we-buy-houses/${city.slug}` : county,
      permanent: true,
    };
  });
}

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
      // Advertorial removed (Dec 2026): its seller story was not a real deal.
      { source: '/advertorial', destination: '/', permanent: true },
      ...zipRedirects(),
    ];
  },
};

export default nextConfig;
