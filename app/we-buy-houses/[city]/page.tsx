import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageTemplate } from '@/components/PageTemplate';
import { buildCityPageProps } from '@/lib/page-content';
import { getCityBySlug, getCityParams, isCityIndexed } from '@/lib/site-data';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return getCityParams();
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const page = buildCityPageProps(city);
  if (!page) {
    return { title: 'City not found' };
  }

  const metadata = buildPageMetadata({
    path: `/we-buy-houses/${city}`,
    title: page.title,
    description: page.metaDescription ?? page.lead,
  });
  const record = getCityBySlug(city);
  // Thin city pages stay live for visitors but out of Google until they're rewritten.
  if (record && !isCityIndexed(record)) {
    return { ...metadata, robots: { index: false, follow: true } };
  }
  return metadata;
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const page = buildCityPageProps(city);
  if (!page) notFound();
  return <PageTemplate {...page} imagePath={`/we-buy-houses/${city}`} />;
}
