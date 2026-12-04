import { hasOptedOut } from '@/lib/ga';

/**
 * Meta (Facebook) Pixel, loaded only when NEXT_PUBLIC_META_PIXEL_ID is set and the visitor hasn't
 * opted out. Uses the same opt-out switch as GA4 (the button on /privacy, and Global Privacy Control).
 *
 * autoConfig is off, so the pixel doesn't scan the page for buttons or form fields. Also keep
 * "Automatic advanced matching" OFF in Meta Events Manager: it would send hashed emails and phone
 * numbers from our forms, which the privacy policy says Meta doesn't receive.
 *
 * Housing ads on Meta must run under the Housing special ad category.
 */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: unknown;
  /** Stops fbevents.js from sending its own PageView on history.pushState; MetaPixel.tsx sends them. */
  disablePushState?: boolean;
};
type FbWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

export function metaPixelAllowed(): boolean {
  return Boolean(META_PIXEL_ID) && !hasOptedOut();
}

let initialised = false;

/** Sets up the fbq queue and init once. The script itself is loaded by components/MetaPixel.tsx. */
export function ensureFbq(): Fbq | null {
  if (!metaPixelAllowed()) return null;
  const w = window as FbWindow;
  if (!w.fbq) {
    // Meta's standard stub: queues calls until fbevents.js loads and replays them.
    const n: Fbq = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue!.push(args);
    } as Fbq;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    n.disablePushState = true;
    w.fbq = n;
    if (!w._fbq) w._fbq = n;
  }
  if (!initialised) {
    w.fbq('set', 'autoConfig', false, META_PIXEL_ID);
    w.fbq('init', META_PIXEL_ID);
    initialised = true;
  }
  return w.fbq ?? null;
}

export function trackMetaPageView() {
  ensureFbq()?.('track', 'PageView');
}

/** Standard Lead event. Sends no form contents: no name, phone, email or address. */
export function trackMetaLead() {
  ensureFbq()?.('track', 'Lead', { content_name: 'cash_offer' });
}
