import type { FaqItem, LinkItem, LocalSection, StatItem } from '@/lib/page-types';

/**
 * Hand-written content for city pages that have been rewritten to be genuinely local.
 *
 * Rules for every entry (see the city page rewrite plan):
 * - Every fact traces to a source in `sources` or to the owner's own experience.
 * - No invented numbers, reviews or neighborhood details.
 * - `reviewed` is the date the facts were last checked against their sources.
 * - FAQs are questions only this city's sellers would ask; generic ones live on /faq.
 */
export type CityContent = {
  reviewed: string;
  lead: string;
  metaDescription: string;
  stats: StatItem[];
  sections: LocalSection[];
  faq: FaqItem[];
  sources: LinkItem[];
};

export const cityContent: Record<string, CityContent> = {
  'west-palm-beach': {
    reviewed: '2026-12-02',
    lead:
      'A lot of West Palm Beach houses are old enough that an insurer wants a 4-point inspection before covering them, and that is where many regular sales fall apart. We buy West Palm Beach houses as they are, so the roof, the wiring and the insurance are not yours to fix before closing.',
    metaDescription:
      'Older West Palm Beach homes often stall over insurance inspections, historic-district rules or probate. We buy as-is and close on the date you pick.',
    stats: [
      { label: 'Median sale price', value: '$450K (3 months to Oct 2026, Redfin)' },
      { label: 'Median days on market', value: '94 days (Redfin)' },
      { label: 'ZIP codes we cover', value: '33401 • 33405 • 33406 • 33407 • 33409' },
    ],
    sections: [
      {
        heading: 'Older houses and the 4-point inspection',
        paragraphs: [
          'Citizens, the state-backed insurer many Florida owners end up with, requires a four-point inspection on homeowner applications for homes more than 20 years old. The inspector looks at the roof, electrical, plumbing and heating and cooling. If any of those is near the end of its life, a buyer may not be able to get a policy, and without a policy their lender will not fund the loan.',
          'That is why a sale can fall through a week before closing on a house that looked fine at the showing. We pay cash, so there is no lender, and the house does not have to pass an insurance inspection before we buy it.',
          'In our experience, many older West Palm Beach houses need a full remodel before they will sell to first-time buyers, who mostly want a home that is ready to move into. The kitchen and bathrooms are usually the first things a listing agent says to redo. If you would rather not take on that project before selling, we buy the house as it is.',
        ],
      },
      {
        heading: 'Selling in a historic district',
        paragraphs: [
          'West Palm Beach has 18 locally designated historic districts, including Flamingo Park and Old Northwood. Exterior work on a house in one of them needs a Certificate of Appropriateness before the building permit. Smaller changes can be approved by city staff; bigger ones, like additions or a new front elevation, go to the Historic Preservation Board.',
          'If you were planning to fix the house up before listing it, that review is one more step and one more wait. Selling as-is skips it. Work done in the past without approval affects the price we offer, not whether we can buy.',
        ],
      },
      {
        heading: 'Code enforcement liens',
        paragraphs: [
          'Unpaid code fines in West Palm Beach become liens on the property, and a title company will not close until they are paid or settled. The city will consider reducing the fines, but only once the violation has been fixed, and the application costs $200.',
          'We are glad to buy houses with code liens. If you would rather not fix the problem first, the lien can be paid out of the sale at closing instead of out of your pocket.',
        ],
      },
      {
        heading: 'Inherited houses and probate',
        paragraphs: [
          'When a house changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead exemption and its 3% cap on assessment increases do not pass to adult children who inherit, so the tax bill can jump the year after you take the house over. Florida law makes exceptions, including for a surviving spouse, a minor child, or a dependent who lived in the home, so check with the Property Appraiser before you decide.',
          'Since July 1, 2026, Florida allows the shorter summary administration process when the estate, minus property that is exempt from creditors, is worth $150,000 or less, or when the person died more than two years ago. Before that date the limit was $75,000. We can agree on a price while probate is still open and close once the person with authority to sell is in place.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'Over the three months to October 2026, the median West Palm Beach home sold for $450,000 after 94 days on the market, according to Redfin. If your house is in good shape and you can wait that long, listing with an agent may get you more.',
          'A cash sale makes sense when the house will not pass an insurance inspection, when there is a lien or a probate case in the way, or when you need a firm closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'My house is more than 20 years old. Do I need a 4-point inspection to sell it to you?',
        answer:
          'No. The 4-point inspection is something insurers ask for before writing a policy. We pay cash, so we do not need one to buy.',
      },
      {
        question: 'Can you buy a house in Flamingo Park or Old Northwood if work was done without historic approval?',
        answer:
          'Usually, yes. Past work without a Certificate of Appropriateness changes the price, because whoever owns the house next has to deal with it. It does not stop the sale.',
      },
      {
        question: 'There is a code enforcement lien on my mom\'s house. Do I have to pay it before selling?',
        answer:
          'No. We buy houses with code liens, and the lien can be paid from the sale at closing. The city only reduces fines after the violation is fixed, so it is worth comparing both routes before you decide.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s house for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Palm Beach County Property Appraiser reassesses a house at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      {
        label: 'Citizens Property Insurance: when is a four-point inspection needed?',
        href: 'https://securesupport.citizensfla.com/app/answers/detail/a_id/1394/~/when-is-a-four-point-inspection-needed%3F',
      },
      {
        label: 'City of West Palm Beach: Historic Preservation',
        href: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation',
      },
      {
        label: 'City of West Palm Beach: Code Enforcement Lien Reduction',
        href: 'https://www.wpb.org/Departments/Housing-Community-Development/Code-Enforcement/Lien-Reduction',
      },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Redfin: West Palm Beach housing market', href: 'https://www.redfin.com/city/19373/FL/West-Palm-Beach/housing-market' },
    ],
  },
};
