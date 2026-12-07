import type { Metadata } from 'next';
import Link from 'next/link';
import { Placeholder } from '@/components/Placeholder';
import { BenefitChecklist } from '@/components/BenefitChecklist';
import { OWNER_FACTS_READY, formatUsd, owner, priceExample, priceExampleOffer } from '@/lib/owner';
import { BUSINESS_PHONE, buildArticleSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site-url';

const PATH = '/how-we-price';
const TITLE = 'How we work out a cash offer for your house';
const DESCRIPTION =
  'How Cash4HomeFL builds a cash offer: after-repair value, repairs, holding and resale costs, and our margin, with a worked example. No fees, no obligation.';

const baseMetadata = buildPageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, ogType: 'article' });

// Kept out of Google and the sitemap until the owner confirms the example and terms (lib/owner.ts).
export const metadata: Metadata = OWNER_FACTS_READY
  ? baseMetadata
  : { ...baseMetadata, robots: { index: false, follow: true } };

type Faq = { question: string; answer: string | null; need?: string };

const faqs: Faq[] = [
  {
    question: 'Do you charge any fees?',
    answer:
      "No. There's no commission and nothing taken out of the offer at closing, and we pay the seller's closing costs. A mortgage or lien on the house is still paid off from the sale.",
  },
  {
    question: 'Can the offer change after you see the house?',
    answer: owner.offerChangePolicy,
    need: 'when, if ever, your offer changes after the walkthrough.',
  },
  {
    question: 'How fast can you close?',
    answer: 'Usually about 7 to 30 days, depending on title. You pick the date, so it can be later if you need time to move.',
  },
  {
    question: 'Am I committed once I ask for an offer?',
    answer: 'No. The offer is free, and you can say no and owe nothing.',
  },
];

function PricingSchema() {
  const answered = faqs.filter((faq): faq is Faq & { answer: string } => Boolean(faq.answer));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildArticleSchema({ path: PATH, headline: TITLE, description: DESCRIPTION }),
      {
        '@type': 'FAQPage',
        mainEntity: answered.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'How we price', item: `${SITE_URL}${PATH}` },
        ],
      },
    ].map(({ '@context': _context, ...node }: Record<string, unknown>) => node),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}

export default function HowWePricePage() {
  return (
    <main className="page-shell trust-page">
      <PricingSchema />

      <section className="trust-hero">
        <div className="container">
          <p className="eyebrow">How we price</p>
          <h1>How we work out a cash offer</h1>
          <p className="lead">
            Our offer starts with what your house would sell for once it&rsquo;s fixed up. Then we take off what it
            costs us to get it there and sell it again. Here&rsquo;s every line, so you can check our math.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container local-sections">
          <article className="local-section">
            <h2 className="section-title">The five numbers behind every offer</h2>
            <ol>
              <li>
                <p>
                  <strong>After-repair value.</strong> What the house should sell for once it&rsquo;s repaired, based
                  on recent sales of similar homes nearby.
                </p>
              </li>
              <li>
                <p>
                  <strong>Repairs.</strong> What it costs to bring the house up to the homes it&rsquo;s compared
                  with: roof, kitchen, baths, AC, whatever it needs.
                </p>
              </li>
              <li>
                <p>
                  <strong>Buying and holding.</strong> Your closing costs, which we pay, plus property taxes,
                  insurance, utilities and financing while the work gets done.
                </p>
              </li>
              <li>
                <p>
                  <strong>Selling it again.</strong> Agent commission and closing costs when we resell the house.
                </p>
              </li>
              <li>
                <p>
                  <strong>Our margin.</strong> What&rsquo;s left for us for taking the risk: repairs that run over, a
                  slow market, surprises inside the walls.
                </p>
              </li>
            </ol>
            <p className="formula">
              Offer = after-repair value − repairs − buying and holding − selling it again − our margin
            </p>
          </article>

          <article className="local-section">
            <h2 className="section-title">An example, line by line</h2>
            <p className="example-label">
              Example numbers to show how the math works. Not a quote, and every house is different.
            </p>
            {!priceExample.confirmedByOwner ? (
              <p>
                <Placeholder need="confirm these example numbers look like your real deals, or send your own ranges." />
              </p>
            ) : null}
            <p>A three-bedroom house that needs a new roof and a new kitchen.</p>
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  <th scope="col" className="amount">
                    Amount
                  </th>
                  <th scope="col">What it covers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>After-repair value</td>
                  <td className="amount">{formatUsd(priceExample.arv)}</td>
                  <td className="note">What similar repaired homes nearby sold for.</td>
                </tr>
                {priceExample.lines.map((line) => (
                  <tr key={line.label}>
                    <td>{line.label}</td>
                    <td className="amount">−{formatUsd(line.amount)}</td>
                    <td className="note">{line.note}</td>
                  </tr>
                ))}
                <tr className="total">
                  <td>
                    <strong>Cash offer</strong>
                  </td>
                  <td className="amount">{formatUsd(priceExampleOffer)}</td>
                  <td className="note">What you&rsquo;d get at closing, with no commission and no closing costs.</td>
                </tr>
              </tbody>
            </table>
          </article>

          <article className="local-section">
            <h2 className="section-title">Why it&rsquo;s below retail</h2>
            <p>
              A cash offer is below full retail price because we take on the repairs, the costs and the risk you would
              otherwise carry. In return you skip the repairs, the commission, the closing costs, the showings and the
              buyer whose loan falls through a week before closing.
            </p>
            <p>
              If your house is move-in ready and you can wait a few months, listing with an agent may get you more.
              We&rsquo;d rather tell you that than buy a house you&rsquo;d be better off listing.
            </p>
          </article>

          <article className="local-section">
            <h2 className="section-title">Check our number</h2>
            <p>
              You don&rsquo;t have to take our word for the after-repair value. Look up recent sales on your street on
              your county property appraiser&rsquo;s site, or ask a local agent for a market analysis. If our numbers
              look off, tell us and we&rsquo;ll walk you through ours.
            </p>
          </article>

          <article className="local-section">
            <h2 className="section-title">What an offer commits you to</h2>
            <p>Nothing. Asking for an offer is free, and you can say no.</p>
            <p>
              {owner.afterSigningTerms ?? (
                <Placeholder need="what the purchase contract lets a seller do after signing (inspection period, cancelling)." />
              )}
            </p>
            <p>
              Want to know who you&rsquo;d be dealing with? <Link href="/about">Here&rsquo;s who we are</Link>.
            </p>
          </article>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-title">Questions about the offer</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer ?? <Placeholder need={faq.need ?? 'an answer'} />}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section--cta">
        <div className="container cta-grid">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>See the math on your house</h2>
            <p className="lead lead--compact">
              Send the address. You&rsquo;ll get a cash offer, and we&rsquo;ll walk you through how we got there.
            </p>
            <BenefitChecklist tone="dark" />
          </div>
          <div className="cta-actions">
            <Link className="button button--lg" href="/contact">
              Get my cash offer
            </Link>
            <a className="button button--ghost" href={`tel:${BUSINESS_PHONE}`}>
              Call (561) 220-9399
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
