'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { trackGaLead } from '@/lib/ga';

/**
 * Fires the conversion when the thank-you page mounts:
 * - Vercel Analytics custom event "Lead Form Submit" (Vercel Dashboard → Analytics → Events)
 * - GA4 `generate_lead`, only when GA4 is configured and the visitor hasn't opted out
 * Neither event carries anything the seller typed.
 */
export function TrackConversion() {
  useEffect(() => {
    track('Lead Form Submit');
    trackGaLead();
  }, []);
  return null;
}
