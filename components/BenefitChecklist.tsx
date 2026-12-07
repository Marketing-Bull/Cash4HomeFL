import { sellerBenefitChecklist } from '@/lib/benefits';

/** Compact checklist for next to the form and inside calls to action. */
export function BenefitChecklist({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <ul className={`benefit-checklist benefit-checklist--${tone}`} aria-label="What you get">
      {sellerBenefitChecklist.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
