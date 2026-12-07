import type { LinkItem } from '@/lib/page-types';

/**
 * The seller benefits shown across the site. One list, so the homepage, city pages,
 * the lead form and the final call to action never contradict each other.
 *
 * Only claims the business already makes elsewhere on the site, or that are true of
 * any cash sale, plus what the owner has confirmed (Dec 4, 2026: we pay the seller's
 * closing costs). Do not add a guaranteed day count or a "leave anything behind"
 * promise without the owner's confirmation.
 */
export type SellerBenefit = {
  title: string;
  body: string;
  links?: LinkItem[];
};

export const sellerBenefits: SellerBenefit[] = [
  {
    title: 'No repairs',
    body: 'Sell the house as it is today. No fixing, cleaning or staging first.',
  },
  {
    title: 'No commission',
    body: "There's no agent commission to pay, and no hidden fees taken out of your offer at closing.",
  },
  {
    title: 'We pay your closing costs',
    body: "We cover the seller's closing costs, so they don't come out of your offer. A mortgage or lien on the house is still paid off from the sale.",
  },
  {
    title: 'Close in about 7 to 30 days',
    body: 'Depending on title. A listing that sits on the market can take months.',
  },
  {
    title: 'No loan to fall through',
    body: "We pay cash, so there's no lender, no loan approval and no bank appraisal that can sink the sale a week before closing.",
  },
  {
    title: 'Hard situations are fine',
    body: 'We buy houses with liens, in probate, with tenants, in a divorce, in foreclosure or with damage.',
    links: [
      { label: 'Liens', href: '/we-buy-houses-liens' },
      { label: 'Probate', href: '/we-buy-houses-probate' },
      { label: 'Tenants', href: '/we-buy-houses-rental' },
      { label: 'Divorce', href: '/we-buy-houses-divorce' },
      { label: 'Foreclosure', href: '/we-buy-houses-foreclosure' },
      { label: 'Damage', href: '/we-buy-houses-damaged' },
    ],
  },
  {
    title: 'You pick the closing date',
    body: 'Close as soon as you need to, or later if you need time to move.',
  },
];

/** Short version for next to the form and the final call to action. */
export const sellerBenefitChecklist = [
  'No repairs',
  'No commission',
  'We pay closing costs',
  'Close in about 7 to 30 days',
  'You pick the closing date',
];

export const sellerBenefitTradeoff =
  "The trade-off: a cash offer is below full retail price. You give up some price for speed and a sale that actually closes. If your house is move-in ready and you can wait a few months, listing with an agent may get you more.";
