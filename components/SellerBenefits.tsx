import Link from 'next/link';
import { ScrollToFormLink } from '@/components/ScrollToFormLink';
import { sellerBenefits, sellerBenefitTradeoff } from '@/lib/benefits';

/** Full benefits band, placed right under the hero on every page that uses PageTemplate. */
export function SellerBenefits() {
  return (
    <section className="benefits-band" aria-labelledby="benefits-title">
      <div className="container">
        <div className="benefits-band__head">
          <p className="eyebrow">Why sell for cash</p>
          <h2 id="benefits-title">What you get when you sell your house to us</h2>
        </div>
        <ol className="benefits-list">
          {sellerBenefits.map((benefit, index) => (
            <li className="benefits-list__item" key={benefit.title}>
              <span className="benefits-list__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.body}</p>
              {benefit.links?.length ? (
                <p className="benefits-list__links">
                  {benefit.links.map((link) => (
                    <Link href={link.href} key={link.href}>{link.label}</Link>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="benefits-band__foot">
          <p className="benefits-band__tradeoff">
            {sellerBenefitTradeoff} <Link href="/how-we-price">See how we price an offer</Link>.
          </p>
          <div className="benefits-band__actions">
            <ScrollToFormLink className="button">Get My Cash Offer</ScrollToFormLink>
            <a className="button button--ghost" href="tel:+15612209399">Call (561) 220-9399</a>
          </div>
        </div>
      </div>
    </section>
  );
}
