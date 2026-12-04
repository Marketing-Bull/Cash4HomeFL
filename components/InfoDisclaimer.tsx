type InfoDisclaimerProps = {
  /** What the page covers, e.g. "Florida auctions and licensing". */
  topic?: string;
  className?: string;
};

/**
 * "For information only" notice for pages that talk about laws, auctions or licenses.
 * Plain text, no links, so it reads the same everywhere it appears.
 */
export function InfoDisclaimer({ topic, className }: InfoDisclaimerProps) {
  return (
    <aside className={`info-disclaimer${className ? ` ${className}` : ''}`} role="note" aria-label="Disclaimer">
      <p>
        <strong>For information only.</strong>{' '}
        {topic ? `What this page says about ${topic} is general information` : 'Everything on this page is general information'}, not
        legal, tax or financial advice. Laws, rules and licensing requirements change and depend on your situation. Talk to a
        Florida real estate attorney or other licensed professional before you make a decision or sign anything.
      </p>
    </aside>
  );
}
