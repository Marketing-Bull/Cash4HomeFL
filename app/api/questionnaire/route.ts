import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { Resend } from 'resend';
import { NOTIFY_FROM, NOTIFY_TO, escapeHtml, resendKey } from '@/lib/lead-notify';
import { LEAD_COOKIE, LEAD_FLAG_COOKIE, readLeadToken } from '@/lib/lead-token';
import { MAX_PHOTOS, MAX_UPLOAD_BYTES, NOTES_MAX, TEXT_MAX, allQuestions } from '@/lib/questionnaire';

export const runtime = 'nodejs';

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status });
}

/**
 * Receives the optional property questionnaire from /thank-you and emails it, with any
 * photos attached, to the same inbox as the lead. The lead itself was already sent by
 * /api/lead, so nothing here can lose it.
 */
export async function POST(request: Request) {
  const cookieStore = cookies();
  const lead = readLeadToken(cookieStore.get(LEAD_COOKIE)?.value);
  // Only someone who just submitted the cash offer form has this cookie.
  if (!lead) return json({ ok: false, error: 'no-lead' }, 401);

  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_UPLOAD_BYTES + 200_000) return json({ ok: false, error: 'too-large' }, 413);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return json({ ok: false, error: 'bad-request' }, 400);
  }

  // Honeypot, same idea as the lead form.
  if (String(formData.get('company') ?? '').trim()) return json({ ok: true });

  let raw: Record<string, unknown> = {};
  try {
    raw = JSON.parse(String(formData.get('answers') ?? '{}'));
  } catch {
    raw = {};
  }

  // Keep only known questions and known options, so the email can't carry anything else.
  const rows: { label: string; value: string }[] = [];
  for (const q of allQuestions) {
    const value = raw[q.id];
    if (q.type === 'single' && typeof value === 'string' && q.options?.includes(value)) {
      rows.push({ label: q.label, value });
    } else if (q.type === 'multi' && Array.isArray(value)) {
      const picked = value.filter((v): v is string => typeof v === 'string' && !!q.options?.includes(v));
      if (picked.length) rows.push({ label: q.label, value: picked.join(', ') });
    } else if (q.type === 'text' && typeof value === 'string' && value.trim()) {
      rows.push({ label: q.label, value: value.trim().slice(0, TEXT_MAX) });
    }
  }
  const notes = String(formData.get('notes') ?? '').trim().slice(0, NOTES_MAX);
  const skippedAt = String(formData.get('skippedAt') ?? '').trim().slice(0, 40);

  const photos = formData
    .getAll('photos')
    .filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f && f.size > 0)
    .filter((f) => !f.type || f.type.startsWith('image/'))
    .slice(0, MAX_PHOTOS);

  let total = 0;
  const attachments: { filename: string; content: Buffer }[] = [];
  for (const [i, file] of photos.entries()) {
    total += file.size;
    if (total > MAX_UPLOAD_BYTES) break;
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/heic' ? 'heic' : 'jpg';
    attachments.push({
      filename: `${lead.id}-photo-${i + 1}.${ext}`,
      content: Buffer.from(await file.arrayBuffer()),
    });
  }

  if (!rows.length && !notes && !attachments.length) {
    return json({ ok: true, empty: true });
  }

  const key = resendKey();
  if (!key) {
    console.warn('RESEND_API_KEY / RESEND_API is not set — questionnaire email not sent', { lead: lead.id });
    return json({ ok: false, error: 'not-configured' }, 500);
  }

  const cell = 'padding:8px 12px;border-bottom:1px solid #e2e8f0;vertical-align:top';
  const head = 'padding:8px 12px;font-weight:600;background:#f1f5f9;width:220px;vertical-align:top';
  const row = (label: string, value: string) =>
    `<tr><td style="${head}">${escapeHtml(label)}</td><td style="${cell}">${escapeHtml(value)}</td></tr>`;

  const html = `
<h2 style="margin:0 0 6px;font-family:sans-serif">Property details for lead ${escapeHtml(lead.id)}</h2>
<p style="margin:0 0 16px;font-family:sans-serif;color:#475569">The seller filled in the optional questionnaire after submitting the cash offer form.${
    skippedAt ? ` They stopped early (at “${escapeHtml(skippedAt)}”), so some answers are blank.` : ''
  }</p>
<table style="border-collapse:collapse;font-family:sans-serif;font-size:15px;width:100%;max-width:640px;margin-bottom:20px">
  ${row('Address', lead.address || '—')}
  ${row('Phone', lead.phone || '—')}
  ${row('Email', lead.email || '—')}
  ${row('Lead ID', lead.id)}
</table>
<table style="border-collapse:collapse;font-family:sans-serif;font-size:15px;width:100%;max-width:640px">
  ${rows.map((r) => row(r.label, r.value)).join('\n  ')}
  ${notes ? row('Anything else', notes) : ''}
  ${row('Photos', attachments.length ? `${attachments.length} attached` : 'None')}
</table>
  `.trim();

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: NOTIFY_FROM,
      to: NOTIFY_TO,
      // "Re:" + the lead email's subject keeps both in one conversation in most inboxes.
      subject: `Re: ${lead.subject}`,
      html,
      attachments,
    });
    if (error) {
      console.error('Questionnaire email failed:', error.message);
      return json({ ok: false, error: 'send-failed' }, 502);
    }
  } catch (err) {
    console.error('Questionnaire email failed:', err);
    return json({ ok: false, error: 'send-failed' }, 502);
  }

  // Done: stop offering the questionnaire on this browser.
  const response = json({ ok: true, photos: attachments.length });
  response.cookies.set(LEAD_COOKIE, '', { path: '/api/questionnaire', maxAge: 0 });
  response.cookies.set(LEAD_FLAG_COOKIE, '', { path: '/', maxAge: 0 });
  return response;
}
