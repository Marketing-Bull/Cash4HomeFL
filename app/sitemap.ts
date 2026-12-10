import type { MetadataRoute } from 'next';
import { blogPosts, customGuides, getBlogParams } from '@/lib/page-content';
import { getAllCities, getCountiesWithPages, getSituationParams, isCityIndexed, isCountyIndexed } from '@/lib/site-data';
import { SITE_URL } from '@/lib/site-url';
import { OWNER_FACTS_READY } from '@/lib/owner';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const urls: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/we-buy-houses`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/sell-my-house-fast`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/faq`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.6 },
  ];

  // About and how-we-price stay noindex and out of the sitemap until the owner's facts are in.
  if (OWNER_FACTS_READY) {
    urls.push(
      { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.7 },
      { url: `${base}/how-we-price`, changeFrequency: 'monthly', priority: 0.7 },
    );
  }

  for (const county of getCountiesWithPages().filter(isCountyIndexed)) {
    urls.push({ url: `${base}/${county.slug}`, changeFrequency: 'weekly', priority: 0.85 });
  }

  // Cities marked indexed: false are noindex until rewritten; zip pages now redirect.
  for (const city of getAllCities().filter(isCityIndexed)) {
    urls.push({ url: `${base}/we-buy-houses/${city.slug}`, changeFrequency: 'weekly', priority: 0.82 });
  }

  for (const params of getSituationParams()) {
    urls.push({ url: `${base}/we-buy-houses-${params.slug}`, changeFrequency: 'monthly', priority: 0.65 });
  }

  for (const guide of customGuides) {
    urls.push({ url: `${base}/blog/${guide.slug}`, changeFrequency: 'monthly', priority: 0.6 });
  }

  for (const post of blogPosts) {
    urls.push({ url: `${base}/blog/${post.slug}`, changeFrequency: 'monthly', priority: 0.55 });
  }

  return urls;
}
