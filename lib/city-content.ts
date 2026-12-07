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
      },      {
        heading: 'Inherited homes and probate',
        paragraphs: [
          'When a home changes owners, the Broward County Property Appraiser reassesses it at full market value as of the next January 1. In most cases a parent\'s homestead cap does not pass to adult children who inherit, so the tax bill can jump. Florida law makes exceptions for a surviving spouse, a minor child or a dependent who lived in the home.',
          'Since July 1, 2026, Florida\'s faster summary administration has covered estates worth $150,000 or less, not counting property that is exempt from creditors, and any estate where the person died more than two years ago. We can agree on a price while probate is open and close once someone has authority to sell.',
        ],
      },      {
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
};
