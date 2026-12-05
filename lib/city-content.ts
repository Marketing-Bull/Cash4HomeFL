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
  'fort-lauderdale': {
    reviewed: '2026-12-02',
    lead:
      'Much of Fort Lauderdale sits in or near a flood zone, and that decides what a buyer can finance and how much a repair is allowed to cost. We buy Fort Lauderdale houses as they are, so the flood rules, the permits and the repair bill stay with us.',
    metaDescription:
      'Flood-zone rules, older condo buildings and code liens slow down a lot of Fort Lauderdale sales. We buy as-is for cash and close on your date.',
    stats: [
      { label: 'Median sale price', value: '$599K (3 months to Oct 2026, Redfin)' },
      { label: 'Median days on market', value: '102 days (Redfin)' },
      { label: 'ZIP codes we cover', value: '33301 • 33304 • 33305 • 33308 • 33312' },
    ],
    sections: [
      {
        heading: 'Flood zones and the 50% rule',
        paragraphs: [
          'The City of Fort Lauderdale says many residents live in or near a Special Flood Hazard Area. A buyer using most federally backed mortgages there has to carry flood insurance, which adds to their monthly cost and shrinks what they can offer.',
          'Repairs are capped too. If the work on a house over any two-year period adds up to 50% or more of the building\'s market value, not counting the land, the city treats it as a substantial improvement and the whole house has to meet the flood rules for new construction. On an older, low-lying house, that can turn a remodel into a far bigger job, and some plans stop at the permit desk.',
          '[ALEX: 2 or 3 lines on the Fort Lauderdale houses and sellers you have seen. For example, the kind of house, what stopped the sale, or what the owner needed.]',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what you know and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Code liens and the city\'s amnesty program',
        paragraphs: [
          'From October 1, 2026 to September 30, 2027, Fort Lauderdale\'s Lien Amnesty program cuts eligible residential code liens by 50%. To qualify, every property you own in the city has to be brought into full compliance first. Repeat and nuisance violations only get 10% off.',
          'We are glad to buy houses with code liens. If fixing every violation first is not realistic, the lien can be paid from the sale at closing instead.',
        ],
      },
      {
        heading: 'Inherited houses and probate',
        paragraphs: [
          'When a Fort Lauderdale house changes hands, the old owner\'s exemptions come off and the Broward County Property Appraiser values it again as of January 1. Adult children who inherit usually lose the parent\'s 3% cap on assessment increases, so the tax bill can rise. A surviving spouse, a minor child or a dependent who lived in the home may keep it.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price during probate and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'Redfin puts the median Fort Lauderdale sale at $599,000 over the three months to October 2026, up 12% on a year earlier, with homes taking a median of 102 days to sell. A house in good shape and outside the flood rules will usually do better on the open market.',
          'A cash sale fits when a flood-zone repair limit, a lien, a condo assessment or an estate is holding things up, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'My house is in a flood zone. Will that stop you from buying it?',
        answer:
          'No. Flood insurance is something lenders require. We pay cash, so the flood zone affects the price, not whether we can buy.',
      },
      {
        question: 'I started renovating and the city says it is a substantial improvement. Can I still sell?',
        answer:
          'Yes. We buy the house as it is, partly finished work included. The 50% rule then becomes our problem, not yours.',
      },
      {
        question: 'Should I use the lien amnesty program before I sell?',
        answer:
          'It can save money if you can get every property you own in the city into compliance before September 30, 2027. If you cannot, we can buy with the lien in place and pay it from the sale.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
    ],
    sources: [
      {
        label: 'City of Fort Lauderdale: Flood insurance',
        href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance',
      },
      {
        label: 'City of Fort Lauderdale: Substantial improvement and damage',
        href: 'https://www.fortlauderdale.gov/files/assets/public/v/2/development-services/documents/permitting-services/substantial_improvement_substantial_damage_affadivits.pdf',
      },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      {
        label: 'City of Fort Lauderdale: Lien Amnesty Program',
        href: 'https://www.fortlauderdale.gov/Government/Departments/Community-Services/Community-Enhancement-and-Compliance/Lien-Amnesty-Program',
      },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Redfin: Fort Lauderdale housing market', href: 'https://www.redfin.com/city/6173/FL/Fort-Lauderdale/housing-market' },
    ],
  },
};
