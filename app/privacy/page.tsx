import type { Metadata } from 'next';
import Link from 'next/link';
import { AnalyticsOptOut } from '@/components/AnalyticsOptOut';
import { owner } from '@/lib/owner';
import { buildPageMetadata } from '@/lib/seo';

/**
 * Plain-English privacy policy. Every statement here must match what the code actually does:
 * forms (components/LeadForm.tsx, PropertyQuestionnaire.tsx), routes (app/api/lead, app/api/questionnaire),
 * cookies (lib/lead-token.ts, ExitIntentModal.tsx, lib/ga.ts) and third-party scripts (app/layout.tsx,
 * AddressAutocomplete.tsx). Change the policy in the same pull request as any of those.
 */
const UPDATED = 'December 4, 2026'; // Meta Pixel added the same day
const EMAIL = 'hello@cash4homefl.com';
const PHONE = '(561) 220-9399';

export const metadata: Metadata = buildPageMetadata({
  path: '/privacy',
  title: 'Privacy Policy',
  description:
    'How Cash4HomeFL collects, uses and protects the information you share when requesting a cash offer for your Palm Beach, Broward or Martin County home.',
});

export default function PrivacyPage() {
  return (
    <main className="page-shell">
      <section className="section section--article">
        <div className="container article legal-doc">
          <p className="eyebrow">Legal</p>
          <h1>Privacy Policy</h1>
          <p className="lead">
            What we collect when you ask for a cash offer, what we do with it, who else sees it, and how to have it
            deleted. We don&rsquo;t sell your information.
          </p>
          <p className="legal-updated">Last updated: {UPDATED}</p>

          <h2>Who we are</h2>
          <p>
            Cash4HomeFL is a private cash home buyer serving Palm Beach, Broward and Martin counties, Florida, owned by{' '}
            {owner.name}. &ldquo;We&rdquo; and &ldquo;us&rdquo; in this policy mean Cash4HomeFL. This policy covers
            cash4homefl.com and the calls, texts and emails that follow a request made on it. Questions go to{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a href="tel:+15612209399">{PHONE}</a>.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>The cash offer form:</strong> the property address, your phone number, your email address and
              whether you ticked the box allowing calls and texts.
            </li>
            <li>
              <strong>The optional property questionnaire:</strong> your answers about the house (size, condition,
              repairs, occupancy, HOA, permits, liens or back taxes, timing, the reason for selling, a price in mind, the
              best time to reach you), any notes you write and any photos you upload. Every question can be skipped.
            </li>
            <li>
              <strong>Calls, texts and emails:</strong> what you tell us when we talk about the property.
            </li>
            <li>
              <strong>Technical information:</strong> the page you sent the form from, the time you sent it, and the
              usage information our analytics tools collect (described below).
            </li>
          </ul>
          <p>We don&rsquo;t ask for your Social Security number, bank details or date of birth on this website.</p>

          <h2>How we use it</h2>
          <ul>
            <li>To review the property, contact you about it and make you a cash offer.</li>
            <li>If you accept an offer, to prepare the contract and close the sale.</li>
            <li>To answer your questions and keep a record of what we discussed and agreed.</li>
            <li>To understand how people use the site and improve it.</li>
            <li>To measure and improve our own ads on Facebook and Instagram.</li>
            <li>To keep the site secure, stop spam and meet our legal obligations.</li>
          </ul>

          <h2>Calls, texts and email</h2>
          <p>
            When you send the form, we&rsquo;ll contact you about that property by phone, text or email. Automated texts
            are sent only if you ticked the consent box, and that consent is never a condition of selling to us. Message
            frequency varies. Message and data rates may apply. Reply <strong>STOP</strong> to any text to stop texts, or{' '}
            <strong>HELP</strong> for help. You can also ask us to stop calling or emailing at any time, and we will.
          </p>
          <p>
            We don&rsquo;t share your mobile number or text consent with third parties or affiliates for their marketing
            or promotional purposes.
          </p>

          <h2>Who else sees it</h2>
          <p>We share information only as needed to do what you asked for:</p>
          <ul>
            <li>
              <strong>Service providers that run the site and our inbox:</strong> Vercel (hosting), Resend (sends form
              submissions to our inbox), Marketing Bull, LLC (the owner&rsquo;s marketing company, which runs this site
              and manages the lead inbox) and the email and customer-management tools we use to keep track of
              conversations.
            </li>
            <li>
              <strong>Google:</strong> when you type an address, the address field sends what you type to Google Maps to
              suggest matching addresses.
            </li>
            <li>
              <strong>Meta (Facebook and Instagram):</strong> the Meta Pixel tells Meta which pages you visit and whether
              you sent our form, so we can measure our ads and show them to people likely to need them. It does not
              receive what you type into our forms. See &ldquo;Cookies and analytics&rdquo; below.
            </li>
            <li>
              <strong>People who help close a sale:</strong> the title company or closing attorney, inspectors and
              contractors who look at the house, and lenders or partners who fund the purchase.
            </li>
            <li>
              <strong>A buyer we assign our contract to:</strong> sometimes we assign our purchase contract to another
              buyer or partner, who then closes on the same terms. If that happens, they get the property details and the
              contact information they need to close. We tell you before we do this.
            </li>
            <li>
              <strong>When the law requires it:</strong> to comply with a subpoena or court order, or to protect our
              rights or someone&rsquo;s safety.
            </li>
          </ul>
          <p>
            We don&rsquo;t sell your personal information, and we never give what you type into our forms to anyone for
            their own advertising.
          </p>

          <h2 id="cookies">Cookies and analytics</h2>
          <p>We use a few small cookies, three analytics tools and one advertising tool:</p>
          <ul>
            <li>
              <strong>c4h_lead and c4h_q:</strong> set when you send the cash offer form, so the questionnaire on the
              thank-you page attaches to your request. They expire after 6 hours.
            </li>
            <li>
              <strong>c4hfl_exit_seen:</strong> remembers that you closed the &ldquo;Still here?&rdquo; pop-up, so it
              doesn&rsquo;t show again for 7 days.
            </li>
            <li>
              <strong>Google Analytics:</strong> sets cookies (named _ga and _ga_ followed by an ID) to count visits, see
              which pages people read and count form submissions. It never receives what you type into our forms.
              We&rsquo;ve turned off Google&rsquo;s advertising features and Google signals. Google&rsquo;s own privacy
              policy is at{' '}
              <a href="https://policies.google.com/privacy" rel="noopener noreferrer">
                policies.google.com/privacy
              </a>
              .
            </li>
            <li>
              <strong>Meta Pixel:</strong> sets a cookie (named _fbp, kept up to 90 days) and tells Meta about page views
              and form submissions on this site, so we can measure our Facebook and Instagram ads and build ad audiences.
              It doesn&rsquo;t receive what you type into our forms. Meta may connect this to your Facebook or Instagram
              account and uses it as its own{' '}
              <a href="https://www.facebook.com/privacy/policy/" rel="noopener noreferrer">
                privacy policy
              </a>{' '}
              describes. You can also manage ad settings in your Facebook or Instagram account.
            </li>
            <li>
              <strong>Vercel Web Analytics and Ahrefs Web Analytics:</strong> count page views and visits without cookies
              and without identifying you.
            </li>
          </ul>
          <p>
            <strong>Your choice:</strong> you can turn off Google Analytics and the Meta Pixel for this site below. We also
            treat a Global Privacy Control signal from your browser as a request to turn both off. Blocking cookies in your browser
            settings works too, and the site works without them.
          </p>
          <AnalyticsOptOut />

          <h2>How long we keep it</h2>
          <p>
            We keep lead information while we&rsquo;re talking with you about the property and for up to 3 years after
            that. For a sale that closes, we keep transaction records as long as the law and our tax obligations require.
            Ask us to delete your information sooner and we will, except for records we have to keep.
          </p>

          <h2>How we protect it</h2>
          <p>
            The site uses encrypted connections (HTTPS), and access to the lead inbox is limited to the people who work on
            your request. No way of sending or storing information is perfectly secure, so please don&rsquo;t send
            anything through the site that you wouldn&rsquo;t put in an email.
          </p>

          <h2>Your choices</h2>
          <ul>
            <li>Ask what information we have about you, and ask us to correct it.</li>
            <li>Ask us to delete it, or to stop contacting you.</li>
            <li>Turn off Google Analytics and the Meta Pixel, as described above.</li>
          </ul>
          <p>
            Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call or text <a href="tel:+15612209399">{PHONE}</a>. We&rsquo;ll answer within 30 days, and
            we may need to confirm it&rsquo;s you first.
          </p>

          <h2>Children</h2>
          <p>
            This site is for homeowners and their representatives. It isn&rsquo;t meant for anyone under 18, and we
            don&rsquo;t knowingly collect information from children.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Some pages link to other websites, such as government sources or Auction Station. Their privacy practices are
            their own.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change this policy, we&rsquo;ll post the new version here with a new date. If a change affects how we use
            information we already have, we&rsquo;ll ask before we use it the new way.
          </p>

          <p>
            See also our <Link href="/terms">Terms of Use</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
