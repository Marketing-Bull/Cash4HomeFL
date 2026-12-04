/**
 * Owner and company facts for the About and "how we price" pages.
 *
 * Every value here must come from the owner (Alex), never from a guess. Anything still
 * missing is `null` and renders as a visible placeholder box. While any required fact is
 * missing, both pages stay noindex and out of the sitemap (see OWNER_FACTS_READY).
 */
export type PriceExampleLine = { label: string; amount: number; note: string };

export const owner = {
  name: 'Alex Babenchuk',
  role: 'Owner',
  /** Path under /public, e.g. '/images/team/alex.jpg'. */
  photo: null as string | null,
  /** 3 to 5 sentences in Alex's own words: real estate background, why he buys houses, where he lives. */
  bio: null as string[] | null,
  /** Legal name of the company that buys the houses, e.g. 'Example Holdings LLC'. */
  legalEntity: null as string | null,
  /** The entity's detail page on search.sunbiz.org. */
  sunbizUrl: null as string | null,
  /**
   * Plain-language license disclosure. Required if anyone buying through Cash4HomeFL
   * holds a Florida real estate license. Set to '' only if no one does.
   */
  licenseDisclosure: null as string | null,
  /** Title company or closing attorney that handles closings. Optional. */
  closingAgent: null as string | null,
  /** Verified Google Business Profile URL, once it exists. Optional. */
  googleProfileUrl: null as string | null,
  /** What the purchase contract lets a seller do after signing (inspection period, cancelling). */
  afterSigningTerms: null as string | null,
  /** Whether and when an offer can change after the walkthrough, in Alex's words. */
  offerChangePolicy: null as string | null,
};

/**
 * Worked example on /how-we-price. Example numbers only, labelled on the page as
 * "not a quote". Alex to confirm the ranges or replace them with his own.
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
  confirmedByOwner: false,
};

export const priceExampleOffer = priceExample.lines.reduce((total, line) => total - line.amount, priceExample.arv);

/** True once every required fact is in. Until then both pages stay out of Google. */
export const OWNER_FACTS_READY =
  owner.photo !== null &&
  owner.bio !== null &&
  owner.legalEntity !== null &&
  owner.sunbizUrl !== null &&
  owner.licenseDisclosure !== null &&
  owner.afterSigningTerms !== null &&
  owner.offerChangePolicy !== null &&
  priceExample.confirmedByOwner;

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
