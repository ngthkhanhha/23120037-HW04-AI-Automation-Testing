import { test, expect } from '@playwright/test';
import { cases, runTimestamp, studentId, tagRun, verifyRunTag } from './support.js';

for (const tc of cases('fr08-checkout.json')) {
  test(`${tc.id} ${tc.kind} | Run by: ${studentId} | ${runTimestamp}`, async ({ page }, testInfo) => {
    await tagRun(page);
    const base = process.env.WEB_URL || 'http://localhost:5173';
    const products = tc.items.flatMap((item, i) => Array.from({ length: item.quantity }, (_, n) => ({ ...item, id: `${i}-${n}`, quantity: 1, imageUrl: '', category_id: 1 })));
    await page.route('**/api/products**', route => route.fulfill({ json: products }));
    await page.route('**/api/login', route => route.fulfill({ json: { token: 'hw4-ui-test-token', user: { id: 9001, name: 'HW4 Test', email: 'test@eshop.com', role: 'user' } } }));
    await page.route('**/api/users/me', route => route.fulfill({ json: { id: 9001, name: 'HW4 Test', email: 'test@eshop.com', role: 'user' } }));
    let checkoutPayload;
    await page.route('**/api/checkout', async route => {
      checkoutPayload = route.request().postDataJSON();
      await route.fulfill({ status: 200, json: { message: 'accepted', orderId: 1000 + Number(tc.id.slice(1)) } });
    });
    await page.goto(`${base}/login`);
    await verifyRunTag(page);
    const fields = page.locator('form input');
    await fields.nth(0).fill('test@eshop.com');
    await fields.nth(1).fill('Test1234!');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(base + '/');
    for (let i = 0; i < products.length; i++) await page.locator('.grid button').nth(i).click();
    await page.locator('nav a[href="/cart"]').click();
    if (!tc.items.length) {
      await expect(page.getByText(/trống|trá»‘ng/i)).toBeVisible();
      return;
    }
    await page.locator('button').last().click();
    await expect(page).toHaveURL(`${base}/checkout`);
    await expect(page.getByRole('heading', { level: 2 })).toBeVisible();
    await expect(page.getByText(tc.items[0].name, { exact: false }).first()).toBeVisible();
    const expectedLineCount = tc.items.reduce((count, item) => count + item.quantity, 0);
    await expect(page.locator('ul li')).toHaveCount(expectedLineCount);
    const totalInput = page.locator('input[type=number]').first();
    await expect(totalInput).toHaveValue(String(tc.expectedTotal));
    if (tc.probeEditableTotal) {
      await totalInput.fill(String(tc.probeEditableTotal));
      const attemptedTotal = await totalInput.inputValue();
      const artifact = testInfo.outputPath('FR08-editable-checkout-total.png');
      await page.screenshot({ path: artifact, fullPage: true });
      await testInfo.attach('FR08 editable total evidence', { path: artifact, contentType: 'image/png' });
      expect(attemptedTotal).toBe(String(tc.expectedTotal));
    }
    await page.locator('button').last().click();
    await expect.poll(() => checkoutPayload).toBeTruthy();
    expect(checkoutPayload.items).toHaveLength(expectedLineCount);
    expect(checkoutPayload.total_amount).toBe(tc.expectedTotal);
    await expect(page.locator('h2.text-green-600')).toBeVisible();
  });
}
