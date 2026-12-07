import type { DateItem, KeyFact } from '@/lib/page-types';
import {
  DATA_MONTH,
  UPKEEP_PER_MONTH,
  counties,
  count,
  holdingCost,
  money,
} from '@/app/blog/cost-of-waiting-to-sell-south-florida/data';

/**
 * County numbers for local pages, taken from the same sourced data as the
 * "cost of waiting to sell" guide, so a refresh there updates every page at once.
 */
export function countyMarketFacts(slug: 'palm-beach' | 'broward' | 'martin' | 'st-lucie'): {
  facts: KeyFact[];
  note: string;
} {
  const county = counties.find((entry) => entry.slug === slug);
  if (!county) throw new Error(`No market data for ${slug}`);
  const cost = holdingCost(county);
  const house = county.singleFamily;
  const condo = county.condo;
  const marketSource = `MIAMI REALTORS, ${DATA_MONTH}`;

  return {
    facts: [
      {
        value: money(house.medianPrice),
        label: `Median ${county.name} County house sale, ${DATA_MONTH}`,
        source: marketSource,
      },
      {
        value: `${house.daysToSale} days`,
        label: `Median time from listing to closing for a house (${condo.daysToSale} days for a condo)`,
        source: marketSource,
      },
      {
        value: `${count(house.paidCashThisMonth)} of ${count(house.closedThisMonth)}`,
        label: `${county.name} County houses sold in ${DATA_MONTH} that were paid for in cash`,
        source: marketSource,
      },
      {
        value: `About ${money(Math.round(cost.monthly / 10) * 10)}/mo`,
        label: 'To keep a median house you no longer live in: property tax, insurance and upkeep',
        source: 'Florida DOR, Florida OIR, our upkeep estimate',
      },
    ],
    note: `Holding cost assumes no mortgage and no homestead exemption: the county's average ${county.avgMills} mills of property tax, the county's average homeowners insurance premium of ${money(county.homeInsurance)} a year, and our own ${money(UPKEEP_PER_MONTH)} a month for power, water and yard care.`,
  };
}

/**
 * Florida's property tax calendar (F.S. 197.162, 197.333, 197.402, 197.502), with the
 * county's own certificate sale line passed in.
 */
export function taxCalendar(certificateSale: DateItem): DateItem[] {
  return [
    { when: 'Nov 1', what: 'Tax bills go out. Paying in November saves 4%, then 3% in December, 2% in January and 1% in February.' },
    { when: 'Mar 31', what: 'Last day to pay the full bill before it is late.' },
    { when: 'Apr 1', what: 'Unpaid taxes become delinquent and start adding interest and fees.' },
    certificateSale,
    { when: '2 years on', what: 'Whoever bought the certificate can apply for a tax deed, which can send the house to auction.' },
  ];
}
