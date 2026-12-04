import type { CityContent } from '@/lib/city-content';

/**
 * Hand-written content for county pages that cover an area without city pages of its own.
 * Same rules as lib/city-content.ts: every fact traces to `sources` or the owner, no invented
 * numbers, and `reviewed` is the date the facts were last checked.
 */
export type CountyContent = CityContent & {
  /** <title> text when the H1 isn't the phrase people search. */
  metaTitle?: string;
};

export const countyContent: Record<string, CountyContent> = {
  'martin-county': {
    reviewed: '2026-12-04',
    metaTitle: 'We Buy Houses in Stuart & Martin County, FL',
    lead:
      'If your Martin County house is still on septic, has a code lien, or is tied up in probate, a regular listing can stall for months. We look at houses in Stuart, Palm City, Jensen Beach, Hobe Sound and the rest of the county as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Sell your Stuart, Palm City or Jensen Beach house as-is for cash. Septic, code liens or probate: we review every house case by case across Martin County.',
    stats: [
      { label: 'Median sale price', value: '$444K (3 months to Oct 2026, Redfin)' },
      { label: 'Median days on market', value: '68 days (Redfin)' },
      { label: 'ZIP codes we cover', value: '34994 • 34996 • 34997 • 34990 • 34957 • 33455 • 34956' },
    ],
    sections: [
      {
        heading: 'Where we buy in Martin County',
        paragraphs: [
          'We look at houses and condos anywhere in the county: Stuart, Palm City, Jensen Beach, Hobe Sound, Port Salerno, Indiantown and Sewall\'s Point.',
          'Who handles permits and code cases depends on where the house sits. Stuart, Indiantown, Sewall\'s Point, Jupiter Island and Ocean Breeze are their own municipalities. Palm City, Jensen Beach, Hobe Sound and Port Salerno are unincorporated, so Martin County itself is the government there.',
        ],
      },
      {
        heading: 'Houses that took on water in the November 2026 flooding',
        paragraphs: [
          'In November 2026, floodwater rose as high as 3 feet inside some Jensen Beach homes, and late that month Martin County was included in a federal major disaster declaration that opened FEMA aid to residents. If your house was hit, file your insurance claim and your FEMA application first. The county\'s recovery page lists both, along with temporary housing and repair help.',
          'If the house is in a FEMA flood zone and isn\'t built to today\'s flood elevation, there is a catch. When repairs would cost 50% or more of what the house was worth before the flood, FEMA counts it as substantially damaged, and the county requires it to be brought up to its floodplain rules and the Florida Building Code. That can turn a repair job into a rebuild.',
          'If you are weighing a sale instead of a rebuild, we can look at the house as it is and tell you whether it fits, case by case. Ask your insurer how a sale affects an open claim before you sign anything with anyone, including us.',
        ],
      },
      {
        heading: 'Septic, sewer and Connect to Protect',
        paragraphs: [
          'Martin County is moving homes off septic and onto county sewer through its Connect to Protect program, to cut what reaches the St. Lucie River and the Indian River Lagoon. In neighborhoods getting a grinder system, the county charges $10,000 to connect, or $8,000 if the owner connects within 365 days of the new line being available. In neighborhoods getting a vacuum system, the cost goes on the property tax bill as a special assessment spread over 20 years.',
          'Buyers and their inspectors ask about this, and an old drain field or an assessment nobody mentioned can come up late in a sale. Selling as-is covers the septic system too, and we review each house case by case. The county lets owners pay off a sewer assessment at any time, so a balance can be settled from the sale at closing.',
        ],
      },
      {
        heading: 'Code enforcement liens',
        paragraphs: [
          'In unincorporated Martin County, unpaid code fines become liens on the property, and a title company will not close until they are paid or settled. The county can reduce a lien, but its code sets a floor: no lower than 10% of the total fine or 10% of the property\'s value, whichever is less. The county\'s costs are not reduced at all, and the County Commission approves each reduction. Stuart, Indiantown and Sewall\'s Point handle their own code cases.',
          'We are glad to buy houses with code liens. If you would rather not fix the problem and go through a reduction first, the lien can be paid out of the sale at closing instead of out of your pocket.',
        ],
      },
      {
        heading: 'Inherited houses and probate',
        paragraphs: [
          'Probate for a Martin County house is filed with the Martin County Clerk of Court in Stuart, part of Florida\'s Nineteenth Judicial Circuit. Since July 1, 2026, Florida allows the shorter summary administration process when the estate, minus property that is exempt from creditors, is worth $150,000 or less, or when the person died more than two years ago.',
          'Once the house changes owners it is reassessed at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child, or a dependent who lived in the home. We can agree on a price while probate is still open and close once the person with authority to sell is in place.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'Over the three months to October 2026, the median Martin County home sold for about $444,000 after 68 days on the market, according to Redfin. A year earlier it took 93 days. If your house is in good shape and you can wait two or three months, listing with an agent may get you more.',
          'A cash sale makes sense when a septic problem, a lien or a probate case stands in the way, or when you need a firm closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'My Jensen Beach house flooded in November. Where do I start?',
        answer:
          'With your insurance claim and a FEMA application. The county\'s recovery page lists both, plus temporary housing and repair help. If you later want a cash offer, we can review the house as it is, and you should ask your insurer how a sale affects the claim first.',
      },
      {
        question: 'My house is still on septic. Do I have to connect to sewer before selling to you?',
        answer:
          'No. We review houses as they are, septic included. If the county has already put a sewer assessment on your tax bill, the balance can be paid off from the sale at closing.',
      },
      {
        question: 'Does Martin County\'s lien reduction rule apply in Stuart?',
        answer:
          'No. The 10% floor is in Martin County\'s own code and covers unincorporated areas such as Palm City, Jensen Beach and Hobe Sound. The City of Stuart handles its own code cases.',
      },
      {
        question: 'Where is probate filed for a Martin County house?',
        answer:
          'With the Martin County Clerk of Court in Stuart. Martin County is in Florida\'s Nineteenth Judicial Circuit, along with St. Lucie, Indian River and Okeechobee counties.',
      },
    ],
    sources: [
      { label: 'Martin County: Other government offices (municipalities)', href: 'https://www.martin.fl.us/residents/other-government' },
      { label: 'Martin County: Flood recovery assistance', href: 'https://www.martin.fl.us/recovery-assistance' },
      {
        label: 'WFLX / WPTV: Martin County flood victims can apply for free temporary housing (Nov 27, 2026)',
        href: 'https://www.wflx.com/2026/11/27/martin-county-flood-victims-can-now-apply-free-temporary-housing-through-nonprofit/',
      },
      {
        label: 'Martin County: Hurricane and tropical storm recovery permitting guide',
        href: 'https://www.martin.fl.us/hurricane-and-tropical-storm-recovery-permitting-guide',
      },
      {
        label: '44 CFR 59.1: definition of substantial damage',
        href: 'https://www.ecfr.gov/current/title-44/chapter-I/subchapter-B/part-59/subpart-A/section-59.1',
      },
      { label: 'Martin County: Connect to Protect (septic to sewer)', href: 'https://www.martin.fl.us/ConnecttoProtect' },
      {
        label: 'Martin County Commission file 25-0934: code lien reduction floor (Sec. 1.98.B)',
        href: 'https://martin.legistar.com/LegislationDetail.aspx?ID=7400656&GUID=18D30629-EF1C-460D-984D-FAC670106837&FullText=1',
      },
      { label: 'Martin County Clerk of Court: Probate & Guardianship', href: 'https://www.martinclerk.com/199/Probate-Guardianship' },
      { label: 'Nineteenth Judicial Circuit: Probate & Guardianship Division', href: 'https://www.circuit19.org/probate-guardianship-division/' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Redfin: Martin County housing market', href: 'https://www.redfin.com/county/478/FL/Martin-County/housing-market' },
    ],
  },
};
