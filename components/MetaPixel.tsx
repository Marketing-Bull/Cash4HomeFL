'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { metaPixelAllowed, trackMetaPageView } from '@/lib/meta-pixel';

/** Loads Meta's fbevents.js after the page is idle and sends a PageView on every route change. */
export function MetaPixel() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!metaPixelAllowed()) return;
    setAllowed(true);
    trackMetaPageView();
  }, [pathname]);

  if (!allowed) return null;
  return <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="lazyOnload" />;
}
