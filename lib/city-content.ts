import type { ChecklistItem, DateItem, FaqItem, KeyFact, LinkItem, LocalSection, StatItem } from '@/lib/page-types';
import { countyMarketFacts, taxCalendar } from '@/lib/local-facts';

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
  /** "Check these before you sell": the official offices that answer an owner's first questions. */
  checklist?: ChecklistItem[];
  /** Sourced numbers shown under the hero in place of the old stat cards. */
  keyFacts?: KeyFact[];
  keyFactsNote?: string;
  dates?: DateItem[];
  datesTitle?: string;
};

const palmBeachMarket = countyMarketFacts('palm-beach');
const browardMarket = countyMarketFacts('broward');
const stLucieMarket = countyMarketFacts('st-lucie');

export const cityContent: Record<string, CityContent> = {
  'west-palm-beach': {
    reviewed: '2026-12-05',
    lead:
      'Older house that won\'t pass an insurance inspection, a code lien, or an estate to settle? We buy West Palm Beach houses as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Older West Palm Beach homes often stall over insurance inspections, historic-district rules or probate. We buy as-is and close on the date you pick.',
    stats: [
      { label: 'Median sale price', value: '$450K (3 months to Oct 2026, Redfin)' },
      { label: 'Median days on market', value: '94 days (Redfin)' },
      { label: 'ZIP codes we cover', value: '33401 • 33405 • 33406 • 33407 • 33409' },
    ],
    keyFacts: [
      { value: '$450,000', label: 'Median West Palm Beach home sale, 3 months to Oct 2026', source: 'Redfin' },
      { value: '94 days', label: 'Median days on the market in West Palm Beach', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the tax bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City liens and unpaid utility bills',
        body: 'West Palm Beach reports city code liens, utility balances and other money owed on a property through its lien search system. Title companies order this report before closing, so it is worth knowing what it will say.',
        href: 'https://www.wpb.org/Departments/Finance/City-Lien-Search',
        linkLabel: 'West Palm Beach City Lien Search',
      },
      {
        title: 'Open or expired permits',
        body: 'Work started under a permit that was never closed out can hold up a sale. Search the city\'s permit portal by address, or ask the Building Division what is still open.',
        href: 'https://www.wpb.org/Departments/Development-Services/Building-Division/Permits-FAQ',
        linkLabel: 'West Palm Beach permits FAQ',
      },
      {
        title: 'Historic district rules',
        body: 'If the house is in one of the city\'s 18 historic districts, outside changes need city approval first. That matters if you were planning to fix it up before listing.',
        href: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation',
        linkLabel: 'West Palm Beach Historic Preservation',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a West Palm Beach house is filed with the Palm Beach County Clerk. The Clerk also runs foreclosure sales, online and generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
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
          'If your house is in good shape and you can wait the three months or so a West Palm Beach listing takes, listing with an agent may get you more.',
          'A cash sale makes sense when the house will not pass an insurance inspection, when there is a lien or a probate case in the way, or when you need a firm closing date.',
        ],
        linkLine: {
          before: 'If listing sounds like the better route, you can',
          label: 'get a free West Palm Beach home valuation',
          href: 'https://westpalmbeachfloridarealestate.com/sell',
          after: ' and compare it with our cash offer.',
        },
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
      { label: 'City of West Palm Beach: City Lien Search', href: 'https://www.wpb.org/Departments/Finance/City-Lien-Search' },
      { label: 'City of West Palm Beach: Permits FAQ', href: 'https://www.wpb.org/Departments/Development-Services/Building-Division/Permits-FAQ' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County townhouses and condos, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Townhouses-and-Condos_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
    ],
  },
  'fort-lauderdale': {
    reviewed: '2026-12-07',
    lead:
      'Flood-zone repair limits, an older condo building, a code lien or an estate to settle? We buy Fort Lauderdale houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Flood-zone rules, older condo buildings and code liens slow down a lot of Fort Lauderdale sales. We buy as-is for cash and close on your date.',
    stats: [],
    keyFacts: [
      { value: '$599,000', label: 'Median Fort Lauderdale home sale, 3 months to Oct 2026, up 12% on a year earlier', source: 'Redfin' },
      { value: '102 days', label: 'Median days on the market in Fort Lauderdale', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens',
        body: 'Fort Lauderdale reports the money the city claims against a property through its online lien search system, the same report a title company orders before closing. The city\'s code department also handles lien research and payoff requests.',
        href: 'https://www.fortlauderdale.gov/Government/Departments/Finance/Lien-Search',
        linkLabel: 'Fort Lauderdale Lien Search',
      },
      {
        title: 'Open permits and code cases',
        body: 'Anyone can search Fort Lauderdale\'s LauderBuild portal by address, with no account, to see building permits and code cases on a property. Work under a permit that was never closed out can hold up a sale.',
        href: 'https://www.fortlauderdale.gov/Government/Departments/Development-Services/LauderBuild',
        linkLabel: 'Fort Lauderdale LauderBuild',
      },
      {
        title: 'Flood zone',
        body: 'Look up the house on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, and the city\'s 50% rule limits how much can be spent fixing it up.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Fort Lauderdale house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Flood zones and the 50% rule',
        paragraphs: [
          'The City of Fort Lauderdale says many residents live in or near a Special Flood Hazard Area. A buyer using most federally backed mortgages there has to carry flood insurance, which adds to their monthly cost and shrinks what they can offer.',
          'Repairs are capped too. If the work on a house over any two-year period adds up to 50% or more of the building\'s market value, not counting the land, the city treats it as a substantial improvement and the whole house has to meet the flood rules for new construction. On an older, low-lying house, that can turn a remodel into a far bigger job, and some plans stop at the permit desk.',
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
          'A house in good shape and outside the flood rules will usually do better on the open market, if you can wait the three months or so a Fort Lauderdale listing takes.',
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
      { label: 'City of Fort Lauderdale: Lien Search', href: 'https://www.fortlauderdale.gov/Government/Departments/Finance/Lien-Search' },
      { label: 'City of Fort Lauderdale: Community Enhancement administrative services (lien research and payoffs)', href: 'https://www.fortlauderdale.gov/Government/Departments/Community-Services/Community-Enhancement-and-Compliance/Administrative-Services' },
      { label: 'City of Fort Lauderdale: LauderBuild', href: 'https://www.fortlauderdale.gov/Government/Departments/Development-Services/LauderBuild' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'boca-raton': {
    reviewed: '2026-12-07',
    lead:
      'An older condo, a lien search that turned something up, or an estate to settle? We buy Boca Raton houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Boca Raton? See which city searches a title company orders, condo inspection rules and local sale times, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$806,000', label: 'Median Boca Raton home sale, 3 months to Oct 2026, up 6.1% on a year earlier', source: 'Redfin' },
      { value: '72 days', label: 'Median days on the market in Boca Raton, down from 87 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the Property Control Number the city\'s searches ask for.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City bills, assessments and liens',
        body: 'Boca Raton searches its records for unpaid city bills, special assessments and pending or certified liens for $150 per parcel, with no rush service. The request goes in on company letterhead with the projected closing date.',
        href: 'https://www.myboca.us/DocumentCenter/View/38628/Financial-Services-Lien-Search-PDF',
        linkLabel: 'Boca Raton lien search request',
      },
      {
        title: 'Open permits and code violations',
        body: 'The lien search does not cover permits. A separate city search for code violations and open or expired building permits costs $200 per location, and requests are handled in the order they are paid.',
        href: 'https://www.myboca.us/1570/Building-Permit-Code-Violation-Search-In',
        linkLabel: 'Boca Raton permit and code violation search',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Boca Raton home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'Two city searches before a Boca Raton closing',
        paragraphs: [
          'Before a sale closes, the title company usually orders two separate searches from the city. One looks for unpaid city bills, special assessments and liens. The other looks for code violations and open or expired building permits. The city says plainly that the lien search does not review permits, so a clean lien search alone does not mean the house is clear.',
          'An old permit nobody closed out, often for a roof, windows or an addition, can push a closing back while it is finished or closed. When you sell to us, an open permit usually changes our price, not whether we can buy.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'Boca Raton homes are selling faster than a year ago. If yours is in good shape, the searches come back clean and you can wait two to three months, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when an open permit, a lien, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'The lien search came back clean. Does that mean there are no open permits?',
        answer:
          'No. Boca Raton\'s lien search does not review permits. Open or expired permits and code violations come from a separate city search.',
      },
      {
        question: 'There is an open permit from years ago on my house. Can I still sell to you?',
        answer:
          'Usually, yes. We buy with the permit open. Whoever owns the house next has to close it out, so it affects the price, not whether we can buy.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Boca Raton: Financial Services lien search', href: 'https://www.myboca.us/DocumentCenter/View/38628/Financial-Services-Lien-Search-PDF' },
      { label: 'City of Boca Raton: Building permit and code violation search', href: 'https://www.myboca.us/1570/Building-Permit-Code-Violation-Search-In' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Boca Raton housing market', href: 'https://www.redfin.com/city/1903/FL/Boca-Raton/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'boynton-beach': {
    reviewed: '2026-12-07',
    lead:
      'A code lien, a house that needs work, or an estate to settle? We buy Boynton Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Boynton Beach? See how the city lien search and lien reductions work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$335,000', label: 'Median Boynton Beach home sale, 3 months to Oct 2026, up 2.2% on a year earlier', source: 'Redfin' },
      { value: '78 days', label: 'Median days on the market in Boynton Beach, down from 83 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City liens',
        body: 'Boynton Beach reports what the city claims against a property through its online lien search system, the same report a title company orders before closing. The City Clerk\'s office answers questions about a completed search.',
        href: 'https://boynton-beach.org/429/Lien-Search',
        linkLabel: 'Boynton Beach Lien Search',
      },
      {
        title: 'Permit history',
        body: 'The city puts its building permit records online. Look up the address to see what was permitted, and ask the Building Department about any permit that was never closed out, since it can hold up a sale.',
        href: 'https://www.boynton-beach.org/430/Permit-History',
        linkLabel: 'Boynton Beach permit history',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Boynton Beach home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'Code liens and getting one reduced',
        paragraphs: [
          'Unpaid code fines in Boynton Beach become liens, and a title company will not close until they are paid or settled. The city will hear a request to reduce a lien before its Special Magistrate, but only after three things: the owner has the property inspected, the property is in full compliance with an affidavit of compliance issued, and every debt owed to the city, taxes included, is paid. The application costs $200, plus $50 for each additional lien on the property.',
          'That means fixing everything and paying the city first, then waiting for a hearing. We buy houses with code liens as they are. If you would rather not go through the reduction, the lien can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Boynton Beach listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I get a Boynton Beach code lien reduced before I sell?',
        answer:
          'Possibly. The property has to pass a city inspection and be in full compliance, every debt to the city including taxes has to be paid, and the request goes to a Special Magistrate with a $200 fee. Or we can buy with the lien and pay it from the sale.',
      },
      {
        question: 'Do I have to pay my property taxes before the city will reduce a lien?',
        answer:
          'Yes. The city requires the property to be free of all debts owed to it, taxes included, before a lien reduction hearing.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Boynton Beach: Lien Search', href: 'https://boynton-beach.org/429/Lien-Search' },
      { label: 'City of Boynton Beach: Lien Reduction Process', href: 'https://www.boynton-beach.org/845/Lien-Reduction-Process' },
      { label: 'City of Boynton Beach: Permit History', href: 'https://www.boynton-beach.org/430/Permit-History' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Boynton Beach housing market', href: 'https://www.redfin.com/city/2034/FL/Boynton-Beach/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'delray-beach': {
    reviewed: '2026-12-07',
    lead:
      'An old code case, a house that needs work, or an estate to settle? We buy Delray Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Delray Beach? See how the $115 city lien search, code cases and historic district rules work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$495,000', label: 'Median Delray Beach home sale, 3 months to Oct 2026, up 9.9% on a year earlier', source: 'Redfin' },
      { value: '71 days', label: 'Median days on the market in Delray Beach, down from 98 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. You will also need the parcel ID from here to order a city lien search.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City liens and utility balances',
        body: 'Delray Beach sends lien searches to an outside company, Orange Lien Data. Each search costs $115 and needs the full address, the owners\' names and the parcel ID. It covers municipal liens, code enforcement liens and unpaid utility balances.',
        href: 'https://www.delraybeachfl.gov/government/city-departments/city-clerk/municipal-lien-searches',
        linkLabel: 'Delray Beach lien searches',
      },
      {
        title: 'Open code cases',
        body: 'Search the address in the city\'s online code compliance case lookup. An open case can turn into daily fines and then a lien, and the Special Magistrate sets the deadlines for fixing it.',
        href: 'https://www.delraybeachfl.gov/government/city-departments/neighborhood-community-services/code-enforcement',
        linkLabel: 'Delray Beach Code Compliance',
      },
      {
        title: 'Historic district rules',
        body: 'If the house is in one of the city\'s historic districts or is individually designated, exterior changes, a new paint color and any demolition need a Certificate of Appropriateness first. Check the city\'s historic preservation map before you plan repairs to sell.',
        href: 'https://www.delraybeachfl.gov/government/city-departments/development-services/historic-preservation/historic-preservation-regulations',
        linkLabel: 'Delray Beach historic preservation maps',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Delray Beach home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'What the Delray Beach lien search covers',
        paragraphs: [
          'Before closing, a title company orders the city lien search through Orange Lien Data. For $115 it reports municipal liens, code enforcement liens and unpaid utility balances on the property. Anything it turns up has to be paid or settled before the deed can pass to a buyer.',
          'If you already know about a code lien or a water bill you have fallen behind on, tell us at the start. We buy houses with city liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older houses in historic districts',
        paragraphs: [
          'Inside the city\'s historic districts, an owner can do interior work and general maintenance freely. Exterior alterations, additions and paint color changes need a Certificate of Appropriateness, reviewed by city staff or the Historic Preservation Board depending on the work. Demolition always goes to the Board, and cannot happen until a building permit is issued for what replaces it.',
          'That can slow down a fix-up before listing. If the house needs exterior work you do not want to take on, we can make an offer on it as it is.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens, open code cases or unfinished permits, and you can wait the two to three months a Delray Beach listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I find out what the city of Delray Beach says I owe?',
        answer:
          'Order a lien search from Orange Lien Data, the company the city uses. It costs $115 and needs the address, the owners\' names and the parcel ID. It covers city liens, code liens and unpaid utility balances.',
      },
      {
        question: 'My house is in a Delray Beach historic district. Can I still sell it as is?',
        answer:
          'Yes. The district rules apply to exterior changes and demolition, not to a sale. Whoever buys it needs city approval before changing the outside, which is one reason some owners sell as is instead of fixing it up first.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Delray Beach: municipal lien searches', href: 'https://www.delraybeachfl.gov/government/city-departments/city-clerk/municipal-lien-searches' },
      { label: 'City of Delray Beach: Code Compliance', href: 'https://www.delraybeachfl.gov/government/city-departments/neighborhood-community-services/code-enforcement' },
      { label: 'City of Delray Beach: historic preservation FAQ', href: 'https://www.delraybeachfl.gov/government/city-departments/development-services/historic-preservation/frequently-asked-questions' },
      { label: 'City of Delray Beach: historic preservation regulations and maps', href: 'https://www.delraybeachfl.gov/government/city-departments/development-services/historic-preservation/historic-preservation-regulations' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Delray Beach housing market', href: 'https://www.redfin.com/city/4456/FL/Delray-Beach/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'coral-springs': {
    reviewed: '2026-12-07',
    lead:
      'A code lien, unpaid city fees, a house that needs work, or an estate to settle? We buy Coral Springs houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Coral Springs? See what the $75 city lien search covers, how fine reductions work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$640,000', label: 'Median Coral Springs home sale, 3 months to Oct 2026, up 6.6% on a year earlier', source: 'Redfin' },
      { value: '61 days', label: 'Median days on the market in Coral Springs, down from 91 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens and fees',
        body: 'Coral Springs answers a lien inquiry for $75, by email within 10 business days, or $125 for one business day. The reply covers city water and sewer balances, code compliance cases and liens, fire inspection liens, and unpaid landlord, abandoned property and business tax fees.',
        href: 'https://www.coralsprings.gov/files/assets/public/documents/code-compliance/liensearchinquiryform_v2__20210219.pdf',
        linkLabel: 'Coral Springs lien inquiry form',
      },
      {
        title: 'Open or expired permits',
        body: 'Search the address in the city\'s eTRAKiT system. It lists active, closed and expired permits, and an expired permit that was never closed out can hold up a sale.',
        href: 'https://www.coralsprings.gov/Government/Departments/Building/Online-Permitting-eTrakit',
        linkLabel: 'Coral Springs permit records',
      },
      {
        title: 'Flood zone',
        body: 'Look up the house on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Coral Springs house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Coral Springs lien inquiry misses',
        paragraphs: [
          'The city\'s lien inquiry covers what Coral Springs itself bills: water and sewer, code and fire inspection cases, and registration and business tax fees. It does not cover what an HOA or condo association claims, or anything recorded with Broward County. The city tells you to check those with the association and the county\'s public records.',
          'Some parts of the city also get water from a separate district, such as the Coral Springs Improvement District or the North Springs Improvement District, which bill on their own. If your water bill does not come from the city, that balance needs its own check before closing.',
        ],
      },
      {
        heading: 'Getting a code fine reduced',
        paragraphs: [
          'Coral Springs lets the owner ask a magistrate to reduce a code fine, but only once the property complies with every city code. The application costs $300 for each case, has to be signed and mailed or dropped off at City Hall, and the city says the process takes about three to six weeks. Administrative costs cannot be waived.',
          'If the fine is reduced, the magistrate usually gives one to six months to pay it. Miss that date and the lien goes back to the full amount. Once it is paid, the city records the release with the Broward Clerk, which takes about seven to ten business days. If you would rather not go through this, we buy houses with code liens as they are, and the lien can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two months or so a Coral Springs listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I find out what the city of Coral Springs says I owe?',
        answer:
          'Send the city\'s lien inquiry form with a $75 check for a reply within 10 business days, or $125 for one business day. It covers city water and sewer, code and fire cases and liens, and unpaid city fees. HOA, condo and county records are separate.',
      },
      {
        question: 'Can I get a Coral Springs code fine reduced before I sell?',
        answer:
          'Possibly. The property has to comply with all city codes first, and each case needs its own $300 application. A magistrate decides, and a reduced amount not paid on time goes back to the full lien. Or we can buy with the lien and pay it from the sale.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Coral Springs: lien inquiry form', href: 'https://www.coralsprings.gov/files/assets/public/documents/code-compliance/liensearchinquiryform_v2__20210219.pdf' },
      { label: 'City of Coral Springs: Revenue Manual 2025 (lien search fees)', href: 'https://www.coralsprings.gov/files/assets/public/v/2/documents/budget-amp-strategy/revenue-manual-2025.pdf' },
      { label: 'City of Coral Springs: Reduction of Fine process FAQs', href: 'https://www.coralsprings.gov/Government/Departments/Code-Compliance/Code-Process/Reduction-of-Fine-Process' },
      { label: 'City of Coral Springs: online permitting (eTRAKiT)', href: 'https://www.coralsprings.gov/Government/Departments/Building/Online-Permitting-eTrakit' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Coral Springs housing market', href: 'https://www.redfin.com/city/3744/FL/Coral-Springs/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'hollywood': {
    reviewed: '2026-12-07',
    lead:
      'A city lien, an old code case, a house that needs work, or an estate to settle? We buy Hollywood houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Hollywood, FL? See how city liens, interest and lien settlements work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$460,000', label: 'Median Hollywood home sale, 3 months to Oct 2026, down 3.2% on a year earlier', source: 'Redfin' },
      { value: '96 days', label: 'Median days on the market in Hollywood, down from 109 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens',
        body: 'Hollywood can lien a property for unpaid fines, fees or charges. Most city liens add interest every day at Florida\'s statutory rate, and paying one off also costs a $40 fee to remove it from the county records. The city\'s Customer Service line handles lien search requests.',
        href: 'https://www.hollywoodfl.org/220/Liens',
        linkLabel: 'Hollywood Liens',
      },
      {
        title: 'Open code cases',
        body: 'Search the address in the city\'s online code violation search to see whether a case is open and whether a lien has been recorded. A code lien is a daily fine, so it keeps growing until the violation is fixed.',
        href: 'https://www.hollywoodfl.org/220/Liens',
        linkLabel: 'Hollywood Liens page, with the violation search link',
      },
      {
        title: 'Open permits',
        body: 'Hollywood keeps building permits in its Accela Citizen Access system. Look up the address for any permit that was never closed out, since an open permit can hold up a sale.',
        href: 'https://www.hollywoodfl.org/469/Building-Permit',
        linkLabel: 'Hollywood building permits',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Hollywood house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Settling a Hollywood code lien',
        paragraphs: [
          'Hollywood lets owners apply for a lien settlement, a reduction or release of a qualifying lien. The application goes to the city\'s Treasury Services by email, with proof that the property meets code, building and fire requirements. The city says it reviews an application in about five business days.',
          'Every settlement is then ratified by the Special Magistrate, which the city calls a formality you do not have to attend. After that, the release is sent to Broward County for recording. If you would rather not go through this, we buy houses with code liens as they are, and the lien can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Why waiting on a lien costs money',
        paragraphs: [
          'Most Hollywood liens add interest every day at Florida\'s statutory interest rate. Code enforcement liens work differently: they are daily fines that keep adding up until the violation is fixed.',
          'Either way, the amount on the payoff letter grows the longer the house sits. Get the current figure before you plan a sale, and fix what you can so a code fine stops running.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the three months or so a Hollywood listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I get a Hollywood code lien reduced before I sell?',
        answer:
          'Possibly. Apply for a lien settlement with proof the property meets code, building and fire requirements. The city says it responds in about five business days, and a Special Magistrate ratifies the settlement without you attending. Or we can buy with the lien and pay it from the sale.',
      },
      {
        question: 'Does a Hollywood lien keep growing?',
        answer:
          'Yes. Most city liens add interest daily at Florida\'s statutory rate, and code liens are daily fines that run until the violation is fixed. Paying a lien off also includes a $40 fee to remove it from county records.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Hollywood: Liens', href: 'https://www.hollywoodfl.org/220/Liens' },
      { label: 'City of Hollywood: lien settlement application', href: 'https://www.hollywoodfl.org/DocumentCenter/View/28092/LIEN-SETTLEMENT-APPLICATION' },
      { label: 'City of Hollywood: Code Compliance', href: 'https://www.hollywoodfl.org/383/Code-Compliance' },
      { label: 'City of Hollywood: building permits', href: 'https://www.hollywoodfl.org/469/Building-Permit' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Hollywood housing market', href: 'https://www.redfin.com/city/8176/FL/Hollywood/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'pompano-beach': {
    reviewed: '2026-12-07',
    lead:
      'A code lien, an open permit, a house that needs work, or an estate to settle? We buy Pompano Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Pompano Beach? See what the city lien search covers, how relief from code fines works, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$366,000', label: 'Median Pompano Beach home sale, 3 months to Oct 2026, down 2.4% on a year earlier', source: 'Redfin' },
      { value: '105 days', label: 'Median days on the market in Pompano Beach, down from 119 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens and open permits',
        body: 'Pompano Beach takes lien search requests through an online form. The result lists code enforcement liens and fines, nuisance abatement, unsafe structure cases, open permits, alarm billing and other special assessments on the property, as of the day the search is done.',
        href: 'https://www.pompanobeachfl.gov/government/building-inspections/lien-search-request',
        linkLabel: 'Pompano Beach Lien Search Request',
      },
      {
        title: 'Open code cases',
        body: 'Look up the property\'s code compliance cases by case number, address or owner name. An open case can turn into daily fines and then a lien.',
        href: 'https://www.pompanobeachfl.gov/government/code-compliance/search-code-compliance-cases',
        linkLabel: 'Pompano Beach code compliance cases',
      },
      {
        title: 'Flood zone',
        body: 'Look up the house on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Pompano Beach house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Getting relief from a Pompano Beach code lien',
        paragraphs: [
          'Pompano Beach lets an owner apply to the Special Magistrate for relief from code fines and liens. The city will not process the application until every property that owner has in Pompano Beach is documented as being in compliance, not just the one being sold. It also will not process one on a property the City Attorney\'s Office is foreclosing on, without that office\'s written consent.',
          'City staff review the application and call or email with a recommended settlement. If you accept it, you do not have to attend the hearing. If you do not, you argue your case to the Special Magistrate, who sets the amount and the deadline. Any relief depends on paying that amount in time, along with any other special assessment liens the city has on property you own. The city\'s form says a recorded release follows about two to three weeks after payment.',
          'If you would rather not go through this, we buy houses with code liens as they are, and the lien can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the three to four months a Pompano Beach listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'What does a Pompano Beach lien search show?',
        answer:
          'Code enforcement liens and fines, nuisance abatement, unsafe structure cases, open permits, alarm billing and other special assessments on the property. It reflects the property on the day the search is done, so a new violation or permit after that will not show.',
      },
      {
        question: 'Can I get a Pompano Beach code lien reduced before I sell?',
        answer:
          'Possibly, through an application for relief to the Special Magistrate. Every property you own in the city has to be in compliance first, and any reduction only holds if you pay it by the deadline. Or we can buy with the lien and pay it from the sale.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Pompano Beach: Lien Search Request', href: 'https://www.pompanobeachfl.gov/government/building-inspections/lien-search-request' },
      { label: 'City of Pompano Beach: Application for Relief and filing guidelines', href: 'https://cdn.pompanobeachfl.gov/city/pages/code_compliance/Application%20For%20Relief.pdf' },
      { label: 'City of Pompano Beach: Search Code Compliance Cases', href: 'https://www.pompanobeachfl.gov/government/code-compliance/search-code-compliance-cases' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Pompano Beach housing market', href: 'https://www.redfin.com/city/15042/FL/Pompano-Beach/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'pembroke-pines': {
    reviewed: '2026-12-07',
    lead:
      'A city lien, an old housing assistance loan, a house that needs work, or an estate to settle? We buy Pembroke Pines houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Pembroke Pines? See what the $100 city lien search covers and what it leaves out, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$450,000', label: 'Median Pembroke Pines home sale, 3 months to Oct 2026, down 13.5% on a year earlier', source: 'Redfin' },
      { value: '72 days', label: 'Median days on the market in Pembroke Pines, down from 86 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens',
        body: 'For $100, Pembroke Pines searches its records for utility liens, code enforcement liens, S.H.I.P. housing assistance loans and special assessments on a property. You can order it online or with a paper form.',
        href: 'https://www.ppines.com/236/Lien-Search',
        linkLabel: 'Pembroke Pines Lien Search',
      },
      {
        title: 'Open permits',
        body: 'The city lien search does not cover open building permits. Ask the Building Department for an open permit search separately, since a permit that was never closed out can hold up a sale.',
        href: 'https://www.ppines.com/164/Building-Department',
        linkLabel: 'Pembroke Pines Building Department',
      },
      {
        title: 'Code violations not yet liens',
        body: 'An open code violation will not show on the lien search until it becomes a lien. Ask Code Compliance about any active case, or request the property\'s code history as a public record.',
        href: 'https://www.ppines.com/176/Code-Compliance',
        linkLabel: 'Pembroke Pines Code Compliance',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Pembroke Pines house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Pembroke Pines lien search leaves out',
        paragraphs: [
          'The city\'s $100 search covers four kinds of city liens: utility, code enforcement, S.H.I.P. and special assessments. It does not cover open building permits, code violations that have not yet become liens, or anything Broward County has recorded against the property. The city tells you to check each of those separately.',
          'A S.H.I.P. lien comes from the State Housing Initiatives Partnership program, which funds local help with buying or fixing up a home. If you or a past owner got that help, the loan can show up as a lien, so ask the city what it takes to clear it before you set a price.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Pembroke Pines listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'What does the Pembroke Pines lien search cover?',
        answer:
          'Utility liens, code enforcement liens, S.H.I.P. housing assistance liens and special assessments. It costs $100. It does not cover open permits, code violations that are not yet liens, or Broward County liens.',
      },
      {
        question: 'I got help from the city to buy or fix my home. Does that affect a sale?',
        answer:
          'It can. Help through the S.H.I.P. program can be recorded as a lien on the home. Ask the city what it takes to clear it before you agree on a price, and tell us about it up front.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Pembroke Pines: Lien Search (Finance Department)', href: 'https://www.ppines.com/236/Lien-Search' },
      { label: 'City of Pembroke Pines: Lien Search ($100 fee)', href: 'https://www.ppines.com/143/Lien-Search' },
      { label: 'City of Pembroke Pines: Code Compliance', href: 'https://www.ppines.com/176/Code-Compliance' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Pembroke Pines housing market', href: 'https://www.redfin.com/city/14437/FL/Pembroke-Pines/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'plantation': {
    reviewed: '2026-12-07',
    lead:
      'A city lien, a mowing or sidewalk bill, a house that needs work, or an estate to settle? We buy Plantation houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Plantation, FL? See what the $52.50 city lien search covers, how HOA rules differ from city code, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$500,000', label: 'Median Plantation home sale, 3 months to Oct 2026, down 7.0% on a year earlier', source: 'Redfin' },
      { value: '78 days', label: 'Median days on the market in Plantation, down from 87 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens',
        body: 'Plantation charges $52.50 per folio number for a lien search, answered in 5 to 7 business days, or $125 for two-day service. Send the folio number from your tax bill, the address and the owner\'s name by email or mail.',
        href: 'https://www.plantation.org/i-want-to/pay/lien-searches',
        linkLabel: 'Plantation Lien Search',
      },
      {
        title: 'HOA and deed restrictions',
        body: 'If your home is under an HOA or condo association, its rules can be stricter than city code. The city does not enforce those rules, so check what the association says is owed or open before you sell.',
        href: 'https://www.plantation.org/government/departments/code-enforcement',
        linkLabel: 'Plantation Code Enforcement',
      },
      {
        title: 'Flood zone',
        body: 'Look up the house on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Plantation house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What shows up on a Plantation lien search',
        paragraphs: [
          'The city\'s search shows only liens Plantation itself has placed. Its examples are code enforcement, lot mowing, State Housing Initiatives Partnership (S.H.I.P.) assistance, sidewalk repair, special assessments, unsafe structures and unpaid water and sewer bills.',
          'Some of these are easy to forget, like a mowing or sidewalk bill the city paid for and charged back to the property. Once everything is paid, the city prepares a release of lien and records it with Broward County. If you would rather not clear them first, we buy houses with city liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Plantation listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a Plantation lien search and how long does it take?',
        answer:
          '$52.50 per folio number, with results in 5 to 7 business days, or $125 for two-day service. It shows only liens the City of Plantation has placed, not county or association liens.',
      },
      {
        question: 'Does the city enforce my HOA\'s rules?',
        answer:
          'No. Plantation says HOA, condo and deed restrictions can be stricter than city code, but the city does not enforce them. Check with the association for anything it says is owed or open.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Plantation: Lien Search', href: 'https://www.plantation.org/i-want-to/pay/lien-searches' },
      { label: 'City of Plantation: Code Enforcement', href: 'https://www.plantation.org/government/departments/code-enforcement' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Plantation housing market', href: 'https://www.redfin.com/city/14883/FL/Plantation/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'palm-beach-gardens': {
    reviewed: '2026-12-07',
    lead:
      'A code fine, a house that needs work, a property in an annexed area, or an estate to settle? We buy Palm Beach Gardens houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Palm Beach Gardens? See how code fine reductions work, when a county lien search also applies, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$729,000', label: 'Median Palm Beach Gardens home sale, 3 months to Oct 2026, down 1.4% on a year earlier', source: 'Redfin' },
      { value: '78 days', label: 'Median days on the market in Palm Beach Gardens, down from 102 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'Code fines',
        body: 'An open Palm Beach Gardens code case can run up daily fines. The city will only consider reducing them once every property you own in the city is in full compliance.',
        href: 'https://www.pbgfl.gov/1124/Fine-Reduction-Hearing-Request',
        linkLabel: 'Palm Beach Gardens fine reduction',
      },
      {
        title: 'County search for annexed areas',
        body: 'If your neighborhood was annexed into the city from unincorporated Palm Beach County, an older county fine, lien, open permit or code case may still be on file. The county\'s search costs $63, or $94 rushed, and the county suggests checking your annexation date first.',
        href: 'https://discover.pbc.gov/pzb/administration/Pages/Search-Services-Administration.aspx',
        linkLabel: 'Palm Beach County PZB search services',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Palm Beach Gardens home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'Asking to reduce a Palm Beach Gardens code fine',
        paragraphs: [
          'Only the legal owner of record can apply, and each code case needs its own application, signed in front of a notary. It has to reach the city at least 10 business days before the next Code Compliance Special Magistrate hearing, and you name the amount you are asking to pay. You get a chance to speak to the Special Magistrate about it.',
          'The city will not consider a reduction until every property you own within city limits is in full compliance. If you are claiming medical or financial hardship, the city asks for proof, such as a doctor\'s statement or income records. If you would rather not go through this, we buy houses with code fines and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Palm Beach Gardens listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I get a Palm Beach Gardens code fine reduced before I sell?',
        answer:
          'Possibly. Every property you own in the city has to be in full compliance first. Then the legal owner files a notarized application for each case at least 10 business days before the Special Magistrate hearing. Or we can buy with the fine and pay it from the sale.',
      },
      {
        question: 'My neighborhood used to be unincorporated county. Do I need a county lien search?',
        answer:
          'It can be worth it. Palm Beach County\'s PZB search covers areas annexed into a city from the county, and shows county fines, liens, open permits and code cases. It costs $63, or $94 rushed.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Palm Beach Gardens: Fine Reduction Application', href: 'https://www.pbgfl.gov/1124/Fine-Reduction-Hearing-Request' },
      { label: 'City of Palm Beach Gardens: Code Compliance Fine Reduction Application form', href: 'https://www.pbgfl.gov/DocumentCenter/View/22725' },
      { label: 'Palm Beach County PZB: fine/lien, open permit and code violation searches', href: 'https://discover.pbc.gov/pzb/administration/Pages/Search-Services-Administration.aspx' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Palm Beach Gardens housing market', href: 'https://www.redfin.com/city/14007/FL/Palm-Beach-Gardens/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  jupiter: {
    reviewed: '2026-12-07',
    lead:
      'A code lien, a water or sewer bill, a house that needs work, or an estate to settle? We buy Jupiter houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Jupiter? See what the town\'s free lien search covers, where water and sewer liens are checked, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$652,000', label: 'Median Jupiter home sale, 3 months to Oct 2026, up 6.9% on a year earlier', source: 'Redfin' },
      { value: '58 days', label: 'Median days on the market in Jupiter, down from 84 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'Code violations and code liens',
        body: 'The Town of Jupiter runs code violation and lien searches through JupConnect. There is currently no fee, and the town asks you to allow 5 to 7 business days for an answer.',
        href: 'https://www.jupiter.fl.us/1934/Instructions-for-Code-Violation-Lien-Sea',
        linkLabel: 'Jupiter code violation and lien search',
      },
      {
        title: 'Water and sewer liens',
        body: 'The code search does not cover these. Water liens are checked with Jupiter Utilities, and sewer liens with the Loxahatchee River District, which is a separate agency. Open permits are a third call, to the town\'s Building Department.',
        href: 'https://www.jupiter.fl.us/1566/Requesting-a-Utilities-Lien-Search',
        linkLabel: 'Jupiter Utilities lien search',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Jupiter home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'How a Jupiter code case becomes a lien',
        paragraphs: [
          'A violation notice usually gives 15 days to fix the problem. If it is not fixed, the case goes before the town\'s Special Magistrate, who can give more time and then fine up to $1,000 a day while the property stays in violation. A repeat violator can be fined up to $5,000 a day, and a violation that cannot be undone can bring a one-time fine of up to $15,000.',
          'If the violation is still there when the extra time runs out, the town records a lien in the Palm Beach County public records. It can stay in effect for 20 years, and on a property that is not homesteaded the town can start foreclosure. The Special Magistrate also hears requests to reduce fines. If you would rather not wait for a hearing, we buy houses with code liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Three places to check before a Jupiter closing',
        paragraphs: [
          'A clean code search from the town does not mean the property is clear. Water service in Jupiter is billed by Jupiter Utilities, and sewer service by the Loxahatchee River District, and each keeps its own liens. Open permits are tracked by the town\'s Building Department.',
          'A title company will usually check all of these before closing. If you know of an unpaid bill or an old permit that was never closed, tell us up front. It does not stop us from making an offer.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the couple of months a Jupiter listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I find out if there is a code lien on my Jupiter house?',
        answer:
          'Request a code violation and lien search from the Town of Jupiter through JupConnect. There is currently no fee, and the town asks you to allow 5 to 7 business days.',
      },
      {
        question: 'Does the town\'s lien search include my water and sewer bills?',
        answer:
          'No. Water liens are checked with Jupiter Utilities, and sewer liens with the Loxahatchee River District. Open permits are checked with the town\'s Building Department.',
      },
      {
        question: 'Can you buy my Jupiter house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first. Tell us what the town has told you and we will factor it into the offer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'Town of Jupiter: Instructions for Code Violation & Lien Search', href: 'https://www.jupiter.fl.us/1934/Instructions-for-Code-Violation-Lien-Sea' },
      { label: 'Town of Jupiter: Violation Procedure', href: 'https://www.jupiter.fl.us/773/Violation-Procedure' },
      { label: 'Town of Jupiter: Code Special Magistrate', href: 'https://www.jupiter.fl.us/116/Code-Special-Magistrate-Citation-Informa' },
      { label: 'Loxahatchee River District', href: 'https://loxahatcheeriver.org/' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Jupiter housing market', href: 'https://www.redfin.com/city/9126/FL/Jupiter/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'lake-worth-beach': {
    reviewed: '2026-12-07',
    lead:
      'An older house that needs work, an unpaid utility balance, a vacant property, or an estate to settle? We buy Lake Worth Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Lake Worth Beach? See what the city\'s lien search covers and costs, the vacant property and historic district rules, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$405,000', label: 'Median home sale in Redfin\'s Lake Worth market, 3 months to Oct 2026, down 3.4% on a year earlier', source: 'Redfin' },
      { value: '83 days', label: 'Median days on the market there, down from 97 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the folio number you need for the city\'s lien search.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City liens, utility balances and open permits',
        body: 'One request to the City Clerk covers special assessment liens, code liens, unpaid utility balances and open building permits. It costs $135 per folio, or $260 for results within 2 days, and normally takes 7 to 10 business days.',
        href: 'https://lakeworthbeachfl.gov/government/city-clerk/lien-search',
        linkLabel: 'Lake Worth Beach lien search',
      },
      {
        title: 'Vacant property registration',
        body: 'The city requires owners to register a property that is vacant, has no active utility account, or is in mortgage foreclosure. If an inherited house is sitting empty, check whether it needs to be registered.',
        href: 'https://lakeworthbeachfl.gov/community-sustainability/vacant-property-registration',
        linkLabel: 'Lake Worth Beach vacant property registration',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Lake Worth Beach home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'Ordering a Lake Worth Beach lien search',
        paragraphs: [
          'The City Clerk\'s search covers special assessment liens, code enforcement liens, unpaid utility balances and open building permits in one report. Send the property\'s folio number, legal description and street address with a check for $135 per folio to the City Clerk\'s Office at 7 North Dixie Highway. Results come by email, usually in 7 to 10 business days, or within 2 days for $260.',
          'The city also provides utilities to some properties outside its limits. For those, the search costs $95 per folio, or $180 rushed. If you would rather not wait on the search, we buy houses with liens and open balances as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Historic districts and older houses',
        paragraphs: [
          'Lake Worth Beach has six historic districts and four individual landmarks. In a historic district, exterior changes may need a Certificate of Appropriateness from the city before work starts, and the city says that still applies to some projects that Florida law no longer requires a building permit for.',
          'That matters if you were planning to fix up an older house before listing it. We buy houses in historic districts as they are, so the repairs and the approvals become the next owner\'s job.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Lake Worth Beach listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Lake Worth Beach?',
        answer:
          '$135 per folio from the City Clerk, or $260 for results within 2 days. It covers special assessment liens, code liens, unpaid utility balances and open building permits.',
      },
      {
        question: 'Do I have to register my parent\'s empty house with the city?',
        answer:
          'Possibly. Lake Worth Beach requires registration for properties that are vacant, have no active utility account, or are in mortgage foreclosure. Check the city\'s vacant property registration page.',
      },
      {
        question: 'Can you buy a house in a historic district that needs work?',
        answer:
          'Yes. We buy as is, so you do not need to get a Certificate of Appropriateness or make repairs before you sell.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Lake Worth Beach: Lien Search', href: 'https://lakeworthbeachfl.gov/government/city-clerk/lien-search' },
      { label: 'City of Lake Worth Beach: Vacant Property Registration', href: 'https://lakeworthbeachfl.gov/community-sustainability/vacant-property-registration' },
      { label: 'City of Lake Worth Beach: Historic Preservation', href: 'https://lakeworthbeachfl.gov/community-sustainability/historic-preservation' },
      { label: 'City of Lake Worth Beach: Code Compliance', href: 'https://lakeworthbeachfl.gov/community-sustainability/code-compliance' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Lake Worth housing market', href: 'https://www.redfin.com/city/9913/FL/Lake-Worth/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  miramar: {
    reviewed: '2026-12-07',
    lead:
      'A city lien, an unpaid water bill, a code case, a house that needs work, or an estate to settle? We buy Miramar houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Miramar? See what the city\'s $105 lien search covers and leaves out, how code liens get released, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$545,000', label: 'Median Miramar home sale, 3 months to Oct 2026, down 3.6% on a year earlier', source: 'Redfin' },
      { value: '78 days', label: 'Median days on the market in Miramar, down from 83 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens and water bills',
        body: 'For $105 per address, Miramar checks property liens, delinquent account balances, water and sewer balances and special assessments. Mail the city\'s form with a check, and allow 3 to 5 business days.',
        href: 'https://www.miramarfl.gov/Departments/Financial-Services/Lien-Search',
        linkLabel: 'Miramar Lien Search',
      },
      {
        title: 'Open permits and code cases',
        body: 'The city says its lien search is not complete without two more checks: open building permits with the Building Department, and open code violations with Code Compliance.',
        href: 'https://www.miramarfl.gov/Departments/Police/About-Us/Code-Compliance/Code-Compliance-Commonly-Asked-Questions',
        linkLabel: 'Miramar Code Compliance',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Miramar house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Miramar lien search covers, and what it leaves out',
        paragraphs: [
          'The city\'s search checks property liens, delinquent account balances, water and sewer balances and special assessments. Send the completed Lien Request Form with a $105 check to the city\'s Lien Inquiry Processing office at 2300 Civic Center Place. An updated balance is free within 60 days of the request.',
          'The city says the search is incomplete without asking the Building Department about open permits and Code Compliance about open violations, and that Broward County may have its own encumbrances on the property. If you know of a permit that was never closed or an open code case, tell us up front. It does not stop us from making an offer.',
        ],
      },
      {
        heading: 'Getting a Miramar code lien released',
        paragraphs: [
          'When a violation is not fixed, the case goes before a Special Magistrate, who decides whether the property is in violation and sets a deadline to fix it. After that, fines can add up daily and a lien can be filed against the property.',
          'The city\'s answer on releasing a lien is simple: once the property is in compliance, the fines can be reduced and the lien, if there is one, released. If fixing the violation is what you cannot afford, we buy houses with open code cases and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Miramar listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Miramar?',
        answer:
          '$105 per address, paid by check to the City of Miramar, with 3 to 5 business days to process. It covers property liens, delinquent balances, water and sewer balances and special assessments, but not open permits or open code violations.',
      },
      {
        question: 'How do I get a Miramar code lien released?',
        answer:
          'Bring the property into compliance first. The city says that once it is in compliance, the fines can be reduced and the lien released. Or we can buy with the lien and pay it from the sale.',
      },
      {
        question: 'My condo building is over 30 years old. Can you still buy my unit?',
        answer:
          'Sometimes. It depends on where the milestone inspection and any repair assessment stand. Send us what the association has told you and we will give you a straight answer.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Miramar: Lien Search', href: 'https://www.miramarfl.gov/Departments/Financial-Services/Lien-Search' },
      { label: 'City of Miramar: Code Compliance Commonly Asked Questions', href: 'https://www.miramarfl.gov/Departments/Police/About-Us/Code-Compliance/Code-Compliance-Commonly-Asked-Questions' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'Redfin: Miramar housing market', href: 'https://www.redfin.com/city/11720/FL/Miramar/housing-market' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
    ],
  },
  'riviera-beach': {
    reviewed: '2026-12-10',
    lead:
      'A code case, an unpaid utility bill, a rental you are done with, or an estate to settle? We buy Riviera Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Riviera Beach? See what the city\'s $150 lien search covers and leaves out, how code fines work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$408,000', label: 'Median Riviera Beach home sale, 3 months to Nov 2026, up 0.8% on a year earlier', source: 'Redfin' },
      { value: '87 days', label: 'Median days on the market in Riviera Beach, down from 115 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City utility and lot cleaning liens',
        body: 'The city\'s lien search costs $150 per property control number, paid in advance. Its report covers utility and lot cleaning liens only.',
        href: 'https://www.rivierabch.com/clerk/Lien-Search',
        linkLabel: 'Riviera Beach Lien Search',
      },
      {
        title: 'Code enforcement liens',
        body: 'Code liens are not in that report. The city asks you to send your lien search receipt to the City Clerk to get code compliance information.',
        href: 'https://www.rivierabch.com/Code-Enforcement',
        linkLabel: 'Riviera Beach Code Enforcement',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Riviera Beach home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'What the Riviera Beach lien search leaves out',
        paragraphs: [
          'The city\'s lien search report covers utility and lot cleaning liens only. Code enforcement liens are a separate request to the City Clerk, so a clean report alone does not mean the property is clear.',
          'If you know of an open code case or an unpaid bill, tell us up front. It does not stop us from making an offer, and city liens can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'How Riviera Beach code fines add up',
        paragraphs: [
          'Special Magistrate hearings are held on the third Tuesday of each month, except December. The Special Magistrate can fine up to $250 a day per violation, or up to $500 a day for a repeat violation.',
          'If the city fixes a problem itself, the owner is billed for the work plus an administrative fee, and an unpaid bill is recorded as a lien. Landlords who renew the city\'s rental certificate of use each year must swear the property is free of city water liens and code violations, so an open case can also hold up a rental.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Riviera Beach listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Riviera Beach?',
        answer:
          '$150 per property control number, paid in advance. It covers utility and lot cleaning liens only. Code enforcement information is a separate request to the City Clerk.',
      },
      {
        question: 'How high can Riviera Beach code fines go?',
        answer:
          'The Special Magistrate can fine up to $250 a day per violation, or up to $500 a day for a repeat violation, until the problem is fixed.',
      },
      {
        question: 'Can you buy my Riviera Beach house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Riviera Beach: Lien Search (City Clerk)', href: 'https://www.rivierabch.com/clerk/Lien-Search' },
      { label: 'City of Riviera Beach: Lien Search (Finance)', href: 'https://www.rivierabch.com/finance-dep/Lien-Search' },
      { label: 'City of Riviera Beach: Code Enforcement', href: 'https://www.rivierabch.com/Code-Enforcement' },
      { label: 'City of Riviera Beach: Code Enforcement homeowners guide', href: 'https://rivierabch.com/filestorage/24577/24610/24618/CodeEnforcement_HomeOwnersGuide(Web_Version).pdf' },
      { label: 'City of Riviera Beach: rental certificate of use renewal affidavit', href: 'https://www.rivierabch.com/filestorage/24577/24756/24776/24778/RENTAL_RENEWAL_AFFIDAVIT_FINAL.pdf' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Riviera Beach housing market', href: 'https://www.redfin.com/city/15696/FL/Riviera-Beach/housing-market' },
    ],
  },
  wellington: {
    reviewed: '2026-12-10',
    lead:
      'A code lien, a house that needs work, an HOA issue, or an estate to settle? We buy Wellington houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Wellington? See why the village\'s Property Assessment Form matters at closing, how code liens can reach your other properties, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$699,000', label: 'Median Wellington home sale, 3 months to Nov 2026, up 3.9% on a year earlier', source: 'Redfin' },
      { value: '76 days', label: 'Median days on the market in Wellington, down from 97 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'Property Assessment Form',
        body: 'Wellington asks for a Property Assessment Form before a sale. Skipping it can delay closing, or leave the seller\'s unpaid balances to pass to the buyer or end up as a lien on the property.',
        href: 'https://www.wellingtonfl.gov/407/Property-Assessment-Form-Lien-Search',
        linkLabel: 'Wellington Property Assessment Form',
      },
      {
        title: 'Code cases and liens',
        body: 'An uncorrected violation can go to the Special Magistrate, who can fine up to $250 for each day it continues. Unpaid fines are filed as a lien.',
        href: 'https://www.wellingtonfl.gov/360/If-You-Received-a-Code-Violation',
        linkLabel: 'Wellington code violations',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Wellington home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'How a Wellington code lien can follow you',
        paragraphs: [
          'The village says its Special Magistrate can fine up to $250 for each day a violation continues, and hearing costs are usually at least $175 and have run as high as $600. Unpaid fines are filed as a lien.',
          'That lien attaches to every property the owner has in Palm Beach County, not only the one with the violation. Except for homestead property, Florida law lets an unpaid code lien be foreclosed after three months. We buy houses with open code cases and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Vacant and foreclosure registration',
        paragraphs: [
          'Wellington runs a foreclosure and vacant property registration, with a $150 fee. If a house is sitting empty or in foreclosure, check where it stands before you list it.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Wellington listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'What is Wellington\'s Property Assessment Form?',
        answer:
          'It is the village\'s lien search for a sale. Wellington says skipping it can delay closing or leave the seller\'s unpaid balances to pass to the buyer or end up as a lien.',
      },
      {
        question: 'Can a code lien on one house affect my other property?',
        answer:
          'In Wellington, yes. The village says a code lien attaches to all properties the owner has in Palm Beach County.',
      },
      {
        question: 'Can you buy my Wellington house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'Village of Wellington: Property Assessment Form (Lien Search)', href: 'https://www.wellingtonfl.gov/407/Property-Assessment-Form-Lien-Search' },
      { label: 'Village of Wellington: Code compliance FAQ', href: 'https://www.wellingtonfl.gov/faq.aspx?TID=21' },
      { label: 'Village of Wellington: If you received a code violation', href: 'https://www.wellingtonfl.gov/360/If-You-Received-a-Code-Violation' },
      { label: 'Village of Wellington: Foreclosure and vacant property information', href: 'https://www.wellingtonfl.gov/2119/Foreclosure-Vacant-Property-Information' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Wellington housing market', href: 'https://www.redfin.com/city/19199/FL/Wellington/housing-market' },
    ],
  },
  'royal-palm-beach': {
    reviewed: '2026-12-10',
    lead:
      'A code fine, a house that needs work, a property in foreclosure, or an estate to settle? We buy Royal Palm Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Royal Palm Beach? See the village\'s lien search fee, how a code case turns into a recorded lien, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$475,000', label: 'Median Royal Palm Beach home sale, 3 months to Nov 2026, down 1.6% on a year earlier', source: 'Redfin' },
      { value: '77 days', label: 'Median days on the market in Royal Palm Beach, down from 78 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'Village liens',
        body: 'The village\'s fee schedule lists a standard lien search at $75, with results in 3 to 5 business days.',
        href: 'https://www.royalpalmbeachfl.gov/DocumentCenter/View/913/Schedule-of-Fees-and-Charges-2-2025',
        linkLabel: 'Royal Palm Beach fee schedule',
      },
      {
        title: 'Code cases',
        body: 'A code case starts with a Friendly Reminder that gives 10 days to fix the problem. If it is not fixed, it goes to the Special Magistrate.',
        href: 'https://royalpalmbeachfl.gov/356/Code-Enforcement-Process',
        linkLabel: 'Royal Palm Beach code enforcement process',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Royal Palm Beach home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'How a Royal Palm Beach code case becomes a lien',
        paragraphs: [
          'The village sends a Friendly Reminder with 10 days to fix a violation. If it is still there, the Special Magistrate holds a violation hearing and decides how much of a fine, if any, to set. Hearings are on the second Wednesday of each month at 5:30 p.m. in the Village Meeting Hall.',
          'If the problem is still not fixed, a second fine assessment hearing imposes the fine, and the order is recorded at the Palm Beach County Courthouse as a lien. We buy houses with open code cases and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Houses in foreclosure',
        paragraphs: [
          'A property in foreclosure has to be registered with the village every year and inspected at least once a month, and a vacant one must have its registration posted at the property. The registration fee is $200. If your house is in foreclosure, tell us the sale date first.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Royal Palm Beach listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Royal Palm Beach?',
        answer:
          'The village\'s fee schedule lists a standard lien search at $75, with results in 3 to 5 business days.',
      },
      {
        question: 'How long do I have to fix a Royal Palm Beach code violation?',
        answer:
          'The village\'s Friendly Reminder gives 10 days. After that the case can go to the Special Magistrate, and an unpaid fine is recorded as a lien.',
      },
      {
        question: 'Can you buy my Royal Palm Beach house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'Village of Royal Palm Beach: Schedule of Fees and Charges', href: 'https://www.royalpalmbeachfl.gov/DocumentCenter/View/913/Schedule-of-Fees-and-Charges-2-2025' },
      { label: 'Village of Royal Palm Beach: Code Enforcement Process', href: 'https://royalpalmbeachfl.gov/356/Code-Enforcement-Process' },
      { label: 'Village of Royal Palm Beach: Code Enforcement Special Magistrate', href: 'https://www.royalpalmbeachfl.gov/306/Code-Enforcement-Special-Magistrate' },
      { label: 'Village of Royal Palm Beach: Foreclosure Registration', href: 'https://www.royalpalmbeachfl.gov/353/Foreclosure-Registration' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Royal Palm Beach housing market', href: 'https://www.redfin.com/city/15962/FL/Royal-Palm-Beach/housing-market' },
    ],
  },
  greenacres: {
    reviewed: '2026-12-10',
    lead:
      'A code case, an unpaid trash bill, an open permit, or an estate to settle? We buy Greenacres houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Greenacres? See what the city\'s $90 lien search covers, how code fines and liens work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$260,000', label: 'Median Greenacres home sale, 3 months to Nov 2026, down 11.6% on a year earlier', source: 'Redfin' },
      { value: '94 days', label: 'Median days on the market in Greenacres, down from 103 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'City liens and open permits',
        body: 'For $90, Greenacres checks unpaid solid waste fees, code cases and violations, and open building permits, with an answer in 1 to 3 business days. One free update is allowed within 90 days.',
        href: 'https://www.greenacresfl.gov/252/Lien-Search',
        linkLabel: 'Greenacres Lien Search',
      },
      {
        title: 'Water and sewer balances',
        body: 'The city\'s lien search does not list water or sewer balances. Check those with the utility that bills the property.',
        href: 'https://www.greenacresfl.gov/252/Lien-Search',
        linkLabel: 'Greenacres Lien Search',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Greenacres home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'Ordering a Greenacres lien search',
        paragraphs: [
          'The city\'s search covers unpaid solid waste collection fees, code cases and violations, and open building permits. Since 2021 it has been a single $90 fee, with a response in 1 to 3 business days, and the company that paid for it can ask for one free update on the same address within 90 days.',
          'Water and sewer balances are not on the list, so ask the utility that bills the property. If you know of an open permit or a code case, tell us up front. It does not stop us from making an offer.',
        ],
      },
      {
        heading: 'Greenacres code fines',
        paragraphs: [
          'The city says its Special Magistrate can fine up to $250 a day per violation, or up to $500 a day for a repeat violation, and can authorize liens and foreclosure. We buy houses with open code cases and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Greenacres listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Greenacres?',
        answer:
          '$90, with an answer in 1 to 3 business days. It covers unpaid solid waste fees, code cases and violations, and open building permits.',
      },
      {
        question: 'Does the Greenacres lien search include my water bill?',
        answer:
          'The city\'s page does not list water or sewer balances, so check those with the utility that bills the property.',
      },
      {
        question: 'Can you buy my Greenacres house with an open permit or code case?',
        answer:
          'Yes. We buy as is, and city liens can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Greenacres: Lien Search', href: 'https://www.greenacresfl.gov/252/Lien-Search' },
      { label: 'City of Greenacres: Code compliance topics of interest', href: 'https://www.greenacresfl.gov/358/Topics-of-Interest' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Greenacres housing market', href: 'https://www.redfin.com/city/6980/FL/Greenacres/housing-market' },
    ],
  },
  lantana: {
    reviewed: '2026-12-10',
    lead:
      'A code case, a vacant house, a property in foreclosure, or an estate to settle? We buy Lantana houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Lantana? See how to order the town\'s lien search, the vacant property registration rules, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$375,000', label: 'Median Lantana home sale, 3 months to Nov 2026, down 25.1% on a year earlier', source: 'Redfin' },
      { value: '75 days', label: 'Median days on the market in Lantana, down from 79 a year earlier', source: 'Redfin' },
      ...palmBeachMarket.facts.slice(2),
    ],
    keyFactsNote: palmBeachMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the Palm Beach County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://pbcpao.gov/',
        linkLabel: 'Palm Beach County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is sold on them, interest keeps adding up.',
        href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/',
        linkLabel: 'Palm Beach County Tax Collector',
      },
      {
        title: 'Town liens',
        body: 'Lantana\'s lien search is a mailed request with the address, property control number, a self-addressed stamped envelope and a check. It costs $150 for a reply within five business days, or $300 within two.',
        href: 'https://www.lantana.org/FAQ.aspx',
        linkLabel: 'Lantana FAQ',
      },
      {
        title: 'Vacant or abandoned property',
        body: 'A vacant, mortgaged house in default has to be registered with the town\'s Code Enforcement Division within 10 days of the inspection that found it vacant, for $100 a year.',
        href: 'https://www.lantana.org/317/Abandoned-Vacant-Property-Registration',
        linkLabel: 'Lantana vacant property registration',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Lantana home is filed with the Palm Beach County Clerk, which also runs foreclosure sales online, generally Monday through Thursday at 10 a.m. If a sale date is set, that is your deadline.',
        href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates',
        linkLabel: 'Palm Beach County Clerk: probate',
      },
    ],
    datesTitle: 'The Palm Beach County property tax calendar',
    dates: taxCalendar({
      when: 'By June 1',
      what: 'The Tax Collector sells tax certificates on every parcel with unpaid taxes, on or before June 1 or 60 days after taxes go delinquent, whichever is later.',
    }),
    sections: [
      {
        heading: 'Ordering a Lantana lien search',
        paragraphs: [
          'Mail the request to the town with the address, the property control number, a self-addressed stamped envelope and a check or money order. It costs $150 for a reply within five business days of when the town gets it, or $300 for a reply within two business days.',
          'If you would rather not wait on the search, we buy houses with liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Lantana code cases and vacant houses',
        paragraphs: [
          'An uncorrected violation leads to a citation to appear before the Special Magistrate, who meets at Town Hall about once a month, usually on the third Thursday. The Special Magistrate also sets administrative costs and a fine that takes effect if the violation is not fixed.',
          'A vacant, mortgaged house in default must be registered within 10 days, for $100 a year, and inspected every two weeks. If an inherited or empty house is in that position, tell us and we will factor it into the offer.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Palm Beach County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Lantana listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Lantana?',
        answer:
          '$150 for a reply within five business days, or $300 within two. The request is mailed with the property control number, a self-addressed stamped envelope and a check or money order.',
      },
      {
        question: 'Does my empty house need to be registered in Lantana?',
        answer:
          'A vacant, mortgaged house in default does. It must be registered within 10 days of the inspection that found it vacant, for $100 a year.',
      },
      {
        question: 'Can you buy my Lantana house with an open code case?',
        answer:
          'Yes. We buy as is, and city liens can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'Town of Lantana: FAQ', href: 'https://www.lantana.org/FAQ.aspx' },
      { label: 'Town of Lantana: Abandoned and Vacant Property Registration', href: 'https://www.lantana.org/317/Abandoned-Vacant-Property-Registration' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://pbcpao.gov/' },
      { label: 'Palm Beach County Property Appraiser: FAQ', href: 'https://pbcpao.gov/faq.htm' },
      { label: 'Palm Beach County Tax Collector: tax certificates and deeds', href: 'https://www.pbctax.gov/taxes/property-tax/tax-certificates-and-deeds/' },
      { label: 'Palm Beach County Clerk: probate of estates', href: 'https://www.mypalmbeachclerk.com/departments/courts/probate-of-estates' },
      { label: 'Palm Beach County Clerk: foreclosures', href: 'https://www.mypalmbeachclerk.com/departments/courts/foreclosures' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Palm Beach County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Palm-Beach-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Lantana housing market', href: 'https://www.redfin.com/city/10004/FL/Lantana/housing-market' },
    ],
  },
  davie: {
    reviewed: '2026-12-10',
    lead:
      'A code case, an open permit, a water bill, or an estate to settle? We buy Davie houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Davie? See what the town\'s lien search and estoppel letter cover and cost, how code fines work, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$532,000', label: 'Median Davie home sale, 3 months to Nov 2026, down 1.0% on a year earlier', source: 'Redfin' },
      { value: '72 days', label: 'Median days on the market in Davie, down from 92 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'Town liens, permits and utility balances',
        body: 'Davie\'s lien search comes with an estoppel letter. It costs $170 per folio for 3 to 4 business days, or $185 for 48 business hours, and covers liens, fines, open violations, unpaid utility balances, special assessments and open or expired permits.',
        href: 'https://www.davie-fl.gov/957/Lien-Search-Request',
        linkLabel: 'Davie Lien Search Request',
      },
      {
        title: 'County-recorded liens',
        body: 'The town suggests also checking Broward County\'s public records for liens that are not the town\'s.',
        href: 'https://www.davie-fl.gov/957/Lien-Search-Request',
        linkLabel: 'Davie Lien Search Request',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Davie house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Davie lien search covers',
        paragraphs: [
          'The Town Clerk\'s search checks water and sewer agreements, lot clearing, special assessments, open code violations, pending or recorded liens, unsafe structures, unpaid utility balances, and open and expired permits, and the estoppel letter gives the payoff amounts. It costs $170 per folio for 3 to 4 business days, or $185 for 48 business hours if received before 2 p.m.',
          'Liens recorded by others, not the town, will not be on it, so the town suggests checking Broward County\'s public records too. If you know of an open permit or code case, tell us up front. It does not stop us from making an offer.',
        ],
      },
      {
        heading: 'How Davie code fines add up',
        paragraphs: [
          'A violation that is not fixed goes before a Special Magistrate, who must be a Florida Bar attorney. Fines can reach $1,000 a day per violation, or $5,000 a day for a repeat violation, and an unpaid order can be filed as a code lien in the county records.',
          'If the town has to fix a nuisance itself, it charges the cost and administrative fees to the owner and records them. We buy houses with open code cases and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Davie listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Davie?',
        answer:
          '$170 per folio for 3 to 4 business days, or $185 for 48 business hours. It comes with an estoppel letter showing payoff amounts.',
      },
      {
        question: 'How high can Davie code fines go?',
        answer:
          'Up to $1,000 a day per violation, or $5,000 a day for a repeat violation, and an unpaid order can become a lien.',
      },
      {
        question: 'Can you buy my Davie house with open permits or a code lien?',
        answer:
          'Yes. We buy as is, and town liens can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'Town of Davie: Lien Search Request', href: 'https://www.davie-fl.gov/957/Lien-Search-Request' },
      { label: 'Town of Davie: Special Magistrate', href: 'https://www.davie-fl.gov/896/Special-Magistrate' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Davie housing market', href: 'https://www.redfin.com/city/4292/FL/Davie/housing-market' },
    ],
  },
  sunrise: {
    reviewed: '2026-12-10',
    lead:
      'A code citation, a utility balance, a special assessment, or an estate to settle? We buy Sunrise houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Sunrise? See what the city\'s $100 lien search covers, how code fines and reductions are heard, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$330,000', label: 'Median Sunrise home sale, 3 months to Nov 2026, down 10.1% on a year earlier', source: 'Redfin' },
      { value: '77 days', label: 'Median days on the market in Sunrise, down from 106 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens and utility balances',
        body: 'For $100 per address, account or folio, Sunrise checks special assessments, what it takes to close the utility account, and code enforcement citations and liens. Results take 3 to 5 business days and are good for 30 days.',
        href: 'https://www.sunrisefl.gov/departments-services/city-clerk/public-records-lien-searches',
        linkLabel: 'Sunrise lien searches',
      },
      {
        title: 'Code cases',
        body: 'Code cases are heard by a Special Magistrate on the third Monday of each month at 1 p.m., and the Special Magistrate can set fines for not complying.',
        href: 'https://www.sunrisefl.gov/departments-services/community-development/code-enforcement',
        linkLabel: 'Sunrise Code Enforcement',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Sunrise house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Ordering a Sunrise lien search',
        paragraphs: [
          'The City Clerk\'s search covers special assessments, the amounts due to close public service (utility) accounts, and code enforcement citations and liens. It costs $100 per address, account or folio, takes 3 to 5 business days, and is good for 30 days.',
          'Sunrise also runs utilities for some customers in Davie and Weston, so its utility liens can show up on homes outside the city. If you know of an unpaid bill or a code citation, tell us up front. It does not stop us from making an offer.',
        ],
      },
      {
        heading: 'Code fines and reductions in Sunrise',
        paragraphs: [
          'Code cases go before a Special Magistrate on the third Monday of each month. The hearing agendas include fine reductions and lien amnesty requests, so a fine is not always the final word.',
          'If you would rather not go through that, we buy houses with code fines and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Sunrise listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Sunrise?',
        answer:
          '$100 per address, account or folio, with results in 3 to 5 business days. A search is good for 30 days.',
      },
      {
        question: 'Can a Sunrise code fine be reduced?',
        answer:
          'The Special Magistrate\'s monthly agendas include fine reductions and lien amnesty requests. Ask Code Enforcement how to apply.',
      },
      {
        question: 'Can you buy my Sunrise house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Sunrise: Public Records and Lien Searches', href: 'https://www.sunrisefl.gov/departments-services/city-clerk/public-records-lien-searches' },
      { label: 'City of Sunrise: FAQs', href: 'https://www.sunrisefl.gov/residents/faq' },
      { label: 'City of Sunrise: Code Enforcement', href: 'https://www.sunrisefl.gov/departments-services/community-development/code-enforcement' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Sunrise housing market', href: 'https://www.redfin.com/city/17814/FL/Sunrise/housing-market' },
    ],
  },
  tamarac: {
    reviewed: '2026-12-10',
    lead:
      'A code lien, an open permit, a housing assistance lien, or an estate to settle? We buy Tamarac houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Tamarac? See what the city\'s $159 lien search covers, how lien settlements work when a buyer fixes the violation, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$287,000', label: 'Median Tamarac home sale, 3 months to Nov 2026, down 10.2% on a year earlier', source: 'Redfin' },
      { value: '92 days', label: 'Median days on the market in Tamarac, down from 108 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens, permits and utility balances',
        body: 'Tamarac\'s $159 lien search covers open permits, water, sewer and garbage balances, Special Magistrate cases and housing liens such as CDBG and SHIP loans. Allow 7 to 10 business days; there is no rush option.',
        href: 'https://www.tamarac.gov/1024/Lien-Search-Request',
        linkLabel: 'Tamarac Lien Search Request',
      },
      {
        title: 'Code lien settlement',
        body: 'The city offers lien settlements for a $50 application fee. If the property is not in compliance, the settlement can depend on the buyer agreeing to fix it by a deadline after closing.',
        href: 'https://www.tamarac.gov/DocumentCenter/View/11912/01---Lien-Settlement-Request-Form-6-2024',
        linkLabel: 'Tamarac lien settlement request',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Tamarac house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Tamarac lien search covers',
        paragraphs: [
          'For $159, the city checks open building permits, water, sewer and garbage balances, account deposits, Special Magistrate cases for building, code, business license and fire prevention, and housing liens such as CDBG and SHIP loans. Allow 7 to 10 business days; there is no rush service.',
          'Final utility bills come 4 to 6 weeks after closing, and a balance update is free within 60 days of the search. The city notes other agencies may have their own liens on the property.',
        ],
      },
      {
        heading: 'Settling a Tamarac code lien when you sell',
        paragraphs: [
          'The city takes lien settlement requests for a $50 application fee, and they take about 3 to 4 weeks. If the property is not in compliance, the city can offer a settlement on the condition that the buyer signs an agreement to fix it by a set deadline after closing. A vacant property has to be registered before a request is processed.',
          'That fits a cash sale: we can be the buyer who takes on the repairs, so you do not have to fix the violation first.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Tamarac listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Tamarac?',
        answer:
          '$159, paid online, with 7 to 10 business days to process. There is no rush service.',
      },
      {
        question: 'Can I settle a Tamarac code lien if the violation is not fixed yet?',
        answer:
          'Possibly. The city can offer a settlement on the condition that the buyer agrees to fix the violation by a deadline after closing. The application fee is $50.',
      },
      {
        question: 'Can you buy my Tamarac house with a code lien on it?',
        answer:
          'Yes. We can take on the repairs as the buyer, and the settled lien can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Tamarac: Lien Search Request', href: 'https://www.tamarac.gov/1024/Lien-Search-Request' },
      { label: 'City of Tamarac: Lien Settlement Request Form', href: 'https://www.tamarac.gov/DocumentCenter/View/11912/01---Lien-Settlement-Request-Form-6-2024' },
      { label: 'City of Tamarac: Vacant Property Registry', href: 'https://www.tamarac.gov/1624/Vacant-Property-Registry' },
      { label: 'City of Tamarac: Landlord Registration', href: 'https://www.tamarac.gov/1645/Landlord-Registration' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Tamarac housing market', href: 'https://www.redfin.com/city/18064/FL/Tamarac/housing-market' },
    ],
  },
  'deerfield-beach': {
    reviewed: '2026-12-10',
    lead:
      'A code lien, a house that needs work, a property in foreclosure, or an estate to settle? We buy Deerfield Beach houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Deerfield Beach? See where the city sends lien searches, how to ask for fine relief or a partial lien release, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$264,000', label: 'Median Deerfield Beach home sale, 3 months to Nov 2026, down 11.9% on a year earlier', source: 'Redfin' },
      { value: '90 days', label: 'Median days on the market in Deerfield Beach, down from 109 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens',
        body: 'Deerfield Beach sends lien searches to an outside service, Lien Library, linked from the city\'s Code Compliance page.',
        href: 'https://www.deerfield-beach.com/358/Code-Compliance',
        linkLabel: 'Deerfield Beach Code Compliance',
      },
      {
        title: 'Code fine relief',
        body: 'The city says you do not need an attorney to ask the Special Magistrate for relief or a fine reduction.',
        href: 'https://www.deerfield-beach.com/DocumentCenter/View/21416/Application-for-Relief-Instructions_5-2026---ADA',
        linkLabel: 'Deerfield Beach application for relief',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Deerfield Beach house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Code fines, relief and lien releases in Deerfield Beach',
        paragraphs: [
          'The city says it is not necessary to hire an attorney to ask for relief or a fine reduction. Questions about cases in the hearing process, including mitigation, go to the Senior Special Magistrate\'s office.',
          'To release a code lien from just one property, the city takes a Partial Release of Lien request with a $250 non-refundable deposit per folio and a Lien Library report from the last 30 days. The city may also collect a share of other balances such as utilities and special assessments, and the Code Compliance Manager decides the amount or can deny it.',
        ],
      },
      {
        heading: 'Vacant and abandoned houses',
        paragraphs: [
          'If a mortgaged house is found vacant, the city treats it as abandoned and the lender must register it within 10 days of the inspection, with a $150 annual fee. If your house is empty and behind on the mortgage, tell us where things stand first.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Deerfield Beach listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I get a lien search in Deerfield Beach?',
        answer:
          'The city\'s Code Compliance page sends lien searches to an outside service, Lien Library. The city does not publish its own lien search fee.',
      },
      {
        question: 'Do I need a lawyer to ask for a Deerfield Beach fine reduction?',
        answer:
          'No. The city\'s instructions say it is not necessary to hire an attorney to ask for relief or a fine reduction.',
      },
      {
        question: 'Can you buy my Deerfield Beach house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Deerfield Beach: Code Compliance', href: 'https://www.deerfield-beach.com/358/Code-Compliance' },
      { label: 'City of Deerfield Beach: Application for Relief instructions (May 2026)', href: 'https://www.deerfield-beach.com/DocumentCenter/View/21416/Application-for-Relief-Instructions_5-2026---ADA' },
      { label: 'City of Deerfield Beach: Partial Release of Lien request form', href: 'https://www.deerfield-beach.com/DocumentCenter/View/21472/Partial_Release_of_Lien_Request_Form_FILLABLE_05282026' },
      { label: 'City of Deerfield Beach: Abandoned property registration form', href: 'https://www.deerfield-beach.com/DocumentCenter/View/8900/Registration--Abandoned-PropertyForm-REVISED-12-21' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Deerfield Beach housing market', href: 'https://www.redfin.com/city/4362/FL/Deerfield-Beach/housing-market' },
    ],
  },
  lauderhill: {
    reviewed: '2026-12-10',
    lead:
      'A code lien, a rental you are done with, a vacant house, or an estate to settle? We buy Lauderhill houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Lauderhill? See who handles city lien searches, how the city\'s lien reduction amnesty has worked, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$210,000', label: 'Median Lauderhill home sale, 3 months to Nov 2026, down 30.6% on a year earlier', source: 'Redfin' },
      { value: '92 days', label: 'Median days on the market in Lauderhill, down from 113 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens',
        body: 'Since April 2021, Lauderhill\'s lien and estoppel requests go through Orange Lien Data, with a $12.50 city fee added. The report covers only liens issued by the city, and a city lien must be paid before the transfer.',
        href: 'https://www.lauderhill-fl.gov/departments/code-enforcement/lien-search',
        linkLabel: 'Lauderhill lien search',
      },
      {
        title: 'Code liens and mitigation',
        body: 'An uncorrected violation is fined and eventually liened, and every violation must be fixed before you can apply for mitigation.',
        href: 'https://www.lauderhill-fl.gov/departments/code-enforcement/code-compliance-procedures',
        linkLabel: 'Lauderhill code compliance procedures',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Lauderhill house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Lauderhill lien search covers',
        paragraphs: [
          'Lauderhill stopped answering estoppel requests itself in 2021. Orange Lien Data handles them, with a $12.50 city fee added, and reports only liens issued by the City of Lauderhill.',
          'The city says a full search should still be done by the title company or a real estate attorney, and that a city lien must be paid before the property is transferred. We can pay it from the sale at closing.',
        ],
      },
      {
        heading: 'Lauderhill\'s lien reduction amnesty',
        paragraphs: [
          'The city has run a limited-time Lien Reduction Amnesty Program that cut code liens to 1% of the lien total for homesteaded homes and 2.5% for other properties, plus administrative fees. Nuisance abatement and cost recovery charges, such as mowing and board-ups, are not reduced, and missing the 60-day payment deadline puts the full amount back with interest.',
          'Check with the city whether the program is open when you sell. If it is not, or the violation cannot be fixed first, we buy houses with code liens as they are.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Lauderhill listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How do I get a lien search in Lauderhill?',
        answer:
          'Through Orange Lien Data, which has handled the city\'s lien and estoppel requests since April 2021, with a $12.50 city fee added. It reports only City of Lauderhill liens.',
      },
      {
        question: 'Can a Lauderhill code lien be reduced?',
        answer:
          'The city has run a limited-time amnesty that cut code liens to 1% for homesteaded homes and 2.5% for others, plus fees. All violations must be fixed before you apply for mitigation.',
      },
      {
        question: 'Can you buy my Lauderhill house with a code lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Lauderhill: Lien Search', href: 'https://www.lauderhill-fl.gov/departments/code-enforcement/lien-search' },
      { label: 'City of Lauderhill: Code Compliance Procedures', href: 'https://www.lauderhill-fl.gov/departments/code-enforcement/code-compliance-procedures' },
      { label: 'City of Lauderhill: Lien Reduction Amnesty Program', href: 'https://www.lauderhill-fl.gov/departments/code-enforcement/lien-reduction-amnesty-program' },
      { label: 'City of Lauderhill: Vacant property instructions', href: 'https://www.lauderhill-fl.gov/home/showpublisheddocument/930/638830090781430000' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Lauderhill housing market', href: 'https://www.redfin.com/city/10063/FL/Lauderhill/housing-market' },
    ],
  },
  'coconut-creek': {
    reviewed: '2026-12-10',
    lead:
      'An open permit, a utility balance, a vacant house, or an estate to settle? We buy Coconut Creek houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Coconut Creek? See what the city\'s lien search covers, its $50 to $150 fees and turnaround, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$300,000', label: 'Median Coconut Creek home sale, 3 months to Nov 2026, up 5.1% on a year earlier', source: 'Redfin' },
      { value: '96 days', label: 'Median days on the market in Coconut Creek, down from 119 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens, permits and utility balances',
        body: 'Coconut Creek\'s online lien search covers water, sewer and garbage balances, deposits, outstanding invoices, open building permits, and building and code enforcement cases. It costs $50 for 5 business days, $75 for 3, or $150 for 1.',
        href: 'https://www3.coconutcreek.gov/finance/lien_online.aspx',
        linkLabel: 'Coconut Creek online lien request',
      },
      {
        title: 'County charges',
        body: 'The city\'s search does not cover property tax, solid waste assessments or fire assessments. Broward County handles those.',
        href: 'https://www3.coconutcreek.gov/finance/lien_online.aspx',
        linkLabel: 'Coconut Creek online lien request',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Coconut Creek house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'Ordering a Coconut Creek lien search',
        paragraphs: [
          'The city\'s online request checks water, sewer and garbage balances, account deposits, outstanding invoices, open building permits with their numbers, and building and code enforcement cases. A standard request is $50 for 5 business days, $75 for 3, and $150 for 1.',
          'Business days there are Monday through Thursday, so Fridays and city holidays do not count. Property tax, solid waste and fire assessments are Broward County\'s, not the city\'s.',
        ],
      },
      {
        heading: 'Vacant and abandoned houses',
        paragraphs: [
          'If a mortgaged house is found vacant, the city treats it as abandoned and the lender must register it within 10 days of the inspection, with a $150 annual fee per property. If your house is empty and behind on the mortgage, tell us where things stand first. We buy houses in that position as they are.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Coconut Creek listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Coconut Creek?',
        answer:
          '$50 for 5 business days, $75 for 3, or $150 for 1. The city counts only Monday through Thursday as business days.',
      },
      {
        question: 'Does the Coconut Creek lien search include property taxes?',
        answer:
          'No. Property tax, solid waste assessments and fire assessments are handled by Broward County.',
      },
      {
        question: 'Can you buy my Coconut Creek house with an open permit?',
        answer:
          'Yes. We buy as is, and city balances can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Coconut Creek: Online Lien Request', href: 'https://www3.coconutcreek.gov/finance/lien_online.aspx' },
      { label: 'City of Coconut Creek: Abandoned Property Registration', href: 'https://coconutcreek.gov/government/city-directory/resilient-design-and-development/code-compliance/abandoned-real-property1/abandoned-property-registration' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Coconut Creek housing market', href: 'https://www.redfin.com/city/3461/FL/Coconut-Creek/housing-market' },
    ],
  },
  margate: {
    reviewed: '2026-12-10',
    lead:
      'A code fine, an open permit, a rental you are done with, or an estate to settle? We buy Margate houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Margate? See what the city\'s lien search costs and leaves out, how to ask for a fine reduction, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$302,000', label: 'Median Margate home sale, 3 months to Nov 2026, down 4.0% on a year earlier', source: 'Redfin' },
      { value: '77 days', label: 'Median days on the market in Margate, down from 106 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens and code violations',
        body: 'Margate\'s lien inquiry costs $75 for 3 to 5 business days, or $150 for 24 hours. Searches over an hour of clerical time add $25 an hour.',
        href: 'https://margatefl-other-forms.app.transform.civicplus.com/forms/40943',
        linkLabel: 'Margate lien inquiry form',
      },
      {
        title: 'Open permits',
        body: 'The lien inquiry does not cover open permits. The city has a separate online permit research form for those.',
        href: 'https://www.margatefl.com/454/Forms',
        linkLabel: 'Margate forms',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Margate house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Margate lien search leaves out',
        paragraphs: [
          'The city\'s lien inquiry checks for outstanding liens and code violations. It costs $75 for 3 to 5 business days, or $150 for 24 hours, and rush requests that arrive after 4 p.m. on a Thursday may wait until the next week.',
          'Open permits are a separate request on the city\'s permit research form. If you know of a permit that was never closed, tell us up front. It does not stop us from making an offer.',
        ],
      },
      {
        heading: 'Asking Margate to reduce a code fine',
        paragraphs: [
          'The Special Magistrate can set fines and enforcement costs, and hears cases on the fourth Tuesday of each month, or the third Tuesday in December. The city takes reduction of fine requests, including an expedited option, and the form asks whether the violation is now in compliance and whether the property is in foreclosure.',
          'If fixing the violation first is the problem, we buy houses with code fines and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Margate listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Margate?',
        answer:
          '$75 for 3 to 5 business days, or $150 for 24 hours. Open permits are a separate request.',
      },
      {
        question: 'Can a Margate code fine be reduced?',
        answer:
          'You can ask. The city has a reduction of fine request, with an expedited option, that asks whether the violation is now in compliance.',
      },
      {
        question: 'Can you buy my Margate house with an open permit or code fine?',
        answer:
          'Yes. We buy as is, and city liens can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Margate: Lien Inquiry form', href: 'https://margatefl-other-forms.app.transform.civicplus.com/forms/40943' },
      { label: 'City of Margate: Forms', href: 'https://www.margatefl.com/454/Forms' },
      { label: 'City of Margate: Special Magistrate', href: 'https://www.margatefl.com/726/Special-Magistrate' },
      { label: 'City of Margate: Request for Reduction of Fine', href: 'https://margatefl-city-clerk.app.transform.civicplus.com/forms/33612' },
      { label: 'City of Margate: Registration of Foreclosure Property', href: 'https://www.margatefl.com/892/Registration-of-Foreclosure-Property' },
      { label: 'City of Margate: Fee Structure (rental registration)', href: 'https://www.margatefl.com/793/Fee-Structure' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Margate housing market', href: 'https://www.redfin.com/city/10973/FL/Margate/housing-market' },
    ],
  },
  weston: {
    reviewed: '2026-12-10',
    lead:
      'A code lien, an HOA issue, an open permit, or an estate to settle? We buy Weston houses and condos as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Weston? See what the city\'s $250 lien search covers in Indian Trace and Bonaventure, how code liens are settled, local sale times and tax dates, then get an as-is cash offer.',
    stats: [],
    keyFacts: [
      { value: '$749,000', label: 'Median Weston home sale, 3 months to Nov 2026, up 1.3% on a year earlier', source: 'Redfin' },
      { value: '95 days', label: 'Median days on the market in Weston, up from 86 a year earlier', source: 'Redfin' },
      ...browardMarket.facts.slice(2),
    ],
    keyFactsNote: browardMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the house on the Broward County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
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
        title: 'City liens and open permits',
        body: 'Weston\'s lien search is $250 per parcel, with 5 business days to process. In Indian Trace it covers water and sewer, code cases and liens, and open permits. In Bonaventure, water and sewer are billed by the City of Sunrise.',
        href: 'https://www.westonfl.org/government/finance/estoppels-and-lien-search',
        linkLabel: 'Weston estoppels and lien search',
      },
      {
        title: 'HOA',
        body: 'Most Weston homes are in a private development with a homeowners association. Ask the HOA for its own estoppel and any open violations.',
        href: 'https://www.westonfl.org/residents/homeowners-associations-hoas',
        linkLabel: 'Weston homeowners associations',
      },
      {
        title: 'Flood zone',
        body: 'Look up the property on FEMA\'s flood maps. In a high-risk zone, a buyer with a federally backed mortgage has to carry flood insurance, which shrinks what many buyers can offer. A cash buyer has no lender.',
        href: 'https://msc.fema.gov/portal/search',
        linkLabel: 'FEMA Flood Map Service Center',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Weston house is filed with the Broward County Clerk of Courts, which also runs foreclosure sales online. If a sale date is set, that is your deadline, so tell us the date first.',
        href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship',
        linkLabel: 'Broward Clerk: Probate and Guardianship',
      },
    ],
    datesTitle: 'The Broward County property tax calendar',
    dates: taxCalendar({
      when: 'Late May',
      what: 'Broward sells tax certificates online on every parcel still unpaid. In 2026 the sale started May 27, and payments had to arrive by 5 p.m. the day before.',
    }),
    sections: [
      {
        heading: 'What the Weston lien search covers',
        paragraphs: [
          'The city\'s search costs $250 per parcel and takes 5 business days. For homes in Indian Trace it covers water and sewer, pending code violations and code liens, and open permits. For Bonaventure it covers code and permits, and water and sewer are a separate check with the City of Sunrise.',
          'The city also bills non-ad valorem assessments for trash, fire and the Bonaventure or Indian Trace development districts on the property tax bill. Most homes are in an HOA too, so the association\'s own balance is a separate check.',
        ],
      },
      {
        heading: 'How Weston code liens are settled',
        paragraphs: [
          'A violation not fixed in time goes before a Special Magistrate. Fines can reach $1,000 a day, $5,000 a day for a repeat violation, or $15,000 for one that cannot be undone, and a recorded order becomes a lien that lasts 20 years.',
          'The city code lets the City Manager, with the City Attorney, negotiate and settle Special Magistrate fines and liens once the violation has been fixed. If fixing it is the hard part, we buy houses with code liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Older condo buildings and milestone inspections',
        paragraphs: [
          'Florida law requires a structural milestone inspection for condo buildings three stories or taller by December 31 of the year the building turns 30, and every 10 years after that. The local building department can require it sooner for buildings near salt water. Repairs the inspection turns up are paid for by the unit owners through the association.',
          'If you own a unit in an older building, buyers and their lenders will ask where the inspection and any assessment stand. Condos can work for us, depending on the building. Tell us what the association has told you and we will say plainly whether we can make an offer.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the two to three months a Weston listing usually takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a needed repair, a condo assessment or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Weston?',
        answer:
          '$250 per parcel, with 5 business days to process. In Bonaventure, water and sewer balances are checked with the City of Sunrise.',
      },
      {
        question: 'Can a Weston code lien be settled for less?',
        answer:
          'Once the violation is fixed, the city code lets the City Manager, with the City Attorney, negotiate and settle the fine or lien.',
      },
      {
        question: 'Can you buy my Weston house with an HOA violation or code lien?',
        answer:
          'Yes. We buy as is, and liens and balances can be paid from the sale at closing.',
      },
      {
        question: 'Will the taxes go up if I keep my parent\'s home for a while?',
        answer:
          'Usually, if you are an adult child who does not live there. The Property Appraiser reassesses at market value on the January 1 after it changes owners. The cap can carry over for a surviving spouse, a minor child or a dependent who lived in the home.',
      },
    ],
    sources: [
      { label: 'City of Weston: Estoppels and Lien Search', href: 'https://www.westonfl.org/government/finance/estoppels-and-lien-search' },
      { label: 'City of Weston: Code lien search', href: 'https://www.westonfl.org/government/code-enforcement/code-lien-search' },
      { label: 'City of Weston: Code citations', href: 'https://www.westonfl.org/government/code-enforcement/code-citations' },
      { label: 'City of Weston Code of Ordinances, sections 31.22 to 31.23', href: 'https://codelibrary.amlegal.com/codes/weston/latest/weston_fl/0-0-0-1425' },
      { label: 'City of Weston: Homeowners Associations', href: 'https://www.westonfl.org/residents/homeowners-associations-hoas' },
      { label: 'City of Weston: Finance FAQs', href: 'https://www.westonfl.org/government/finance/faqs' },
      { label: 'Broward County Property Appraiser: property search', href: 'https://bcpa.net/recmenu.asp' },
      { label: 'Broward County Property Appraiser: FAQ', href: 'https://bcpa.net/faq.asp' },
      { label: 'Broward County Tax Collector: 2026 tax certificate sale notice', href: 'https://content.civicplus.com/api/assets/fl-browardcounty-legalnotices/9643f094-bbca-4823-95b0-10bdfeba4009' },
      { label: 'Broward Clerk of Courts: Probate and Guardianship', href: 'https://www.browardclerk.org/Divisions/ProbateAndGuardianship' },
      { label: 'Broward Clerk of Courts: Circuit Civil (foreclosure sales)', href: 'https://www.browardclerk.org/divisions/circuitcivil' },
      { label: 'FEMA Flood Map Service Center', href: 'https://msc.fema.gov/portal/search' },
      { label: 'City of Fort Lauderdale: flood insurance and federally backed mortgages', href: 'https://www.fortlauderdale.gov/Residents/Floods-and-Flood-Insurance' },
      { label: 'Florida Statutes 553.899 (2026): condo milestone inspections', href: 'https://www.flsenate.gov/Laws/Statutes/2026/553.899' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates, certificate sales and tax deeds', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: Broward County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/Broward-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Weston housing market', href: 'https://www.redfin.com/city/19368/FL/Weston/housing-market' },
    ],
  },
  'port-st-lucie': {
    reviewed: '2026-12-10',
    lead:
      'A code or building lien, a septic-to-sewer balance, a house sitting empty in foreclosure, or an estate to settle? We buy Port St. Lucie houses as they are, with no fees or commissions charged to you.',
    metaDescription:
      'Selling in Port St. Lucie? See what the city\'s $80 lien search covers, how septic-to-sewer balances and code liens work, local sale times and tax dates, then get an as-is offer.',
    stats: [],
    keyFacts: [
      { value: '$405,000', label: 'Median Port St. Lucie home sale, 3 months to Nov 2026, down 1.0% on a year earlier', source: 'Redfin' },
      { value: '86 days', label: 'Median days on the market in Port St. Lucie, against 85 a year earlier', source: 'Redfin' },
      ...stLucieMarket.facts.slice(2),
    ],
    keyFactsNote: stLucieMarket.note,
    checklist: [
      {
        title: 'Who owns it on paper',
        body: 'Look up the property on the St. Lucie County Property Appraiser\'s site. If a parent who died is still the owner of record, probate or a new deed comes before any sale. The record also shows the homestead exemption that next year\'s tax bill depends on.',
        href: 'https://www.paslc.gov/',
        linkLabel: 'St. Lucie County Property Appraiser',
      },
      {
        title: 'Unpaid property taxes',
        body: 'Check the bill with the Tax Collector. Unpaid taxes can be paid from the sale at closing, but once a tax certificate is issued on them, interest and fees keep adding up.',
        href: 'https://www.tcslc.com/205/Delinquent-Property-Taxes',
        linkLabel: 'St. Lucie County Tax Collector',
      },
      {
        title: 'City liens, open permits and code cases',
        body: 'Port St. Lucie keeps every city lien in one Lien Services office. An $80 search, back in 3 to 5 business days, covers city liens, open permits, active code cases and utility usage. A rush search costs $160 and takes 1 to 2 business days.',
        href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Finance/Lien-Services',
        linkLabel: 'Port St. Lucie Lien Services',
      },
      {
        title: 'Septic-to-sewer or water hookup balance',
        body: 'If the house was connected to city water or sewer on the city\'s 10-year payment plan, the unpaid balance is a lien. At a sale it is paid off, or the buyer applies to the city to take it over.',
        href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Utility-Systems/Connection-Support-Billing/Subordination-Assumption-Application',
        linkLabel: 'Port St. Lucie utility assumption application',
      },
      {
        title: 'Liens the city report can miss',
        body: 'The city says its records may not show every lien or assessment, including code liens from another property that attach under Florida law. The Clerk\'s official records search shows everything that was recorded.',
        href: 'https://stlucieclerk.gov/public-search-gen/official-records-search',
        linkLabel: 'St. Lucie County Clerk: official records',
      },
      {
        title: 'Probate or foreclosure cases',
        body: 'Probate for a Port St. Lucie home is filed with the St. Lucie County Clerk in Fort Pierce. The Clerk also runs foreclosure sales online, starting at 9 a.m. If a sale date is set, that is your deadline.',
        href: 'https://stlucieclerk.gov/departments-top-menu/probate',
        linkLabel: 'St. Lucie County Clerk: probate',
      },
    ],
    datesTitle: 'The St. Lucie County property tax calendar',
    dates: taxCalendar({
      when: 'June 1',
      what: 'The Tax Collector issues tax certificates on every parcel still unpaid. Bidding opens in May, and paying by 5 p.m. on the last business day before June 1 keeps a certificate off the property.',
    }),
    sections: [
      {
        heading: 'One $80 search covers most city records',
        paragraphs: [
          'Since 2017, Port St. Lucie has handled every city lien in one Lien Services office, so you do not have to call Code Compliance, Building and Utilities separately. A standard search costs $80 and comes back in 3 to 5 business days. It covers city liens, open permits, active code cases and utility usage. You can also search city liens (except utilities) and open permits yourself for free.',
          'The city says its own records may not show every lien or assessment on a property, and its search will not show code liens from another property that attach under Florida law. That is why a title company also checks the Clerk\'s official records. If you know of an open case or an unpaid bill, tell us up front. City liens can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'Septic, sewer and the utility capital charge lien',
        paragraphs: [
          'The city says more than 13,580 septic systems are still in service in its utility area. Since October 1, 2026, switching a septic system to city sewer costs $9,445 in a Special Assessment District, or $77.79 a month for 120 months with no interest, plus a $110 deposit and a $45.50 recording fee. The connection takes 4 to 6 weeks.',
          'If you, or an owner before you, used that payment plan for a sewer or water hookup, the unpaid balance is recorded as a utility capital charge lien. When the house sells, the balance is paid off at closing, or the buyer applies to take over the agreement. The city charges $200 for that on a cash sale, needs a city lien search, takes at least 10 business days, and the utility account has to be current.',
        ],
      },
      {
        heading: 'Code fines and building liens',
        paragraphs: [
          'Code cases that are not fixed go to the city\'s Special Magistrate, an attorney or retired judge appointed by the City Council. If the violation continues after the hearing, daily fines can be imposed and recorded as a lien on the property. The city also records building liens for work done without a permit, such as replacing an air conditioner without one.',
          'Once every violation is corrected, an owner can apply to Lien Services for a modification or partial release of the lien. Fixing it first is one route. Selling as-is is another: we buy houses with open code cases and liens as they are, and they can be paid from the sale at closing.',
        ],
      },
      {
        heading: 'An empty house in foreclosure',
        paragraphs: [
          'Once a foreclosure case is filed on a vacant home, Port St. Lucie requires the lender to register it with the city, and an empty house that is not kept up can pick up code and vacant property registration liens. Foreclosure sales in St. Lucie County are held online, starting at 9 a.m. A sale can only be canceled by a signed court order.',
          'If you are behind and a sale date is set, that date is your deadline. Tell us the date and we will say plainly whether we can close before it.',
        ],
      },
      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the St. Lucie County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Probate for a Port St. Lucie home is filed with the St. Lucie County Clerk in Fort Pierce. Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },
      {
        heading: 'When listing makes more sense',
        paragraphs: [
          'If your home is in good shape, has no liens or open permits, and you can wait the roughly three months a Port St. Lucie listing takes, listing with an agent will usually get you more than we can pay.',
          'A cash sale fits when a lien, a septic or sewer balance, a needed repair or an estate is in the way, or when you need to know the closing date.',
        ],
      },
    ],
    faq: [
      {
        question: 'How much is a lien search in Port St. Lucie?',
        answer:
          '$80 through the city\'s Lien Services office, back in 3 to 5 business days, or $160 for a rush search in 1 to 2 business days. It covers city liens, open permits, active code cases and utility usage. You can search city liens (except utilities) and open permits yourself for free.',
      },
      {
        question: 'My house went from septic to city sewer on a payment plan. Can I still sell it?',
        answer:
          'Yes. The unpaid balance is a lien. It is paid off at closing, or the buyer applies to the city to take over the agreement, which costs $200 on a cash sale.',
      },
      {
        question: 'Can you buy my Port St. Lucie house with a code or building lien on it?',
        answer:
          'Yes. The lien can be paid from the sale at closing, so you do not have to clear it first.',
      },
      {
        question: 'Does the city\'s lien search show everything?',
        answer:
          'Not always. The city says its records may not show every lien or assessment, including code liens from another property that attach under Florida law. The St. Lucie County Clerk\'s official records show what has been recorded.',
      },
    ],
    sources: [
      { label: 'City of Port St. Lucie: Lien Services', href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Finance/Lien-Services' },
      { label: 'City of Port St. Lucie: Lien Management Portal (fees)', href: 'https://forms.cityofpsl.com/LSD/' },
      { label: 'City of Port St. Lucie: Special Magistrate', href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Neighborhood-Services/Code-Compliance/Special-Magistrate' },
      { label: 'City of Port St. Lucie: Abandoned Property Registration', href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Neighborhood-Services/Code-Compliance/Abandoned-Property-Registration' },
      { label: 'City of Port St. Lucie: Septic to Sewer Conversion Program', href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Utility-Systems/Utility-Projects-Programs/Septic-to-Sewer-Conversion-Program' },
      { label: 'City of Port St. Lucie: Water Quality Initiatives', href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Utility-Systems/Utility-Projects-Programs/Water-Quality-Initiatives' },
      { label: 'City of Port St. Lucie: Subordination & Assumption Application', href: 'https://www.cityofpsl.com/Government/Your-City-Government/Departments/Utility-Systems/Connection-Support-Billing/Subordination-Assumption-Application' },
      { label: 'St. Lucie County Property Appraiser', href: 'https://www.paslc.gov/' },
      { label: 'St. Lucie County Tax Collector: delinquent property taxes', href: 'https://www.tcslc.com/205/Delinquent-Property-Taxes' },
      { label: 'St. Lucie County Clerk: probate', href: 'https://stlucieclerk.gov/departments-top-menu/probate' },
      { label: 'St. Lucie County Clerk: foreclosures', href: 'https://stlucieclerk.gov/services/auctions/foreclosure' },
      { label: 'St. Lucie County Clerk: official records search', href: 'https://stlucieclerk.gov/public-search-gen/official-records-search' },
      { label: 'Florida Statutes 193.155 (2026): homestead assessment cap', href: 'https://www.flsenate.gov/Laws/Statutes/2026/193.155' },
      { label: 'Florida Statutes 735.201 (2026): summary administration', href: 'https://www.flsenate.gov/laws/statutes/2026/735.201' },
      { label: 'Florida Statutes chapter 197 (2026): tax dates and certificate sales', href: 'https://www.flsenate.gov/Laws/Statutes/2026/Chapter197' },
      { label: 'MIAMI REALTORS + RWorld: St. Lucie County single-family market detail, October 2026', href: 'https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2026/11/St.-Lucie-County_Single-Family-Homes_2026-10_Detail.pdf' },
      { label: 'Florida Department of Revenue: 2025 County Profiles', href: 'https://floridarevenue.com/property/Documents/2025_County_Profiles.pdf' },
      { label: 'Florida OIR: Property Insurance Stability Report, July 2026', href: 'https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/july-2026-isu-report.pdf' },
      { label: 'Redfin: Port St. Lucie housing market', href: 'https://www.redfin.com/city/15203/FL/Port-St-Lucie/housing-market' },
    ],
  },
};
