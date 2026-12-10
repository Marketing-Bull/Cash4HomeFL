import Link from 'next/link';
import { InfoDisclaimer } from '@/components/InfoDisclaimer';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { buildArticleSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/site-url';
import { holdingCostGuide } from '@/lib/page-content';
import { CASH_CLOSE_DAYS, DATA_MONTH, UPKEEP_PER_MONTH, counties, count, holdingCost, money, moneyCents } from './data';
import HoldingCostCalculator from './HoldingCostCalculator';
import styles from './guide.module.css';

/**
 * Data guide: sales volume, days to close and holding costs by county, next to a cash close.
 * Every figure lives in ./data.ts with its source; sources are listed at the bottom of the page.
 * Estimates are labeled as estimates. The cash close window matches lib/benefits.ts (7 to 30 days).
 */

const path = `/blog/${holdingCostGuide.slug}`;

export const metadata: Metadata = buildPageMetadata({
  path,
  title: holdingCostGuide.title,
  description: holdingCostGuide.metaDescription,
  ogType: 'article',
});

const pb = counties[0];
const pbCost = holdingCost(pb);

const faqs = [
  {
    question: 'How long does it take to sell a house in Palm Beach County right now?',
    answer: `In ${DATA_MONTH}, the median single-family home in Palm Beach County took ${pb.singleFamily.daysToContract} days to get a contract and ${pb.singleFamily.daysToSale} days from listing to closing. Condos and townhouses took ${pb.condo.daysToSale} days. Those numbers don't count the weeks many sellers spend fixing up and photographing a house before it's listed.`,
  },
  {
    question: 'Why does a regular sale take so long after the contract is signed?',
    answer:
      "Most buyers need a loan, and the loan brings an appraisal, underwriting and the lender's own deadlines. Inspections and repair requests usually come first. Each step is another chance for the deal to slow down or fall apart. A cash sale skips the loan, which is most of the wait.",
  },
  {
    question: 'Do I keep paying property taxes while my house is for sale?',
    answer:
      "Yes. Florida property taxes cover the calendar year, and at closing they're usually split so you pay for the days you owned the house. Insurance, utilities, HOA dues and any mortgage keep running too, whether or not anyone lives there.",
  },
  {
    question: 'Does Amendment 3 lower my property taxes right away?',
    answer:
      'No. Florida voters approved it in November 2026, and it starts with 2027 taxes. It raises the homestead exemption for non-school taxes and cuts the yearly cap on assessment increases for non-homestead property, such as rentals and second homes, from 10% to 5% for non-school taxes. Taxes you owe while selling in 2026 are under the old rules.',
  },
];

const sources = [
  { label: `MIAMI REALTORS + RWorld, Palm Beach County single-family monthly market detail, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, Palm Beach County townhouses and condos, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Townhouses-and-Condos_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, Broward County single-family, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, Broward County townhouses and condos, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Townhouses-and-Condos_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, Martin County single-family, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Martin-County_Single-Family-Homes_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, Martin County townhouses and condos, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Martin-County_Townhouses-and-Condos_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, St. Lucie County single-family, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/St.-Lucie-County_Single-Family-Homes_2026-10_Detail.pdf' },
  { label: `MIAMI REALTORS + RWorld, St. Lucie County townhouses and condos, ${DATA_MONTH}`, href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/St.-Lucie-County_Townhouses-and-Condos_2026-10_Detail.pdf' },
  { label: 'Florida Department of Revenue, 2025 County Profiles (taxes levied and taxable values)', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
  { label: 'Palm Beach County Property Appraiser, Assessment caps (Save Our Homes and the 10% cap)', href: 'https://pbcpao.gov/assessment-caps.htm' },
  { label: 'Florida Realtors, Florida voters approve Amendment 3 (Nov. 4, 2026)', href: 'https://www.floridarealtors.org/news-media/news-articles/2026/11/florida-voters-approve-amendment-3' },
  { label: 'Florida Office of Insurance Regulation, Property Insurance Stability Report (July 1, 2026)', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
  { label: 'Florida Office of Insurance Regulation, Property insurance market overview (data as of October 2026)', href: 'https://www.floir.gov/property-casualty/market-overview' },
  { label: 'WPTV, State data shows decreasing home insurance premiums in 51 Florida counties (Aug. 17, 2026)', href: 'https://www.wptv.com/money/real-estate-news/state-data-shows-decreasing-premiums-in-51-florida-counties' },
  { label: 'Florida Realtors, Florida approves more home insurance rate cuts (Sept. 24, 2026)', href: 'https://www.floridarealtors.org/news-media/news-articles/2026/09/florida-approves-more-home-insurance-rate-cuts' },
  { label: 'Axios, HOA fees climb in Florida as more homes list with dues, Realtor.com data (Mar. 11, 2026)', href: 'https://www.axios.com/local/tampa-bay/2026/03/11/hoa-fees-climb-florida-more-homes-list-dues' },
  { label: 'Redfin, Condo HOA fees surge in Florida amid insurance crisis (Aug. 22, 2024)', href: 'https://www.redfin.com/news/hoa-fees-surge-florida-2024/' },
];

function percentCash(paid: number, closed: number) {
  return `${Math.round((paid / closed) * 100)}%`;
}

export default function HoldingCostGuidePage() {
  const articleSchema = buildArticleSchema({
    type: 'BlogPosting',
    path,
    headline: holdingCostGuide.title,
    description: holdingCostGuide.metaDescription,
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
            <p className="eyebrow">Market data · {DATA_MONTH}</p>
            <h1>{holdingCostGuide.title}</h1>
            <p className="lead">{holdingCostGuide.description}</p>
            <InfoDisclaimer topic="taxes, insurance, foreclosure and Florida law" />

            <div className="article-body">
              <p>
                A house that&apos;s for sale still costs money every day it sits. Here&apos;s how long sales are actually taking in
                Palm Beach, Broward and Martin, the counties we buy in, plus St. Lucie, where we buy in Port St. Lucie. You&apos;ll also see what a house
                costs to carry in the meantime and how fast those costs are rising. The market
                numbers are the latest monthly county reports, for {DATA_MONTH}. Where a number is our estimate, we say so and show
                the math.
              </p>
            </div>

            <h2>How many homes are selling</h2>
            <p>
              South Florida is still a busy market. Across these four counties, more than 2,500 single-family homes and about 1,800
              condos and townhouses closed in {DATA_MONTH} alone. A big share of buyers paid cash.
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption className="sr-only">Closed sales by county, {DATA_MONTH}</caption>
                <thead>
                  <tr>
                    <th scope="col">County</th>
                    <th scope="col" className={styles.num}>Houses sold, {DATA_MONTH}</th>
                    <th scope="col" className={styles.num}>Houses sold, Jan to Oct 2026</th>
                    <th scope="col" className={styles.num}>Paid in cash</th>
                    <th scope="col" className={styles.num}>Condos sold, {DATA_MONTH}</th>
                    <th scope="col" className={styles.num}>Condos sold, Jan to Oct 2026</th>
                  </tr>
                </thead>
                <tbody>
                  {counties.map((county) => (
                    <tr key={county.slug}>
                      <th scope="row">{county.name}</th>
                      <td className={styles.num}>{count(county.singleFamily.closedThisMonth)}</td>
                      <td className={styles.num}>{count(county.singleFamily.closedYearToDate)}</td>
                      <td className={styles.num}>{percentCash(county.singleFamily.paidCashThisMonth, county.singleFamily.closedThisMonth)}</td>
                      <td className={styles.num}>{count(county.condo.closedThisMonth)}</td>
                      <td className={styles.num}>{count(county.condo.closedYearToDate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.tableNote}>
              &quot;Houses&quot; means single-family homes. &quot;Paid in cash&quot; is the share of single-family sales in {DATA_MONTH}{' '}
              with no loan. Source: MIAMI REALTORS + RWorld county reports.
            </p>

            <h2>How long a sale takes, county by county</h2>
            <p>
              The reports track two clocks: days from listing to an accepted contract, and days from listing all the way to closing.
              The gap between them is mostly the buyer&apos;s loan, appraisal and inspection. We close in about {CASH_CLOSE_DAYS.min}{' '}
              to {CASH_CLOSE_DAYS.max} days from your yes, depending on title.
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption className="sr-only">Median days to contract and to closing by county, {DATA_MONTH}</caption>
                <thead>
                  <tr>
                    <th scope="col">County</th>
                    <th scope="col" className={styles.num}>House: days to contract</th>
                    <th scope="col" className={styles.num}>House: days to closing</th>
                    <th scope="col" className={styles.num}>Condo: days to contract</th>
                    <th scope="col" className={styles.num}>Condo: days to closing</th>
                    <th scope="col" className={styles.num}>Cash4HomeFL</th>
                  </tr>
                </thead>
                <tbody>
                  {counties.map((county) => (
                    <tr key={county.slug}>
                      <th scope="row">{county.name}</th>
                      <td className={styles.num}>{county.singleFamily.daysToContract}</td>
                      <td className={styles.num}>{county.singleFamily.daysToSale}</td>
                      <td className={styles.num}>{county.condo.daysToContract}</td>
                      <td className={styles.num}>{county.condo.daysToSale}</td>
                      <td className={`${styles.num} ${styles.highlight}`}>{CASH_CLOSE_DAYS.min} to {CASH_CLOSE_DAYS.max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.tableNote}>
              Medians for homes that closed in {DATA_MONTH}. Homes that never sold, and the time spent getting a house ready to
              list, aren&apos;t counted, so the real wait for many sellers is longer.
            </p>
            <p>
              Put simply: a typical listed house here spends roughly six weeks finding a buyer and another six weeks getting to the
              closing table. Condos take longer, especially in Broward, where {count(counties[1].condo.daysToSale)} days was the
              median to close.
            </p>

            <h2>What a house costs to hold while it sells</h2>
            <p>
              Here&apos;s an estimate for a median-priced house in each county, with no mortgage and no homestead exemption (the usual
              case for an inherited, rental or empty house). Your own bills will differ, so use the calculator below with your
              numbers.
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption className="sr-only">Estimated holding cost for a median-priced house by county</caption>
                <thead>
                  <tr>
                    <th scope="col">County</th>
                    <th scope="col" className={styles.num}>Median price</th>
                    <th scope="col" className={styles.num}>Taxes / month</th>
                    <th scope="col" className={styles.num}>Insurance / month</th>
                    <th scope="col" className={styles.num}>Total / month</th>
                    <th scope="col" className={styles.num}>Per day</th>
                  </tr>
                </thead>
                <tbody>
                  {counties.map((county) => {
                    const cost = holdingCost(county);
                    return (
                      <tr key={county.slug}>
                        <th scope="row">{county.name}</th>
                        <td className={styles.num}>{money(county.singleFamily.medianPrice)}</td>
                        <td className={styles.num}>{money(cost.monthlyTax)}</td>
                        <td className={styles.num}>{money(cost.monthlyInsurance)}</td>
                        <td className={styles.num}>{money(cost.monthly)}</td>
                        <td className={`${styles.num} ${styles.highlight}`}>{moneyCents(cost.perDay)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className={styles.tableNote}>
              Estimates. Totals include {money(UPKEEP_PER_MONTH)} a month for power, water, lawn and small upkeep, which is our
              assumption.
            </p>

            <h3>The math, using Palm Beach County</h3>
            <ul className={styles.mathList}>
              <li>
                <strong>Property tax:</strong> {money(pb.singleFamily.medianPrice)} median price × {pb.avgMills} mills (the
                county&apos;s average 2025 rate: total property taxes levied divided by taxable value) = {money(pbCost.annualTax)}{' '}
                a year, or {money(pbCost.monthlyTax)} a month.
              </li>
              <li>
                <strong>Insurance:</strong> {money(pb.homeInsurance)} a year, the county&apos;s average homeowners premium with wind
                coverage, or {money(pbCost.monthlyInsurance)} a month.
              </li>
              <li>
                <strong>Utilities and upkeep:</strong> {money(UPKEEP_PER_MONTH)} a month (our assumption).
              </li>
              <li>
                <strong>Total:</strong> {money(pbCost.monthly)} a month, or {moneyCents(pbCost.perDay)} a day.
              </li>
              <li>
                <strong>Listed:</strong> {pbCost.listingDays} days to closing × {moneyCents(pbCost.perDay)} = about{' '}
                {money(pbCost.listingCost)}.
              </li>
              <li>
                <strong>Cash sale:</strong> {CASH_CLOSE_DAYS.max} days, the slow end of our window, × {moneyCents(pbCost.perDay)} = about{' '}
                {money(pbCost.cashCost)}.
              </li>
              <li>
                <strong>Difference:</strong> about {money(pbCost.difference)} in carrying costs alone.
              </li>
            </ul>
            <p>
              Still have a mortgage? Add it: a $2,500 monthly payment adds about {moneyCents((2500 * 12) / 365)} a day. A condo adds its
              monthly fee too. And none of this counts repairs to get the house listed, agent commission or a price cut if it sits.
            </p>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption className="sr-only">Estimated carrying cost, listed vs cash sale, by county</caption>
                <thead>
                  <tr>
                    <th scope="col">County</th>
                    <th scope="col" className={styles.num}>Listed: days to closing</th>
                    <th scope="col" className={styles.num}>Carrying cost, listed</th>
                    <th scope="col" className={styles.num}>Carrying cost, {CASH_CLOSE_DAYS.max}-day cash close</th>
                    <th scope="col" className={styles.num}>Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {counties.map((county) => {
                    const cost = holdingCost(county);
                    return (
                      <tr key={county.slug}>
                        <th scope="row">{county.name}</th>
                        <td className={styles.num}>{cost.listingDays}</td>
                        <td className={styles.num}>{money(cost.listingCost)}</td>
                        <td className={styles.num}>{money(cost.cashCost)}</td>
                        <td className={`${styles.num} ${styles.highlight}`}>{money(cost.difference)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className={styles.tableNote}>Estimates for a median-priced house, same assumptions as above.</p>

            <h2>Run your own numbers</h2>
            <HoldingCostCalculator />

            <h2>How fast these costs are rising</h2>
            <h3>Property taxes: up</h3>
            <p>
              Taxable property value rose from 2024 to 2025 in every county here:{' '}
              {counties.map((county, index) => (
                <span key={county.slug}>
                  {county.name} {county.taxableValueChange2025}
                  {index < counties.length - 2 ? ', ' : index === counties.length - 2 ? ' and ' : ''}
                </span>
              ))}
              . That includes new construction, so it isn&apos;t one owner&apos;s bill, but it shows the direction. How much your own
              bill can climb depends on the house:
            </p>
            <ul className="bullet-list">
              <li>
                <strong>Your homestead:</strong> the assessed value can rise no more than 3% a year, or inflation if lower. For 2025
                that cap was 2.9%.
              </li>
              <li>
                <strong>Inherited, rental or second home:</strong> the assessed value can rise up to 10% a year for non-school taxes.
                Amendment 3, approved in November 2026, lowers that to 5% starting in 2027.
              </li>
              <li>
                <strong>Tax rates</strong> are set every year by the county, city, school board and special districts, so the bill can
                move even when the value doesn&apos;t.
              </li>
            </ul>

            <h3>Homeowners insurance: high, but easing</h3>
            <p>
              Insurance is the one cost that eased this year. Average homeowners premiums with wind coverage, as of March 2026, were{' '}
              {counties.map((county, index) => (
                <span key={county.slug}>
                  {money(county.homeInsurance)} in {county.name}
                  {index < counties.length - 2 ? ', ' : index === counties.length - 2 ? ' and ' : ''}
                </span>
              ))}
              . Between the state&apos;s January and July 2026 reports, the average fell 1.4% in Palm Beach, 1.6% in Martin and 0.9%
              in St. Lucie. Statewide, Florida homeowners rates fell 0.92% in 2025 while the national average rose 5.5%. That&apos;s
              after several years of steep increases, and premiums here are still among the highest in the state.
            </p>

            <h3>HOA and condo fees: up</h3>
            <p>
              About 64% of Florida homes listed for sale in 2025 came with HOA dues, and the state&apos;s median fee, $369 a month, was
              the highest in the country relative to home prices. Condo fees have climbed fastest: in the latest metro breakdown we
              found, condo HOA dues were up 16.2% in a year in the Fort Lauderdale area (median $611 a month) and 12.8% in the West
              Palm Beach area (median $652), for the three months ending July 2024. Insurance costs and the structural inspection and
              reserve rules passed after the Surfside collapse are the main reasons.
            </p>

            <div className="card card--panel article-panel">
              <h2 className="section-title section-title--small">The short version</h2>
              <p>
                In these four counties, a listed house typically takes {Math.min(...counties.map((c) => c.singleFamily.daysToSale))}{' '}
                to {Math.max(...counties.map((c) => c.singleFamily.daysToSale))} days to close and costs roughly{' '}
                {money(Math.min(...counties.map((c) => holdingCost(c).perDay)))} to{' '}
                {money(Math.max(...counties.map((c) => holdingCost(c).perDay)))} a day to carry before any mortgage. We close in
                about {CASH_CLOSE_DAYS.min} to {CASH_CLOSE_DAYS.max} days, as-is, and we pay your closing costs.
              </p>
            </div>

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
              <Link className="card card--link" href="/blog/sell-house-at-auction-florida">
                <span>Selling a house at auction in Florida</span>
                <span className="card__arrow">→</span>
              </Link>
              <Link className="card card--link" href="/palm-beach-county">
                <span>We buy houses in Palm Beach County</span>
                <span className="card__arrow">→</span>
              </Link>
              <Link className="card card--link" href="/broward-county">
                <span>We buy houses in Broward County</span>
                <span className="card__arrow">→</span>
              </Link>
            </div>

            <div className="article-cta">
              <p>Want to see what a cash offer looks like next to those carrying costs? We&apos;ll make you one, with no obligation to take it.</p>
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
