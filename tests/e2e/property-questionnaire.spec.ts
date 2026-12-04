import { test, expect } from '@playwright/test';

// 1x1 transparent PNG, enough to exercise the photo picker.
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64',
);

test.describe('Property questionnaire on /thank-you', () => {
  test('hidden when nobody just submitted the form', async ({ page }) => {
    await page.goto('/thank-you');
    await expect(page.getByRole('heading', { name: /thank you/i })).toBeVisible();
    await expect(page.locator('#pq-title')).toHaveCount(0);
  });

  test('a real lead submission shows it, and the API ties it to that lead', async ({ page, request }) => {
    await page.goto('/');
    await page.locator('.lead-form').scrollIntoViewIfNeeded();
    await page.locator('input[name="address"]').fill('123 Test St, West Palm Beach, FL');
    await page.locator('input[name="phone"]').fill('(561) 555-0100');
    await page.locator('input[name="email"]').fill('test@example.com');
    await page.locator('.lead-form button[type="submit"]').click();
    await expect(page).toHaveURL(/\/thank-you$/);
    await expect(page.locator('#pq-title')).toBeVisible();

    // Without the lead cookie the API refuses; with it, it gets past the lead check.
    const anonymous = await request.post('/api/questionnaire', { multipart: { answers: '{}' } });
    expect(anonymous.status()).toBe(401);
    const withLead = await page.request.post('/api/questionnaire', { multipart: { answers: '{}' } });
    expect(withLead.status()).not.toBe(401);
  });

  test('tap through, add a photo, and send', async ({ page, context }) => {
    await context.addCookies([{ name: 'c4h_q', value: '1', url: 'http://localhost:3000' }]);
    let posted = '';
    await page.route('/api/questionnaire', async (route) => {
      posted = route.request().postDataBuffer()?.toString('latin1') ?? '';
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    });
    await page.goto('/thank-you');

    await page.getByRole('button', { name: 'Single-family house' }).click();
    await page.getByRole('button', { name: '3', exact: true }).first().click();
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: 'Mold' }).click();
    await page.getByRole('button', { name: 'Roof leaks' }).click();
    await page.getByRole('button', { name: 'None that I know of' }).click();
    await expect(page.getByRole('button', { name: 'Mold' })).toHaveAttribute('aria-pressed', 'false');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: 'Tenants' }).click();
    await page.getByRole('button', { name: /next/i }).click();

    await page.locator('input[type="file"]').setInputFiles({ name: 'front.png', mimeType: 'image/png', buffer: PNG });
    await expect(page.locator('img[alt="Photo 1"]')).toBeVisible();
    await page.getByRole('button', { name: /send my answers/i }).click();

    await expect(page.getByRole('heading', { name: /thanks, that really helps/i })).toBeVisible();
    expect(posted).toContain('Single-family house');
    expect(posted).toContain('None that I know of');
    expect(posted).not.toContain('"Mold"');
    expect(posted).toContain('name="photos"');
  });

  test('skip with no answers sends nothing and still thanks them', async ({ page, context }) => {
    await context.addCookies([{ name: 'c4h_q', value: '1', url: 'http://localhost:3000' }]);
    let calls = 0;
    await page.route('/api/questionnaire', (route) => {
      calls += 1;
      return route.fulfill({ status: 200, body: '{"ok":true}' });
    });
    await page.goto('/thank-you');
    // The questionnaire comes first; the thank-you hero shows once they skip.
    await expect(page.getByRole('heading', { level: 1, name: /tell us about the home/i })).toBeVisible();
    await page.getByRole('button', { name: /skip/i }).click();
    await expect(page.getByRole('heading', { name: /no problem/i })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: /thank you/i })).toBeVisible();
    expect(calls).toBe(0);
  });
});
