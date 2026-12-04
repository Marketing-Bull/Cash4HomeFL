'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { GA_ID, analyticsAllowed, ensureGtag } from '@/lib/ga';

/** Loads gtag.js after the page is idle, and only for visitors who haven't opted out. */
export function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (analyticsAllowed()) {
      ensureGtag();
      setAllowed(true);
    }
  }, []);

  if (!allowed) return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="lazyOnload" />;
}
