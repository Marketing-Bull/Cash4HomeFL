import type { MetadataRoute } from 'next';
import { blogPosts, customGuides, getBlogParams } from '@/lib/page-content';
import { getAllCities, getAllCounties, getSituationParams, isCityIndexed, isCountyIndexed } from '@/lib/site-data';
import { SITE_URL } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const urls: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/we-buy-houses`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/sell-my-house-fast`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/faq`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.6 },
  ];

  for (const county of getAllCounties().filter(isCountyIndexed)) {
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
