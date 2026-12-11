import Image from 'next/image';
import { InfoDisclaimer } from '@/components/InfoDisclaimer';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { PageTemplateProps, FaqItem, LinkItem, ChecklistItem, KeyFact, DateItem, StatItem } from '@/lib/page-types';
import { LeadForm } from '@/components/LeadForm';
import { ScrollToFormLink } from '@/components/ScrollToFormLink';
import { BenefitChecklist } from '@/components/BenefitChecklist';
import { SellerBenefits } from '@/components/SellerBenefits';
import { BUSINESS_EMAIL, BUSINESS_PHONE, buildArticleSchema, buildServiceSchema, type ServiceSchemaInput } from '@/lib/schema';
import { SITE_URL } from '@/lib/site-url';
import { owner } from '@/lib/owner';
import { getPageImages, photos, type PagePhoto } from '@/lib/page-images';
import { GoogleReviewLink } from '@/components/GoogleReviewLink';

/* Lets a long email wrap cleanly before the @ and dots instead of running off its card. */
function breakableEmail(email: string): ReactNode[] {
  return email.split(/(?=[@.])/).map((part, i) => (
    <span key={i}>{i > 0 ? <wbr /> : null}{part}</span>
  ));
}

/* Keeps "220-9399" together so a phone number wraps only at the space after the area code. */
function noBreakPhoneHyphen(value: string): string {
  return /^\(\d{3}\) \d{3}-\d{4}$/.test(value) ? value.replace('-', '\u2011') : value;
}

