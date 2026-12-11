/**
 * Owner and company facts for the About and "how we price" pages.
 *
 * Every value here comes from the owner (Alex, Dec 4, 2026), never from a guess.
 * Anything still missing is `null` and renders as a visible placeholder box. While a
 * required fact is missing, both pages stay noindex and out of the sitemap
 * (see OWNER_FACTS_READY).
 *
 * The owner chose not to discuss licensing on this site (Dec 4, 2026), so the pages
 * make no licensing statement either way.
 */
import { GOOGLE_PROFILE_URL } from '@/lib/schema';

export type PriceExampleLine = { label: string; amount: number; note: string };

export const owner = {
  name: 'Alex Babenchuk',
  role: 'Owner',
  /** Path under /public. Same headshot as on getmarketingbull.com. */
  photo: '/images/team/alex.webp' as string | null,
  photoSize: { width: 300, height: 300 },
  /** In Alex's own words, lightly edited. */
  bio: [
    "I've been in real estate since 2020. I've invested in properties myself, and I know the transaction side well too.",
    'I buy houses because I like helping people get out of a tough spot, and helping new families get their first home or a rental.',
  ] as string[] | null,
  /** Legal name of the company that buys the houses. None yet (Dec 4, 2026). Optional. */
  legalEntity: null as string | null,
  /** The entity's detail page on search.sunbiz.org, once there is one. Optional. */
  sunbizUrl: null as string | null,
  /** Title company or closing attorney that handles closings. Optional. */
  closingAgent: null as string | null,
  /** Verified Google Business Profile URL, once it exists. Optional. */
  googleProfileUrl: GOOGLE_PROFILE_URL as string | null,
  /** What the purchase contract lets a seller do after signing. */
  afterSigningTerms: ("Once you sign, it's a standard purchase contract, the same kind used in a regular Florida home sale." as
    | string
    | null),
  /** Whether and when an offer can change after the walkthrough, in Alex's words. */
  offerChangePolicy: ("We don't reduce the offer unless the house isn't in the condition that was described to us." as
    | string
    | null),
};

/**
 * Worked example on /how-we-price. Example numbers only, labelled on the page as
 * "not a quote". Approved by Alex, Dec 4, 2026.
 */
export const priceExample: { arv: number; lines: PriceExampleLine[]; confirmedByOwner: boolean } = {
  arv: 400000,
  lines: [
    { label: 'Repairs', amount: 45000, note: 'A new roof and a kitchen, priced from the condition we see.' },
    {
      label: 'Buying and holding',
      amount: 16000,
      note: 'Your closing costs, which we pay, plus taxes, insurance, utilities and financing while the work gets done.',
    },
    { label: 'Selling it again', amount: 28000, note: 'Agent commission and closing costs when we resell.' },
    {
      label: 'Our margin',
      amount: 40000,
      note: 'What we keep for the risk: repairs that run over, a slow market, surprises inside the walls.',
    },
  ],
  confirmedByOwner: true,
};

export const priceExampleOffer = priceExample.lines.reduce((total, line) => total - line.amount, priceExample.arv);

/** True once every required fact is in. Until then both pages stay out of Google. */
export const OWNER_FACTS_READY =
  owner.photo !== null &&
  owner.bio !== null &&
  owner.afterSigningTerms !== null &&
  owner.offerChangePolicy !== null &&
  priceExample.confirmedByOwner;

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
