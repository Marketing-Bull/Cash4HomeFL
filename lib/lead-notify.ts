// Lead notifications go to every address here; service@ is the Marketing Bull lead inbox.
export const NOTIFY_TO = ['hello@getmarketingbull.com', 'service@getmarketingbull.com'];
export const NOTIFY_FROM = 'Cash4HomeFL Leads <leads@getmarketingbull.com>';

export function resendKey(): string | undefined {
  // Vercel stores the key as RESEND_API on this project; accept either name.
  return process.env.RESEND_API_KEY ?? process.env.RESEND_API;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
