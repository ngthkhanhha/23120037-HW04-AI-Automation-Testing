import { test, expect } from '@playwright/test';
import { cases, resetLockout, runTimestamp, studentId, tagRun, verifyRunTag } from './support.js';

for (const tc of cases('fr14-categories.json')) {
  test(`${tc.id} ${tc.kind} | Run by: ${studentId} | ${runTimestamp}`, async ({ page }, testInfo) => {
    await tagRun(page);
    const base = process.env.ADMIN_URL || 'http://localhost:5174';
    const uniqueName = tc.name ? `${tc.name}-${Date.now()}-${Math.floor(Math.random() * 10000)}` : '';
    await resetLockout(process.env.ADMIN_EMAIL || 'admin@eshop.com');
    await page.goto(base);
    await verifyRunTag(page);
    if (await page.getByRole('button', { name: 'Login' }).count()) {
      await page.getByPlaceholder('Email').fill(process.env.ADMIN_EMAIL || 'admin@eshop.com');
      await page.getByPlaceholder('Password').fill(process.env.ADMIN_PASSWORD || 'Admin123!');
      await page.getByRole('button', { name: 'Login' }).click();
    }
    await expect(page.getByRole('heading', { name: 'EShop Admin' })).toBeVisible();
    await page.locator('ul li').nth(1).click();
    const nameInput = page.locator('form input');
    const addButton = page.locator('form button');
    if (tc.action === 'list') {
      await expect(page.getByRole('heading', { level: 2 })).toBeVisible();
      await expect.poll(() => page.locator('table tbody tr').count()).toBeGreaterThan(0);
      await expect(page.getByText('Laptop', { exact: true })).toBeVisible();
      return;
    }
    if (tc.action === 'empty-submit') {
      const before = await page.locator('table tbody tr').count();
      const postResponse = page.waitForResponse(response => response.request().method() === 'POST' && response.url().includes('/api/categories'));
      const refreshResponse = page.waitForResponse(response => response.request().method() === 'GET' && response.url().includes('/api/categories'));
      await addButton.click();
      await postResponse;
      await refreshResponse;
      try {
        await expect(page.locator('table tbody tr')).toHaveCount(before);
      } catch (error) {
        const artifact = testInfo.outputPath('FR14-empty-category-violation.png');
        await page.screenshot({ path: artifact, fullPage: true });
        await testInfo.attach('FR14 empty category evidence', { path: artifact, contentType: 'image/png' });
        throw error;
      } finally {
        const rows = page.locator('table tbody tr');
        if (await rows.count() > before) {
          const lastRow = rows.last();
          await lastRow.getByRole('button').click();
        }
      }
      return;
    }
    await nameInput.fill(uniqueName);
    await addButton.click();
    const row = page.locator('table tbody tr').filter({ hasText: uniqueName });
    await expect(row.first()).toBeVisible();
    await expect(row.first().locator('td').first()).toHaveText(/^#\d+$/);
    if (tc.action === 'create-twice') {
      await expect(page.getByText(uniqueName, { exact: true })).toBeVisible();
      await nameInput.fill(uniqueName);
      await addButton.click();
      await expect(page.getByText(uniqueName, { exact: true })).toHaveCount(2);
      await row.first().getByRole('button').click();
      await row.first().getByRole('button').click();
    } else if (tc.action === 'create-delete') {
      await row.getByRole('button').click();
      await expect(page.getByText(uniqueName, { exact: true })).toHaveCount(0);
    } else {
      await expect(page.getByText(uniqueName, { exact: true })).toBeVisible();
      if (tc.action === 'create-refresh') {
        await page.reload();
        await page.locator('ul li').nth(1).click();
        await expect(page.getByText(uniqueName, { exact: true })).toBeVisible();
      }
      if (tc.kind === 'xss-safe-render') {
        await expect(page.locator('table script')).toHaveCount(0);
        await expect.poll(() => page.evaluate(() => window.hw4xss)).toBeUndefined();
      }
      if (tc.kind === 'whitespace-name') {
        await expect(page.locator('table tbody tr').filter({ hasText: uniqueName })).toBeVisible();
      }
      await row.getByRole('button').click();
    }
  });
}
