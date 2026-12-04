import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

/**
 * A signed, short-lived cookie that ties the optional property questionnaire on
 * /thank-you back to the lead that was just submitted. It lives only in the
 * seller's own browser (httpOnly), so lead details never go into a URL or log.
 */
export const LEAD_COOKIE = 'c4h_lead';
/** Readable by the page, holds no details: it only tells /thank-you to show the questionnaire. */
export const LEAD_FLAG_COOKIE = 'c4h_q';
export const LEAD_COOKIE_MAX_AGE = 60 * 60 * 6; // 6 hours

export type LeadTokenPayload = {
  id: string;
  address: string;
  phone: string;
  email: string;
  subject: string;
  at: string;
};

function secret(): string {
  return (
    process.env.LEAD_TOKEN_SECRET ??
    process.env.RESEND_API_KEY ??
    process.env.RESEND_API ??
    'cash4homefl-dev-only'
  );
}

function sign(body: string): string {
  return createHmac('sha256', secret()).update(body).digest('base64url');
}

export function newLeadId(): string {
  // e.g. C4H-7KQ2XM: short enough to read out on a call, easy to search the inbox for.
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const bytes = randomBytes(6);
  return `C4H-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('')}`;
}

export function createLeadToken(payload: LeadTokenPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function readLeadToken(token: string | undefined): LeadTokenPayload | null {
  if (!token) return null;
  const [body, mac] = token.split('.');
  if (!body || !mac) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as LeadTokenPayload;
    return typeof payload?.id === 'string' ? payload : null;
  } catch {
    return null;
  }
}