/* Compact tap-to-call, text and email links for the Contact page hero. */
function HeroContactLinks() {
  return (
    <div className="hero-contact">
      <div className="hero-contact__links">
        <a className="hero-contact__link" href={`tel:${BUSINESS_PHONE}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
          </svg>
          Call (561) 220&#8209;9399
        </a>
        <a className="hero-contact__link" href={`sms:${BUSINESS_PHONE}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2zM7 9h10v2H7V9zm6 5H7v-2h6v2zm4-6H7V6h10v2z" />
          </svg>
          Text us
        </a>
        <a className="hero-contact__link" href={`mailto:${BUSINESS_EMAIL}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
          {BUSINESS_EMAIL}
        </a>
      </div>
      <p className="hero-contact__area">Serving Palm Beach, Broward &amp; Martin counties and Port St. Lucie</p>
      <p className="hero-contact__review">
        <span>Sold your house to us?</span>
        <GoogleReviewLink variant="hero" />
      </p>
    </div>
  );
}

/* ── Schema Markup ── */
function BreadcrumbSchema({ items }: { items: LinkItem[] }) {
  if (!items?.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.label,
            item: `${SITE_URL}${item.href}`,
          })),
        }),
      }}
    />
  );
}

function ArticleSchema({ path, headline, description }: { path?: string; headline: string; description: string }) {
  if (!path) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleSchema({ path, headline, description })) }}
    />
  );
}

function FaqSchema({ faqs }: { faqs: FaqItem[] }) {
  if (!faqs?.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }),
      }}
    />
  );
}

function ServiceSchema({ service }: { service?: ServiceSchemaInput }) {
  if (!service) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceSchema(service)) }}
    />
  );
}

/* ── Trust Bar ── */
const trustItems = [
  'No repairs needed',
  'No agent commission',
  'Close in about 7 to 30 days',
  'Local South Florida buyer',
];

function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="container trust-bar__inner">
        {trustItems.map((item, i) => (
          <span key={item} style={{ display: 'contents' }}>
            <div className="trust-bar__item">
              <span className="check-icon">✓</span>
              {item}
            </div>
            {i < trustItems.length - 1 && (
              <div className="trust-bar__divider" aria-hidden="true" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Social Proof Split Section ── */
function SocialProofSection({ photo }: { photo: PagePhoto }) {
  return (
    <section className="section section--mint">
      <div className="container">
        <div className="split-section">
          <div className="split-image">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={600}
              sizes="(max-width: 900px) 100vw, 600px"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="split-content">
            <p className="eyebrow">Why sellers choose us</p>
            <h2 className="section-title">A straightforward process, no surprises</h2>
            <p className="lead">
              We are a local South Florida cash buyer — not a national chain or iBuyer algorithm.
              When you call, you speak with someone who knows Palm Beach, Broward and Martin counties.
            </p>
            <ul className="bullet-list" style={{ gridTemplateColumns: '1fr' }}>
              <li>No fees or commissions charged to you</li>
              <li>Sell in any condition — no repairs, cleaning, or staging</li>
              <li>Choose your closing date — we work on your timeline</li>
              <li>No open houses or strangers walking through your home</li>
              <li>Transparent offer with no hidden deductions at closing</li>
            </ul>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <ScrollToFormLink className="button">Get My Cash Offer</ScrollToFormLink>
              <a className="button button--ghost" href="tel:+15612209399">(561) 220-9399</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Section Wrapper ── */
function Section({
  eyebrow,
  title,
  children,
  alt,
  tone,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  alt?: boolean;
  tone?: 'mint' | 'sand' | 'sky';
}) {
  const toneClass = tone ? ` section--${tone}` : alt ? ' section--alt' : '';
  return (
    <section className={`section${toneClass}`}>
      <div className="container">
        <div className="section-header">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="section-title">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

/* ── Step illustration paths ── */
const stepIllustrations = [
  '/images/process/step-submit-v2.png',
  '/images/process/step-offer-v2.png',
  '/images/process/step-close-v2.png',
];

/* ── Local pages: what to check, the numbers, the dates ── */
function LocalChecklist({ placeName, items }: { placeName?: string; items: ChecklistItem[] }) {
  return (
    <section className="section local-check" aria-labelledby="local-check-title">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Before you sell{placeName ? ` in ${placeName}` : ''}</p>
          <h2 className="section-title" id="local-check-title">
            {items.length} things to check, and where to check them
          </h2>
          <p className="local-check__intro">
            These are the records a title company pulls before any sale closes. Each one links to the official office.
          </p>
        </div>
        <ol className="local-check__grid">
          {items.map((item, index) => (
            <li className="local-check__item" key={item.title}>
              <span className="local-check__num" aria-hidden="true">{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a href={item.href} rel="noopener" target="_blank">
                {item.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LocalNumbers({
  placeName,
  facts,
  stats,
  note,
}: {
  placeName?: string;
  facts?: KeyFact[];
  stats?: StatItem[];
  note?: string;
}) {
  const rows = facts?.length
    ? facts
    : (stats ?? []).map((stat) => ({ value: stat.value, label: stat.label, source: '' }));
  if (!rows.length) return null;
  return (
    <section className="section section--alt local-numbers" aria-labelledby="local-numbers-title">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">By the numbers</p>
          <h2 className="section-title" id="local-numbers-title">
            Selling{placeName ? ` in ${placeName}` : ''} right now
          </h2>
        </div>
        <dl className="local-numbers__grid">
          {rows.map((row) => (
            <div className="local-numbers__item" key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                <strong>{noBreakPhoneHyphen(row.value)}</strong>
                {row.source ? <span className="local-numbers__source">{row.source}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
        {note ? <p className="local-numbers__note">{note}</p> : null}
      </div>
    </section>
  );
}

function LocalDates({ title, dates }: { title?: string; dates: DateItem[] }) {
  return (
    <article className="local-section local-dates">
      <h2 className="section-title">{title ?? 'Key dates'}</h2>
      <ol className="local-dates__list">
        {dates.map((date) => (
          <li key={date.when}>
            <span className="local-dates__when">{date.when}</span>
            <span className="local-dates__what">{date.what}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

/* ── Main PageTemplate ── */
export function PageTemplate({
  eyebrow,
  title,
  lead,
  trust,
  stats,
  heroContact,
  steps,
  bullets,
  comparison,
  areas,
  nearbyLinks,
  directory,
  faq,
  localSections,
  sources,
  ctaLabel,
  finalCtaTitle,
  finalCtaLead,
  contactHref,
  formDefaults,
  breadcrumbs,
  articlePath,
  service,
  metaDescription,
  imagePath,
  disclaimerTopic,
  compact,
  placeName,
  checklist,
  keyFacts,
  keyFactsNote,
  dates,
  datesTitle,
}: PageTemplateProps) {
  const pagePath = imagePath ?? breadcrumbs?.at(-1)?.href ?? service?.path ?? articlePath ?? '/';
  const images = getPageImages(pagePath);
  const ctaPhoto = [photos.palmStreet, photos.tileRoofStreet, photos.pinkTreeHouse].find(
    (p) => p !== images.hero && p !== images.band,
  ) ?? photos.palmStreet;
  return (
    <main className="page-shell">
      <BreadcrumbSchema items={breadcrumbs ?? []} />
      <FaqSchema faqs={faq ?? []} />
      <ServiceSchema service={service} />
      <ArticleSchema path={articlePath} headline={title} description={metaDescription ?? lead} />

      {/* ── Hero with full-bleed background image ── */}
      <section className="section--hero">
        <div className="hero-bg" aria-hidden="true">
          <Image
            src={images.hero.src}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={70}
          />
        </div>
        <div className="container hero-grid">
          <div className={heroContact ? 'hero-copy hero-copy--contact' : 'hero-copy'}>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {!compact && trust?.length ? (
              <div className="trust-row" aria-label="Trust signals">
                {trust.map((item) => (
                  <span className="pill" key={item}>{item}</span>
                ))}
              </div>
            ) : null}
            {heroContact ? <HeroContactLinks /> : null}
            {!compact && stats?.length ? (
              <div className="stat-grid" aria-label="Page highlights">
                {stats.map((stat) => (
                  <div className="card card--stat" key={stat.label}>
                    <span className="card__label">{stat.label}</span>
                    {stat.value.includes('@') ? (
                      <strong className="stat-value--email">{breakableEmail(stat.value)}</strong>
                    ) : (
                      <strong>{noBreakPhoneHyphen(stat.value)}</strong>
                    )}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div id="lead-form"><LeadForm defaults={formDefaults} /></div>
        </div>
      </section>

      {compact ? (
        <>
          {/* ── Local pages: what to check first, then the numbers ── */}
          {checklist?.length ? <LocalChecklist placeName={placeName} items={checklist} /> : null}
          <LocalNumbers placeName={placeName} facts={keyFacts} stats={stats} note={keyFactsNote} />
        </>
      ) : (
        /* ── Trust Bar ── */
        <TrustBar />
      )}

      {/* ── Seller benefits: the main reasons to sell for cash, high on every page ── */}
      <SellerBenefits />

      {/* ── Location-specific sections (city rewrites) ── */}
      {localSections?.length ? (
        <section className="section">
          <div className="container local-sections">
            {localSections.map((section, index) => (
              <div className="local-section-wrap" key={section.heading}>
                <article className="local-section">
                  <h2 className="section-title">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.linkLine ? (
                    <p>
                      {section.linkLine.before} <a href={section.linkLine.href}>{section.linkLine.label}</a>
                      {section.linkLine.after ?? '.'}
                    </p>
                  ) : null}
                </article>
                {index === 0 && localSections.length > 1 ? (
                  <figure className="photo-strip">
                    <Image
                      src={images.band.src}
                      alt={images.band.alt}
                      width={1600}
                      height={1067}
                      sizes="(max-width: 1120px) 100vw, 1120px"
                    />
                  </figure>
                ) : null}
              </div>
            ))}
            {dates?.length ? <LocalDates title={datesTitle} dates={dates} /> : null}
            {sources?.length ? (
              <aside className="local-sources" aria-label="Sources">
                <p className="eyebrow">Sources</p>
                <ul>
                  {sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} rel="noopener" target="_blank">{source.label}</a>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ── How It Works with illustrations ── */}
      {steps?.length ? (
        <Section eyebrow="Simple process" title="How it works — 3 easy steps" tone="sky">
          <div className="step-grid">
            {steps.map((step, index) => (
              <article className="card card--step" key={step.title}>
                <div className="step-illustration">
                  <Image
                    src={stepIllustrations[index] ?? stepIllustrations[0]}
                    alt={step.title}
                    width={70}
                    height={70}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <span className="step-index">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Social Proof Split Section (generic; left off rewritten local pages) ── */}
      {compact ? null : <SocialProofSection photo={images.feature} />}


      {/* ── What You Get (Bullets) ── */}
      {!compact && bullets?.length ? (
        <Section eyebrow="Your benefits" title="What you get with a cash sale">
          <div className="card card--panel">
            <ul className="bullet-list">
              {bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      {/* ── Comparison ── */}
      {!compact && comparison?.length ? (
        <Section eyebrow="Side by side" title="Cash sale vs. traditional listing" alt>
          <div className="comparison-grid">
            <div className="comparison-grid__head">
              <div>Category</div>
              <div>Traditional listing</div>
              <div>Cash4HomeFL</div>
            </div>
            {comparison.map((row) => (
              <div className="comparison-grid__row" key={row.label}>
                <div className="comparison-grid__label">{row.label}</div>
                <div>{row.traditional}</div>
                <div>{row.cash}</div>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Areas ── */}
      {!compact && areas?.length ? (
        <Section eyebrow="Local focus" title="Areas we serve" tone="sand">
          <div className="pill-grid">
            {areas.map((area) => (
              <span className="pill pill--soft" key={area}>{area}</span>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Nearby Links ── */}
      {nearbyLinks?.length ? (
        <Section eyebrow="Explore more" title="Nearby pages and related routes" alt>
          <div className="link-grid">
            {nearbyLinks.map((link) => (
              <Link className="card card--link" href={link.href} key={link.href}>
                <span className="card__label-row">
                  <span className="card__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor" /></svg>
                  </span>
                  <span>{link.label}</span>
                </span>
                <span className="card__arrow">→</span>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── Directory (hub pages): plain anchors to every child page ── */}
      {directory?.links.length ? (
        <Section eyebrow={directory.eyebrow} title={directory.title}>
          <div className="link-grid">
            {directory.links.map((link) => (
              <Link className="card card--link" href={link.href} key={link.href}>
                <span className="card__label-row">
                  <span className="card__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor" /></svg>
                  </span>
                  <span>{link.label}</span>
                </span>
                <span className="card__arrow">→</span>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      {/* ── FAQ ── */}
      {faq?.length ? (
        <Section eyebrow="FAQ" title="Common seller questions" tone="mint">
          <div className="faq-list">
            {faq.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      ) : null}

      {disclaimerTopic ? (
        <section className="section--disclaimer">
          <div className="container">
            <InfoDisclaimer topic={disclaimerTopic} className="info-disclaimer--band" />
          </div>
        </section>
      ) : null}

      {/* ── Final CTA ── */}
      <section className="section--cta">
        <div className="cta-bg" aria-hidden="true">
          <Image src={ctaPhoto.src} alt="" fill sizes="100vw" quality={60} />
        </div>
        <div className="container cta-grid">
          <div>
            <p className="eyebrow">Ready to move?</p>
            <h2>{finalCtaTitle ?? 'Get your cash offer today'}</h2>
            <p className="lead lead--compact">{finalCtaLead ?? lead}</p>
            <BenefitChecklist tone="dark" />
          </div>
          {owner.photo ? (
            <figure className="cta-face">
              <Image
                src={owner.photo}
                alt={`${owner.name}, ${owner.role.toLowerCase()} of Cash4HomeFL`}
                width={owner.photoSize.width}
                height={owner.photoSize.height}
                sizes="160px"
              />
              <figcaption>
                <strong>{owner.name}</strong>
                <span>{owner.role}, Cash4HomeFL</span>
              </figcaption>
            </figure>
          ) : null}
          <div className="cta-actions">
            <ScrollToFormLink className="button button--lg">
              {ctaLabel ?? 'Get My Cash Offer'}
            </ScrollToFormLink>
            <a className="button button--ghost" href="tel:+15612209399">
              Call (561) 220-9399
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
