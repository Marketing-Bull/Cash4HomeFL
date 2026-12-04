'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { metaPixelAllowed, trackMetaPageView } from '@/lib/meta-pixel';

/**
 * Loads Meta's fbevents.js after the page is idle and sends the first PageView. Later client-side
 * navigations are counted by the pixel itself: it records a PageView on each history.pushState.
 * Don't add a manual PageView per route here, or every navigation is counted twice.
 */
export function MetaPixel() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!metaPixelAllowed()) return;
    setAllowed(true);
    trackMetaPageView();
  }, []);

  if (!allowed) return null;
  return <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="lazyOnload" />;
}
