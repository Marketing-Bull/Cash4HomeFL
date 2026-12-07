'use client';

import { useMemo, useState } from 'react';
import { CASH_CLOSE_DAYS, UPKEEP_PER_MONTH, counties, holdingCost, money, moneyCents } from './data';
import styles from './guide.module.css';

type Inputs = {
  countySlug: string;
  annualTax: string;
  annualInsurance: string;
  monthlyHoa: string;
  monthlyMortgage: string;
  monthlyUpkeep: string;
  daysOnMarket: string;
};

function defaultsFor(slug: string): Inputs {
  const county = counties.find((c) => c.slug === slug) ?? counties[0];
  const cost = holdingCost(county);
  return {
    countySlug: county.slug,
    annualTax: String(cost.annualTax),
    annualInsurance: String(county.homeInsurance),
    monthlyHoa: '0',
    monthlyMortgage: '0',
    monthlyUpkeep: String(UPKEEP_PER_MONTH),
    daysOnMarket: String(county.singleFamily.daysToSale),
  };
}

const num = (value: string) => {
  const parsed = Number(value.replace(/[$,\s]/g, ''));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export default function HoldingCostCalculator() {
  const [inputs, setInputs] = useState<Inputs>(() => defaultsFor(counties[0].slug));

  const result = useMemo(() => {
    const monthly =
      num(inputs.annualTax) / 12 +
      num(inputs.annualInsurance) / 12 +
      num(inputs.monthlyHoa) +
      num(inputs.monthlyMortgage) +
      num(inputs.monthlyUpkeep);
    const perDay = (monthly * 12) / 365;
    const days = num(inputs.daysOnMarket);
    return {
      perDay,
      listing: perDay * days,
      cash: perDay * CASH_CLOSE_DAYS.max,
      difference: perDay * Math.max(days - CASH_CLOSE_DAYS.max, 0),
      days,
    };
  }, [inputs]);

  const set = (key: keyof Inputs) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setInputs((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <div className={styles.calc}>
      <div className={styles.calcField}>
        <label htmlFor="calc-county">County</label>
        <select
          id="calc-county"
          value={inputs.countySlug}
          onChange={(event) => setInputs(defaultsFor(event.target.value))}
        >
          {counties.map((county) => (
            <option key={county.slug} value={county.slug}>
              {county.name} County
            </option>
          ))}
        </select>
        <small>Picking a county fills in its averages. Replace any of them with your own numbers.</small>
      </div>

      <div className={styles.calcGrid}>
        <div className={styles.calcField}>
          <label htmlFor="calc-tax">Property tax, per year</label>
          <input id="calc-tax" inputMode="decimal" value={inputs.annualTax} onChange={set('annualTax')} />
        </div>
        <div className={styles.calcField}>
          <label htmlFor="calc-ins">Home insurance, per year</label>
          <input id="calc-ins" inputMode="decimal" value={inputs.annualInsurance} onChange={set('annualInsurance')} />
        </div>
        <div className={styles.calcField}>
          <label htmlFor="calc-hoa">HOA or condo fee, per month</label>
          <input id="calc-hoa" inputMode="decimal" value={inputs.monthlyHoa} onChange={set('monthlyHoa')} />
        </div>
        <div className={styles.calcField}>
          <label htmlFor="calc-mortgage">Mortgage payment, per month</label>
          <input id="calc-mortgage" inputMode="decimal" value={inputs.monthlyMortgage} onChange={set('monthlyMortgage')} />
        </div>
        <div className={styles.calcField}>
          <label htmlFor="calc-upkeep">Utilities, lawn and upkeep, per month</label>
          <input id="calc-upkeep" inputMode="decimal" value={inputs.monthlyUpkeep} onChange={set('monthlyUpkeep')} />
        </div>
        <div className={styles.calcField}>
          <label htmlFor="calc-days">Days from listing to closing</label>
          <input id="calc-days" inputMode="numeric" value={inputs.daysOnMarket} onChange={set('daysOnMarket')} />
        </div>
      </div>

      <div className={styles.calcResult} aria-live="polite">
        <div>
          <span>Cost per day</span>
          <strong>{moneyCents(result.perDay)}</strong>
        </div>
        <div>
          <span>Over {result.days || 0} days on the market</span>
          <strong>{money(result.listing)}</strong>
        </div>
        <div>
          <span>Over {CASH_CLOSE_DAYS.max} days to a cash close</span>
          <strong>{money(result.cash)}</strong>
        </div>
        <div>
          <span>Difference</span>
          <strong>{money(result.difference)}</strong>
        </div>
      </div>
      <p className={styles.calcNote}>
        An estimate, not a quote. It counts carrying costs only, not repairs, agent commission or price cuts. The cash side uses
        {' '}{CASH_CLOSE_DAYS.max} days, the slow end of our usual {CASH_CLOSE_DAYS.min} to {CASH_CLOSE_DAYS.max} day close.
      </p>
    </div>
  );
}
