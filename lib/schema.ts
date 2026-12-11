import { SITE_URL } from '@/lib/site-url';
import { siteData } from '@/lib/site-data';

/** Stable @id so other JSON-LD nodes (WebSite publisher, Service provider, Article author/publisher) can reference the business. */
export const ORG_ID = `${SITE_URL}/#organization`;

/** Square 512x512 logo; Google requires at least 112x112 and rejects a 16px favicon. */
export const LOGO_URL = `${SITE_URL}/images/logo/logo-512.png`;

export const BUSINESS_NAME = 'Cash4HomeFL';
export const BUSINESS_PHONE = '+15612209399';
export const BUSINESS_EMAIL = 'hello@cash4homefl.com';

/** Verified Google Business Profile (Google Maps listing), live Dec 11, 2026. */
export const GOOGLE_PROFILE_URL = 'https://g.page/r/CdikJxwjJNVhEBM';
/** Google's "write a review" link for the profile, from Alex, Dec 11, 2026. */
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CdikJxwjJNVhEBM/review';
export const BUSINESS_DESCRIPTION =
  'Private cash home buyer for Palm Beach, Broward and Martin counties and Port St. Lucie, Florida. We buy houses as-is — no repairs, no fees, no commissions.';

/** What the business does, used as `serviceType` on every Service node. */
const SERVICE_TYPE = 'Cash home buying';

/**
 * Plain Organization reference for `publisher` / `author` / `provider` fields.
 * Organization (not a LocalBusiness or RealEstateAgent subtype) because the business is a
 * service-area business with no public street address, and a private buyer rather than a broker.
 */
export const ORG_REF = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: BUSINESS_NAME,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 },
} as const;

/** Date the pages and blog posts were first published (they carry no per-page dates yet). */
export const PUBLISHED_DATE = '2026-06-09';

type Place = Record<string, unknown>;

const FLORIDA = { '@type': 'State', name: 'Florida' } as const;

export function countyPlace(countyName: string): Place {
  return { '@type': 'AdministrativeArea', name: `${countyName}, Florida`, containedInPlace: FLORIDA };
}

export function cityPlace(cityName: string, countyName: string): Place {
  return { '@type': 'City', name: `${cityName}, Florida`, containedInPlace: countyPlace(countyName) };
}

export function zipPlace(zip: string, cityName: string, countyName: string): Place {
  return {
    '@type': 'Place',
    name: `${cityName}, FL ${zip}`,
    address: {
      '@type': 'PostalAddress',
      postalCode: zip,
      addressLocality: cityName,
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    containedInPlace: countyPlace(countyName),
  };
}

/**
 * The whole service area: every county with a page, each listing its cities with pages and any towns
 * its county page covers. A county with only city pages (St. Lucie: Port St. Lucie) is listed as
 * those cities, so the schema does not claim the whole county.
 */
export function allServiceAreas(): Place[] {
  return siteData.counties.flatMap((county): Place[] =>
    county.hasPage === false
      ? county.cities.map((city) => cityPlace(city.name, county.name))
      : [
          {
            ...countyPlace(county.name),
            containsPlace: [...county.cities.map((city) => city.name), ...(county.towns ?? [])].map((name) => ({
              '@type': 'City',
              name: `${name}, Florida`,
            })),
          },
        ],
  );
}

/** Sitewide business node. No address, geo pin or opening hours: none are published, and there is no physical office. */
export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    ...ORG_REF,
    description: BUSINESS_DESCRIPTION,
    image: `${SITE_URL}/images/social-card.jpg`,
    telephone: BUSINESS_PHONE,
    email: BUSINESS_EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS_PHONE,
      email: BUSINESS_EMAIL,
      contactType: 'sales',
      areaServed: 'US-FL',
      availableLanguage: 'English',
    },
    areaServed: allServiceAreas(),
    sameAs: [GOOGLE_PROFILE_URL],
  };
}

export type ServiceSchemaInput = {
  /** Site-relative path of the page the service is described on. */
  path: string;
  name: string;
  description: string;
  areaServed: Place | Place[];
};

export function buildServiceSchema({ path, name, description, areaServed }: ServiceSchemaInput) {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: SERVICE_TYPE,
    description,
    url,
    provider: ORG_REF,
    areaServed,
  };
}

type ArticleSchemaInput = {
  type?: 'Article' | 'BlogPosting';
  path: string;
  headline: string;
  description: string;
};

export function buildArticleSchema({ type = 'Article', path, headline, description }: ArticleSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    headline,
    description,
    image: `${SITE_URL}/images/social-card.jpg`,
    datePublished: PUBLISHED_DATE,
    author: ORG_REF,
    publisher: ORG_REF,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${path}` },
  };
}
