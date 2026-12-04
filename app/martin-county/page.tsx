import type { Metadata } from 'next';
import { PageTemplate } from '@/components/PageTemplate';
import { buildCountyPageProps } from '@/lib/page-content';
import { getCountyBySlug, isCountyIndexed } from '@/lib/site-data';
import { buildPageMetadata } from '@/lib/seo';

const page = buildCountyPageProps('martin-county')!;
const county = getCountyBySlug('martin-county')!;

const baseMetadata = buildPageMetadata({
  path: '/martin-county',
  title: page.metaTitle ?? page.title,
  description: page.metaDescription ?? page.lead,
});

// Live for visitors; kept out of Google until the page has the owner's first-hand notes.
export const metadata: Metadata = isCountyIndexed(county)
  ? baseMetadata
  : { ...baseMetadata, robots: { index: false, follow: true } };

export default function MartinCountyPage() {
  return <PageTemplate {...page} imagePath="/martin-county" />;
}
