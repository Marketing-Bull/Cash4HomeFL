import type { Metadata } from 'next';
import Link from 'next/link';
import { owner } from '@/lib/owner';
import { buildPageMetadata } from '@/lib/seo';

/**
 * Terms of use for the website. They govern the site only; a purchase is governed by the signed
 * purchase contract. Keep claims here consistent with the rest of the site (no licensing statement,
 * no guaranteed timelines, no-fee wording as approved by the owner on Dec 4, 2026).
 */
const UPDATED = 'December 4, 2026';
const EMAIL = 'hello@cash4homefl.com';

export const metadata: Metadata = buildPageMetadata({
  path: '/terms',
  title: 'Terms of Use',
  description:
    'Terms of use for cash4homefl.com: what the site is, what a cash offer request means, and the limits on information published here.',
});

export default function TermsPage() {
  return (
    <main className="page-shell">
      <section className="section section--article">
        <div className="container article legal-doc">
          <p className="eyebrow">Legal</p>
          <h1>Terms of Use</h1>
          <p className="lead">
            The ground rules for using cash4homefl.com. A short version: asking for an offer costs nothing and commits
            you to nothing, and nothing on the site is legal, tax or financial advice.
          </p>
          <p className="legal-updated">Last updated: {UPDATED}</p>

          <h2>Who we are</h2>
          <p>
            Cash4HomeFL is a private cash home buyer serving Palm Beach, Broward and Martin counties, Florida, owned by{' '}
            {owner.name}. We buy houses for our own account. We are not your agent, and we don&rsquo;t represent you in
            a sale. By using this site you agree to these terms. If you don&rsquo;t agree, please don&rsquo;t use it.
          </p>

          <h2>Asking for an offer</h2>
          <ul>
            <li>Sending the form is a request for an offer. It doesn&rsquo;t create a contract and doesn&rsquo;t obligate you or us to anything.</li>
            <li>An offer becomes binding only when you and we both sign a written purchase contract. That contract, not this website, sets the terms of a sale.</li>
            <li>
              Any number we give before seeing the house is based on what you&rsquo;ve told us. As our{' '}
              <Link href="/how-we-price">pricing page</Link> explains, we only change it if the house isn&rsquo;t in the
              condition described to us.
            </li>
            <li>Timelines on the site, such as how fast we respond or close, are typical, not promises. Title issues, liens, probate and other things outside our control can add time.</li>
            <li>Please send only information that&rsquo;s accurate and that you have the right to share, and only about a property you own or are authorized to sell.</li>
          </ul>

          <h2>Assignment</h2>
          <p>
            We sometimes assign a signed purchase contract to another buyer or partner, who then closes on the same terms
            and price. When that&rsquo;s possible, the purchase contract says so, and we&rsquo;ll tell you before it
            happens. You never pay us a fee or commission either way.
          </p>

          <h2>Information on this site</h2>
          <p>
            Our guides, market numbers and FAQs are general information, not legal, tax, financial or real estate advice,
            and they may be out of date by the time you read them. Talk to a Florida real estate attorney, tax
            professional or other licensed professional about your situation before you decide anything. Photos of houses
            and people on the site are stock or illustrative images. They don&rsquo;t show properties we&rsquo;ve bought or
            sellers we&rsquo;ve worked with.
          </p>

          <h2>Calls, texts and email</h2>
          <p>
            How we contact you, and how to make us stop, is covered in our{' '}
            <Link href="/privacy">Privacy Policy</Link>. Reply STOP to any text to opt out.
          </p>

          <h2>Using the site</h2>
          <ul>
            <li>Don&rsquo;t use the site for anything unlawful, to send spam, or to submit someone else&rsquo;s information without their permission.</li>
            <li>Don&rsquo;t try to break, overload or get around the security of the site or its forms.</li>
            <li>The site&rsquo;s text, design and logo belong to Cash4HomeFL or are used with permission. You may share links to it, but not copy it wholesale.</li>
          </ul>

          <h2>Other websites</h2>
          <p>
            We link to government sources and to other businesses, such as Auction Station. We don&rsquo;t control those
            sites and aren&rsquo;t responsible for them.
          </p>

          <h2>No warranties and limits on liability</h2>
          <p>
            The site is provided &ldquo;as is.&rdquo; We work to keep it accurate and available, but we don&rsquo;t
            promise that it&rsquo;s error-free or always online. To the extent the law allows, we aren&rsquo;t liable for
            losses that come from using the site or relying on its general information. Nothing here limits any right you
            have that the law doesn&rsquo;t allow us to limit, and nothing here changes a signed purchase contract.
          </p>

          <h2>Florida law</h2>
          <p>These terms are governed by Florida law. Disputes about the site belong in the courts of Palm Beach County, Florida.</p>

          <h2>Changes</h2>
          <p>We may update these terms. The date at the top shows the latest version.</p>

          <h2>Contact</h2>
          <p>
            Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call or text <a href="tel:+15612209399">(561) 220-9399</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
