import Link from 'next/link';
import type { Metadata } from 'next';
import { buildBlogIndexProps, customGuides } from '@/lib/page-content';
import { buildPageMetadata } from '@/lib/seo';

const page = buildBlogIndexProps();

export const metadata: Metadata = buildPageMetadata({
  path: '/blog',
  title: page.title,
  description: page.lead,
});

export default function BlogIndexPage() {
  return (
    <main className="page-shell">
      <section className="section section--article">
        <div className="container article">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="lead">{page.lead}</p>

          <div className="link-grid article-links">
            {customGuides.map((guide) => (
              <Link className="card card--link" href={`/blog/${guide.slug}`} key={guide.slug}>
                <span>
                  <strong>{guide.title}</strong>
                  <br />
                  <span className="muted">{guide.description}</span>
                </span>
                <span className="card__arrow">→</span>
              </Link>
            ))}
            {page.posts.map((post) => (
              <Link className="card card--link" href={`/blog/${post.slug}`} key={post.slug}>
                <span>
                  <strong>{post.title}</strong>
                  <br />
                  <span className="muted">{post.description}</span>
                </span>
                <span className="card__arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
