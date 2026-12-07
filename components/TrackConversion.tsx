'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { trackGaLead } from '@/lib/ga';
import { trackMetaLead } from '@/lib/meta-pixel';

/**
 * Fires the conversion when the thank-you page mounts:
 * - Vercel Analytics custom event "Lead Form Submit" (Vercel Dashboard → Analytics → Events)
 * - GA4 `generate_lead`, only when GA4 is configured and the visitor hasn't opted out
 * - Meta Pixel `Lead`, under the same conditions
 * Neither event carries anything the seller typed.
 */
export function TrackConversion() {
  useEffect(() => {
    track('Lead Form Submit');
    trackGaLead();
    trackMetaLead();
  }, []);
  return null;
}
