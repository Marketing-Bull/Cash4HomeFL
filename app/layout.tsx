import { socialImage } from '@/lib/social-metadata';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { SiteFrame } from '@/components/SiteFrame';
import { DeferredAnalytics } from '@/components/DeferredAnalytics';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { MetaPixel } from '@/components/MetaPixel';
import Script from 'next/script';
import { ExitIntentModal } from '@/components/ExitIntentModal';
import { SITE_URL } from '@/lib/site-url';
import { BUSINESS_DESCRIPTION, ORG_REF, buildOrganizationSchema } from '@/lib/schema';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Cash4HomeFL — Cash Home Buyers in Palm Beach, Broward & Martin',
    template: '%s | Cash4HomeFL',
  },
  description: 'Cash home buyers for Palm Beach, Broward and Martin counties, Florida. We buy houses as-is — no repairs, no fees, no commissions.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Cash4HomeFL',
    images: [socialImage],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@cash4homefl',
    images: [socialImage],
  },
  // No site-wide canonical or og:url: those are per page (see buildPageMetadata in lib/seo.ts).
  // A root-level value is inherited by any page that omits its own and points it at the homepage.
};

// Sitewide business JSON-LD. A service-area Organization: no street address, geo pin or hours,
// because the business has no physical office and publishes none (see lib/schema.ts).
const orgSchema = buildOrganizationSchema();

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  "name": "Cash4HomeFL",
  "url": SITE_URL,
  "description": BUSINESS_DESCRIPTION,
  "publisher": ORG_REF,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <SiteFrame>{children}</SiteFrame>
        <ExitIntentModal />
        <DeferredAnalytics />
        {/* GA4: renders nothing until NEXT_PUBLIC_GA_ID is set, and never for visitors who opted out. */}
        <GoogleAnalytics />
        {/* Meta Pixel: same rules as GA4 (env var set, visitor not opted out). */}
        <MetaPixel />
        {/* lazyOnload: injected after the window load event, once the page is idle, so it can't delay rendering. */}
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="Qt+JioXXHu881T8kXxXvJA"
          strategy="lazyOnload"
        />
        <SpeedInsights />
      </body>
    </html>
  );
}
