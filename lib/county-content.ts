import type { CityContent } from '@/lib/city-content';
import { countyMarketFacts, taxCalendar } from '@/lib/local-facts';

const browardMarket = countyMarketFacts('broward');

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
  'broward-county': {
    reviewed: '2026-12-05',
    lead:
      'Selling a Broward house or condo that needs work, has a lien, or came to you through an estate? We buy as-is, with no fees or commissions charged to you, and you pick the closing date.',
    metaDescription:
      'Selling in Broward? Check taxes, liens, permits and probate with the right office, see local sale times, then get an as-is cash offer with no fees to you.',
    stats: [],
    keyFacts: browardMarket.facts,
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://bcpa.net/recmenu.asp',
        linkLabel: 'Broward County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill on the county\'s tax site. Unpaid taxes can be paid from the sale at closing. In 2026 Broward sold certificates on unpaid taxes starting May 27, so a late bill gets more expensive after that.',
        href: 'https://broward.county-taxes.com/',
        linkLabel: 'Broward County property taxes',
      },
      {
        title: 'Code cases and open permits',
        body: 'Broward has 31 cities, and each runs its own code enforcement and building permits. Ask your city. Broward County handles them itself only in the unincorporated neighborhoods of the Broward Municipal Services District, such as Broadview Park and Roosevelt Gardens.',
        href: 'https://www.broward.org/municipalservicesdistrict',
        linkLabel: 'Broward Municipal Services District',
      },
      {
        title: 'Flood zone',
        body: 'Look up the house on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate',
        body: 'If the owner died, the court decides who can sign the deed. Probate for a Broward house is filed with the Broward County Clerk of Courts, in the 17th Judicial Circuit.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
      {
        title: 'A foreclosure sale date',
        body: 'Broward foreclosure sales are held online by the Clerk of Courts. Look up your case on the Clerk\'s site. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/divisions/circuitcivil',
        linkLabel: 'Broward Clerk: Circuit Civil',
      },
    ],
    datesTitle: 'The Broward property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Your city, not the county, usually holds the key records',
        paragraphs: [
          'Most of Broward is inside one of its 31 cities, and the city is where code cases, code liens and building permits live. Fort Lauderdale, Hollywood, Pembroke Pines and the rest each keep their own. Broward County runs code enforcement and permits only for the Broward Municipal Services District, a handful of unincorporated neighborhoods it governs directly.',
          'This matters when you sell because the title company searches the right city for open permits and liens before it will close. Knowing what that search will turn up saves a surprise in the last week.',
        ],
      },
      {
        heading: 'Condos take longer to sell here',
        paragraphs: [
          'In October 2026 the median Broward condo took 108 days from listing to closing, against 78 days for a house, according to MIAMI REALTORS. More than half of the condos that sold, 452 of 858, were bought with cash.',
          'Older buildings are part of why. Florida requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year they turn 30, and every 10 years after. Repairs it turns up are paid by the owners through the association. Condos can work for us, depending on the building, so tell us where the inspection and any assessment stand.',
        ],
      },
      {
        heading: 'Behind on taxes or the mortgage',
        paragraphs: [
          'Unpaid Broward property taxes don\'t take the house right away. A tax certificate is sold on them in late May, and two years after April 1 of that year the certificate holder can apply for a tax deed, which can send the house to auction. Until then, the taxes and interest can be paid from a sale.',
          'A mortgage foreclosure moves on the court\'s schedule instead. Once the judge sets a sale date, the Clerk auctions the house online. If you want to sell before that, call early. Whether a sale can close in time depends on the date, the payoff and the title, and a foreclosure attorney can tell you your options too.',
        ],
      },
      {
        heading: 'Inherited houses and probate',
        paragraphs: [
          'When a Broward house changes owners, the Property Appraiser removes the old owner\'s exemptions and values it again as of January 1. Adult children who inherit usually lose the parent\'s homestead cap, so the tax bill can rise. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If the house is in good shape, outside the problems above, and you can wait the two to three months a Broward listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, an estate, a condo assessment or a deadline is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'My house is in a Broward city. Who do I ask about open permits or a code lien?',
        answer:
          'The city. Each of Broward\'s 31 cities runs its own building and code departments. Broward County only handles them in the unincorporated Municipal Services District neighborhoods, such as Broadview Park and Roosevelt Gardens.',
      },
      {
        question: 'I missed the March 31 tax deadline. Can I still sell?',
        answer:
          'Yes. Late taxes, and any certificate sold on them, are paid from the sale at closing. The sooner you sell, the less interest builds up.',
      },
      {
        question: 'Do you buy condos in older Broward buildings?',
        answer:
          'Sometimes. It depends on the building, the milestone inspection and any repair assessment. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'There is a foreclosure sale date on my house. Is it too late to sell?',
        answer:
          'Tell us the date right away. Whether a sale can close in time depends on the date, the payoff and the title. A foreclosure attorney can also explain your options.',
      },
    ],
    sources: [
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward County: Municipal Services District', href: 'https://www.broward.org/municipalservicesdistrict' },
      { label: 'Broward County: Building Code Division', href: 'https://www.broward.org/BUILDING' },
      { label: 'Broward County: Urban Planning Services (31 municipalities)', href: 'https://www.broward.org/PLANNING' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'MIAMI REALTORS + RWorld: Broward County townhouses and condos, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Townhouses-and-Condos_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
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
