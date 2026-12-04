/**
 * Market and holding-cost figures for the "cost of waiting to sell" guide.
 * Every number here comes from a source listed in `sources` (page.tsx). When you refresh
 * the data, update DATA_MONTH and every figure together, and keep the sources' dates in step.
 *
 * Market data: MIAMI REALTORS + RWorld "Monthly Market Detail - October 2026" county reports
 *   (single-family and townhouses/condos), published Nov 2026.
 * Tax rate: Florida Department of Revenue, 2025 County Profiles. Average rate =
 *   school taxes levied / school taxable value + all other ad valorem taxes / county taxable value.
 * Insurance: Florida OIR Property Insurance Stability Report, July 1, 2026 (data as of March 31, 2026),
 *   average homeowners premium including wind, and condo unit owners premium including wind.
 */

export const DATA_MONTH = 'October 2026';

/** Cash4HomeFL's own close window, as stated across the site (lib/benefits.ts). */
export const CASH_CLOSE_DAYS = { min: 7, max: 30 } as const;

/** Our assumption for power, water, lawn, pool and small upkeep on a house that's for sale. */
export const UPKEEP_PER_MONTH = 350;

export type CountyMarket = {
  slug: string;
  name: string;
  /** Average total property tax rate in mills (dollars per $1,000 of taxable value), 2025. */
  avgMills: number;
  /** County taxable value change, 2024 to 2025 (includes new construction). */
  taxableValueChange2025: string;
  /** Average homeowners premium incl. wind, OIR data as of Mar 31, 2026. */
  homeInsurance: number;
  /** Average condo unit owners premium incl. wind, same report. */
  condoInsurance: number;
  /** Change in average homeowners premium, OIR January 2026 report to July 2026 report, if reported. */
  insuranceChange2026?: string;
  singleFamily: MarketStats;
  condo: MarketStats;
};

export type MarketStats = {
  closedThisMonth: number;
  closedYearToDate: number;
  paidCashThisMonth: number;
  medianPrice: number;
  /** Median days from listing to accepted contract. */
  daysToContract: number;
  /** Median days from listing to closing. */
  daysToSale: number;
};

export const counties: CountyMarket[] = [
  {
    slug: 'palm-beach',
    name: 'Palm Beach',
    avgMills: 17.49,
    taxableValueChange2025: '8.1%',
    homeInsurance: 6323,
    condoInsurance: 2311,
    insuranceChange2026: '-1.4%',
    singleFamily: { closedThisMonth: 1080, closedYearToDate: 12415, paidCashThisMonth: 496, medianPrice: 682500, daysToContract: 37, daysToSale: 81 },
    condo: { closedThisMonth: 772, closedYearToDate: 8786, paidCashThisMonth: 461, medianPrice: 300000, daysToContract: 53, daysToSale: 95 },
  },
  {
    slug: 'broward',
    name: 'Broward',
    avgMills: 19.87,
    taxableValueChange2025: '8.1%',
    homeInsurance: 6136,
    condoInsurance: 1816,
    singleFamily: { closedThisMonth: 892, closedYearToDate: 10264, paidCashThisMonth: 227, medianPrice: 610000, daysToContract: 41, daysToSale: 78 },
    condo: { closedThisMonth: 858, closedYearToDate: 9329, paidCashThisMonth: 452, medianPrice: 240300, daysToContract: 65, daysToSale: 108 },
  },
  {
    slug: 'martin',
    name: 'Martin',
    avgMills: 16.06,
    taxableValueChange2025: '13.0%',
    homeInsurance: 5899,
    condoInsurance: 1765,
    insuranceChange2026: '-1.6%',
    singleFamily: { closedThisMonth: 144, closedYearToDate: 1846, paidCashThisMonth: 72, medianPrice: 628000, daysToContract: 50, daysToSale: 94 },
    condo: { closedThisMonth: 89, closedYearToDate: 939, paidCashThisMonth: 54, medianPrice: 235000, daysToContract: 45, daysToSale: 98 },
  },
  {
    slug: 'st-lucie',
    name: 'St. Lucie',
    avgMills: 21.59,
    taxableValueChange2025: '11.4%',
    homeInsurance: 3491,
    condoInsurance: 1582,
    insuranceChange2026: '-0.9%',
    singleFamily: { closedThisMonth: 389, closedYearToDate: 4559, paidCashThisMonth: 122, medianPrice: 399950, daysToContract: 49, daysToSale: 90 },
    condo: { closedThisMonth: 81, closedYearToDate: 846, paidCashThisMonth: 40, medianPrice: 320000, daysToContract: 56, daysToSale: 97 },
  },
];

/** Holding cost for a median-priced single-family house with no homestead exemption and no mortgage. */
export function holdingCost(county: CountyMarket) {
  const annualTax = Math.round((county.singleFamily.medianPrice * county.avgMills) / 1000);
  const monthlyTax = annualTax / 12;
  const monthlyInsurance = county.homeInsurance / 12;
  const monthly = monthlyTax + monthlyInsurance + UPKEEP_PER_MONTH;
  const perDay = (monthly * 12) / 365;
  const listingDays = county.singleFamily.daysToSale;
  return {
    annualTax,
    monthlyTax,
    monthlyInsurance,
    monthly,
    perDay,
    listingDays,
    listingCost: perDay * listingDays,
    cashCost: perDay * CASH_CLOSE_DAYS.max,
    difference: perDay * (listingDays - CASH_CLOSE_DAYS.max),
  };
}

export const money = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const count = (value: number) => value.toLocaleString('en-US');

/** Dollars and cents, for per-day figures so the shown math multiplies out. */
export const moneyCents = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
