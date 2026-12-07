'use client';

import { useEffect, useState } from 'react';
import { OPTOUT_COOKIE, setAnalyticsOptOut } from '@/lib/ga';

/** The "Turn off analytics" control on /privacy. */
export function AnalyticsOptOut() {
  const [optedOut, setOptedOut] = useState<boolean | null>(null);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setOptedOut(document.cookie.split('; ').some((c) => c === `${OPTOUT_COOKIE}=1`));
    setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
  }, []);

  if (optedOut === null) return null;

  if (gpc) {
    return (
      <p className="analytics-optout" role="status">
        Your browser sends a Global Privacy Control signal, so Google Analytics and the Meta Pixel are already off for you on this site.
      </p>
    );
  }

  return (
    <div className="analytics-optout">
      <p role="status">
        Google Analytics and the Meta Pixel are <strong>{optedOut ? 'off' : 'on'}</strong> for you on this browser.
      </p>
      <button
        type="button"
        className="button button--ghost"
        onClick={() => {
          setAnalyticsOptOut(!optedOut);
          setOptedOut(!optedOut);
        }}
      >
        {optedOut ? 'Turn tracking back on' : 'Turn off tracking'}
      </button>
    </div>
  );
}
