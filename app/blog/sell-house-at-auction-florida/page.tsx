import Image from 'next/image';
import Link from 'next/link';
import { InfoDisclaimer } from '@/components/InfoDisclaimer';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { buildArticleSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/site-url';
import { auctionGuide } from '@/lib/page-content';

/**
 * Informational guide: selling a house at auction vs a cash offer vs a listing.
 * Cash4HomeFL does not run auctions. Facts here come from the sources listed at the
 * bottom of the page; cash-offer claims match lib/benefits.ts. Keep it that way.
 */

const path = `/blog/${auctionGuide.slug}`;

/**
 * Auction Station (KC Daniel's auction site). Every link carries UTM tags so referrals from
 * this page show up in its analytics; utm_content tells the three links apart.
 * Update the host when Auction Station gets its own domain.
 */
const AUCTION_STATION_HOST = 'https://auction-station.vercel.app';
const utm = (content: string) =>
  `utm_source=cash4homefl&utm_medium=referral&utm_campaign=auction-vs-cash-guide&utm_content=${content}`;
const AUCTION_STATION_HOME = `${AUCTION_STATION_HOST}/?${utm('promo-home')}`;
const AUCTION_STATION_GUIDES = `${AUCTION_STATION_HOST}/guides/?${utm('promo-guides')}`;
const KC_PROFILE = `${AUCTION_STATION_HOST}/directory/kc-daniel/?${utm('promo-kc-profile')}`;

/** Why a seller might pick an auction. Each point matches what this page says above. */
const auctionBenefits = [
  { title: 'A set sale date', body: 'You know the day the house sells, weeks ahead.' },
  { title: 'Bidding sets the price', body: 'Buyers compete in the open, so the market names the number.' },
  { title: 'Sold as-is', body: 'No repairs, no staging, no back-and-forth over inspection lists.' },
  { title: 'Buyers ready to close', body: 'Bidders register with proof of funds or a pre-approval and a deposit.' },
  { title: 'A quick close after', body: 'Closing usually follows 15 to 30 days after auction day.' },
];

/**
 * KC Daniel's credentials, as published on his Auction Station directory profile (checked
 * Nov 2026). Alex confirmed the 2010 Bid Calling Champion title on Dec 4, 2026.
 */
const kcPoints = [
  'Licensed Florida auctioneer and Florida real estate broker associate, the license Florida requires to auction a home.',
  'Has called real estate auctions across the Treasure Coast: lakefront homes in Port St. Lucie, a Monterey Yacht & Country Club condo, 56.9 acres of development land in Fort Pierce and commercial lots in St. Lucie West.',
  'Named Florida Bid Calling Champion by the Florida Auctioneers Association in 2010.',
  'Based in Stuart and works across the Treasure Coast and South Florida.',
];

export const metadata: Metadata = buildPageMetadata({
  path,
  title: auctionGuide.title,
  description: auctionGuide.metaDescription,
  ogType: 'article',
});

const comparisonRows: Array<{ label: string; cash: string; auction: string; listing: string }> = [
  {
    label: 'Price',
    cash: 'A firm offer, below full retail price.',
    auction: 'Set by the bidding. It can beat market value or fall short of it.',
    listing: 'Often the highest price for a move-in ready house.',
  },
  {
    label: 'What you pay',
    cash: 'No commission. We pay your closing costs.',
    auction: 'Some auctioneers charge the seller a commission plus marketing. Buyers usually pay a 10 to 15% premium on top of their bid.',
    listing: 'Agent commission and your share of closing costs.',
  },
  {
    label: 'Repairs',
    cash: 'None. Sold as it is.',
    auction: 'None. Auction homes sell as-is.',
    listing: 'Often needed to compete with other listings.',
  },
  {
    label: 'Time to close',
    cash: 'About 7 to 30 days, depending on title.',
    auction: 'One South Florida auction firm quotes 60 to 90 days from start to finish.',
    listing: 'Depends on the market. A financed buyer adds inspection and loan time.',
  },
  {
    label: 'Can it fall through?',
    cash: 'No loan to fall through.',
    auction: 'With a reserve, the bidding may not reach your number, and you keep the house.',
    listing: "A buyer's loan or inspection can sink the deal.",
  },
  {
    label: 'Best fit',
    cash: 'Repairs, liens, probate, tenants or a deadline.',
    auction: 'Unusual, inherited or hard-to-price property that many buyers want.',
    listing: 'A move-in ready house and time to wait.',
  },
];

const faqs = [
  {
    question: "What happens if my house doesn't sell at auction?",
    answer:
      "In a reserve auction, if the bidding doesn't reach your minimum, you don't have to sell, and you keep the house. Read the auction agreement first: some auctioneers charge marketing or other fees even when the house doesn't sell.",
  },
  {
    question: "Who pays the buyer's premium?",
    answer:
      "The winning buyer pays it, on top of their bid. Buyers know that, so most of them bid lower to cover it. In practice it comes out of what the house would otherwise sell for.",
  },
  {
    question: 'Does a home auction need a licensed auctioneer in Florida?',
    answer:
      "Florida's licensing agency says an auctioneer's license isn't what's needed to auction real estate. A licensed real estate broker can auction a home, and an auctioneer without a broker's license can't. Ask whoever runs your auction for their broker license and check it on the state's license search.",
  },
];

const sources = [
  { label: 'Florida DBPR, Auctioneers FAQ (licensing for real estate auctions)', href: 'https://www2.myfloridalicense.com/auctioneers/faqs/' },
  { label: 'National Association of Realtors, Consumer guide to real estate auctions', href: 'https://www.nar.realtor/the-facts/consumer-guide-real-estate-auctions' },
  { label: "HomeLight, Selling a home at auction (fees and buyer's premium)", href: 'https://www.homelight.com/blog/selling-a-home-at-auction' },
];

export default function AuctionGuidePage() {
  const articleSchema = buildArticleSchema({
    type: 'BlogPosting',
    path,
    headline: auctionGuide.title,
    description: auctionGuide.metaDescription,
  });
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${SITE_URL}${path}`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="page-shell">
        <section className="section section--article">
          <div className="container article">
            <p className="eyebrow">Seller guide</p>
            <h1>{auctionGuide.title}</h1>
            <p className="lead">{auctionGuide.description}</p>
            <InfoDisclaimer topic="auctions, auction licenses and Florida law" />

            <div className="article-body">
              <p>
                We don&apos;t run auctions. We buy houses for cash. But some sellers ask us whether an auction would get them
                more, so here&apos;s how a home auction actually works in Florida, what it costs and how long it takes, next to a
                cash offer and a regular listing.
              </p>
            </div>

            <h2>How a home auction works</h2>
            <p>
              The auctioneer markets the house for a few weeks. Buyers register, and most auctions ask them to show proof of
              funds or a loan pre-approval and put down a deposit. On auction day, in a room or online, the highest bidder wins
              and signs the contract. Closing comes after.
            </p>
            <p>An auction is set up one of three ways:</p>
            <ul className="bullet-list">
              <li><strong>Absolute:</strong> the house sells to the highest bidder, whatever the price.</li>
              <li><strong>Reserve:</strong> you set a minimum that bidders don&apos;t see. If the bidding falls short, you can say no. Some agreements give the seller up to 72 hours to decide.</li>
              <li><strong>Minimum bid:</strong> the starting floor is published, and bidding opens there.</li>
            </ul>
            <p>
              Auction homes sell as-is, and buyers usually get little or no time to inspect. That keeps repairs off your plate,
              but it also keeps some buyers away.
            </p>

            <h2>What a home auction costs</h2>
            <p>
              Most auctions add a buyer&apos;s premium, usually 10 to 15%, on top of the winning bid. The buyer pays it, but
              buyers bid with it in mind. Some auctioneers also charge the seller a commission, quoted anywhere from 2.5% to 10%,
              plus marketing. Some of those fees are owed even if the house doesn&apos;t sell, so get every fee in writing before
              you sign.
            </p>

            <h2>How long it takes</h2>
            <p>
              Longer than most people expect. One South Florida auction firm quotes 60 to 90 days from signing up to finished,
              with closing 15 to 30 days after auction day. The marketing period is what makes the bidding work, so it
              can&apos;t really be skipped.
            </p>

            <h2>Who can auction a house in Florida</h2>
            <p>
              Florida treats a home auction as a real estate sale. The state&apos;s licensing agency says a licensed real estate
              broker can auction a home without an auctioneer&apos;s license, and an auctioneer without a broker&apos;s license
              can&apos;t auction real estate at all. Before you sign, ask for the broker license number and look it up.
            </p>

            <h2>Cash offer, auction or listing</h2>
            <div className="compare-table-wrap">
              <table className="compare-table">
                <caption className="sr-only">How a cash offer, an auction and a listing compare</caption>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Compare</span></th>
                    <th scope="col">Cash offer</th>
                    <th scope="col">Auction</th>
                    <th scope="col">Listing with an agent</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td data-label="Cash offer">{row.cash}</td>
                      <td data-label="Auction">{row.auction}</td>
                      <td data-label="Listing">{row.listing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>When an auction makes sense</h2>
            <p>
              An auction works best when a property is hard to price and a lot of buyers want it: waterfront, land, a one-of-a-kind
              house, or an estate the heirs want settled on a set date. The deadline and the bidding do the pricing for you.
            </p>
            <p>
              It&apos;s a weaker fit for an ordinary house that needs work, has a lien or code case, or has to close fast. Bidders
              discount for those problems, the fees still apply, and the 60 to 90 days don&apos;t shrink. That&apos;s where a cash
              offer usually comes out ahead.
            </p>

            <section className="as-promo" aria-labelledby="as-promo-title">
              <div className="as-promo__hero">
                <Image
                  className="as-promo__bg"
                  src="/images/partners/auction-station-hero.jpg"
                  alt="An auctioneer at a wooden podium calls bids, gavel in hand, as bidders raise numbered paddles"
                  fill
                  sizes="(max-width: 800px) 100vw, 760px"
                />
                <span className="as-promo__note">Illustrative image</span>
                <div className="as-promo__hero-copy">
                  <p className="as-promo__eyebrow">Auction Station · All things auctions</p>
                  <h2 id="as-promo-title">
                    Every auction needs an auctioneer. <em>And a backup.</em>
                  </h2>
                  <p>
                    Thinking about auctioning your house? Auction Station is where to find a licensed Florida auctioneer and
                    learn how auctions really work before you sign anything.
                  </p>
                  <div className="as-promo__actions">
                    <a className="as-promo__btn as-promo__btn--primary" href={AUCTION_STATION_HOME} target="_blank" rel="noopener">
                      Visit Auction Station →
                    </a>
                    <a className="as-promo__btn" href={AUCTION_STATION_GUIDES} target="_blank" rel="noopener">
                      Read the auction guides
                    </a>
                  </div>
                </div>
              </div>

              <div className="as-promo__body">
                <div>
                  <h3>Why sellers choose an auction</h3>
                  <ul className="as-promo__checks">
                    {auctionBenefits.map((benefit) => (
                      <li key={benefit.title}>
                        <strong>{benefit.title}.</strong> {benefit.body}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="as-promo__kc">
                  <h3>Why Auction Station: KC Daniel</h3>
                  <p className="as-promo__kc-lead">
                    Auction Station is run by KC Daniel of Associate Auctions in Stuart, an auctioneer who also knows real estate.
                  </p>
                  <ul className="as-promo__points">
                    {kcPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a className="as-promo__link" href={KC_PROFILE} target="_blank" rel="noopener">
                    See KC&apos;s profile and licenses →
                  </a>
                </div>
              </div>
            </section>

            <h2>Common questions</h2>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>

            <h2>Sources</h2>
            <ul className="source-list">
              {sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener">{source.label}</a>
                </li>
              ))}
            </ul>

            <div className="link-grid article-links">
              <Link className="card card--link" href="/blog/cash-buyer-vs-realtor-florida">
                <span>Cash buyer vs realtor in Florida</span>
                <span className="card__arrow">→</span>
              </Link>
              <Link className="card card--link" href="/we-buy-houses-probate">
                <span>Selling an inherited house</span>
                <span className="card__arrow">→</span>
              </Link>
              <Link className="card card--link" href="/we-buy-houses-as-is">
                <span>Selling as-is</span>
                <span className="card__arrow">→</span>
              </Link>
            </div>

            <div className="article-cta">
              <p>Want a number to hold up against an auction estimate? We&apos;ll make you a cash offer, and there&apos;s no obligation to take it.</p>
              <Link className="button" href="/contact">
                Get my cash offer
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
