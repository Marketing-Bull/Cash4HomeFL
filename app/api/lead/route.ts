import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { NOTIFY_FROM, NOTIFY_TO, escapeHtml, resendKey as getResendKey } from '@/lib/lead-notify';
import { SMS_CONSENT_TEXT, SMS_CONSENT_VERSION } from '@/lib/consent';
import {
  LEAD_COOKIE,
  LEAD_COOKIE_MAX_AGE,
  LEAD_FLAG_COOKIE,
  createLeadToken,
  newLeadId,
} from '@/lib/lead-token';

export async function POST(request: Request) {
  const formData = await request.formData();
  const field = (name: string) => String(formData.get(name) ?? '').trim();

  const address = field('address');
  const honeypot = field('company');

  // PII stays out of the redirect URL (and therefore out of logs/history).
  const thankYou = () => NextResponse.redirect(new URL('/thank-you', request.url), 303);

  // Bots that fill the hidden field get a fake success and no forwarding.
  if (honeypot) return thankYou();

  const phone = field('phone');
  const email = field('email');
  const city = field('city');
  const state = field('state');
  const zip = field('zip');
  const pageUrl = request.headers.get('referer') ?? '';
  // Optional, unticked by default. Recorded with the exact wording the seller saw.
  const smsConsent = field('sms_consent') === 'yes';
  const submittedAt = new Date().toISOString();
  // Ties the optional questionnaire on /thank-you back to this lead (same ID in both emails).
  const leadId = newLeadId();
  const subject = `[Cash4HomeFL] New lead: ${address || '(no address)'} · ${leadId}`;

  // ── Resend email notification ──────────────────────────────────────────────
  const resendKey = getResendKey();
  if (resendKey) {
    const resend = new Resend(resendKey);
    // Everything below came from a public form: escape it so it can't inject HTML into the email.
    const e = escapeHtml;
    const locationLine = e([city, state, zip].filter(Boolean).join(', '));
    const consentCell = smsConsent
      ? `<strong>Yes</strong> (ticked) at ${e(submittedAt)}, wording v${SMS_CONSENT_VERSION}:<br><em>${e(SMS_CONSENT_TEXT)}</em>`
      : '<strong>No</strong>. Box not ticked: call back about this request only, no automated texts or marketing.';
    try {
      const { error } = await resend.emails.send({
        from: NOTIFY_FROM,
        to: NOTIFY_TO,
        subject,
        html: `
<h2 style="margin:0 0 16px;font-family:sans-serif">New Cash4HomeFL Lead</h2>
<table style="border-collapse:collapse;font-family:sans-serif;font-size:15px;width:100%;max-width:560px">
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9;width:130px">Address</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${e(address) || '—'}</td></tr>
  ${locationLine ? `<tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">City / ZIP</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${locationLine}</td></tr>` : ''}
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">Phone</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${phone ? `<a href="tel:${e(phone)}">${e(phone)}</a>` : '—'}</td></tr>
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">Email</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${email ? `<a href="mailto:${e(email)}">${e(email)}</a>` : '—'}</td></tr>
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">Source page</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${e(pageUrl) || '—'}</td></tr>
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">Text consent</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${consentCell}</td></tr>
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">Submitted</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${submittedAt}</td></tr>
  <tr><td style="padding:8px 12px;font-weight:600;background:#f1f5f9">Lead ID</td><td style="padding:8px 12px">${leadId}</td></tr>
</table>
        `.trim(),
      });
      if (error) console.error('Resend email failed:', error.message);
    } catch (err) {
      console.error('Resend email failed:', err);
    }
  } else {
    console.warn('RESEND_API_KEY / RESEND_API is not set — lead email not sent', { address });
  }

  // The lead is already sent. These cookies only let /thank-you offer the optional
  // property questionnaire and attach its answers to this same lead.
  const response = thankYou();
  const secure = new URL(request.url).protocol === 'https:';
  response.cookies.set(
    LEAD_COOKIE,
    createLeadToken({ id: leadId, address, phone, email, subject, at: submittedAt }),
    { httpOnly: true, sameSite: 'lax', secure, path: '/api/questionnaire', maxAge: LEAD_COOKIE_MAX_AGE },
  );
  response.cookies.set(LEAD_FLAG_COOKIE, '1', {
    httpOnly: false,
    sameSite: 'lax',
    secure,
    path: '/',
    maxAge: LEAD_COOKIE_MAX_AGE,
  });
  return response;
}
