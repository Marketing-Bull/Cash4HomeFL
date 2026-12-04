/**
 * Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set and the visitor hasn't opted out.
 *
 * Opt-out signals honoured:
 * - the `c4h_analytics_optout` cookie, set by the "Turn off analytics" button on /privacy
 * - Global Privacy Control (navigator.globalPrivacyControl), sent by some browsers and extensions
 *
 * Ads storage and ad personalisation are always denied: the site runs no Google Ads remarketing.
 * If that changes, the privacy policy has to change first.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';
export const OPTOUT_COOKIE = 'c4h_analytics_optout';

type Gtag = (...args: unknown[]) => void;
type GaWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

export function hasOptedOut(): boolean {
  if (typeof document === 'undefined') return true;
  if (document.cookie.split('; ').some((c) => c === `${OPTOUT_COOKIE}=1`)) return true;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true;
}

export function analyticsAllowed(): boolean {
  return Boolean(GA_ID) && !hasOptedOut();
}

let initialised = false;

/** Sets up dataLayer, consent defaults and config once. Safe to call from any component. */
export function ensureGtag(): Gtag | null {
  if (!analyticsAllowed()) return null;
  const w = window as GaWindow;
  if (!initialised) {
    w.dataLayer = w.dataLayer || [];
    // gtag.js only reads `arguments` objects from the queue, so this must stay a function expression.
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    w.gtag('js', new Date());
    w.gtag('config', GA_ID, { anonymize_ip: true, allow_google_signals: false });
    initialised = true;
  }
  return w.gtag ?? null;
}

/** GA4's recommended lead event. Sends no form contents: no name, phone, email or address. */
export function trackGaLead() {
  ensureGtag()?.('event', 'generate_lead', { form_name: 'cash_offer' });
}

/** One switch for every tracking tool that sets cookies: GA4 and the Meta Pixel. */
export function setAnalyticsOptOut(optOut: boolean) {
  const maxAge = optOut ? 60 * 60 * 24 * 365 : 0;
  document.cookie = `${OPTOUT_COOKIE}=1; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
  if (GA_ID) {
    // Google's documented kill switch for the current page; cleared again when the visitor opts back in.
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = optOut;
  }
  // Meta Pixel: revoke stops it sending for the rest of this visit; grant resumes it if it was loaded.
  // (If the pixel never loaded because the visitor had opted out, it loads on the next page.)
  const fbq = (window as Window & { fbq?: (...a: unknown[]) => void }).fbq;
  fbq?.('consent', optOut ? 'revoke' : 'grant');
}
