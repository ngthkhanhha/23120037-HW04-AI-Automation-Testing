import { test, expect } from '@playwright/test';
import { cases, resetLockout, readLockout, runTimestamp, studentId, tagRun, verifyRunTag } from './support.js';

const base = process.env.WEB_URL || 'http://localhost:5173';
for (const tc of cases('fr02-login.json')) {
  test(`${tc.id} ${tc.kind} | Run by: ${studentId} | ${runTimestamp}`, async ({ page }, testInfo) => {
    await tagRun(page);
    await resetLockout(tc.email);
    await page.goto(`${base}/login`);
    await verifyRunTag(page);
    const fields = page.locator('form input');
    if (tc.expected === 'lockout') {
      try {
        for (let attempt = 1; attempt <= 3; attempt++) {
          await fields.nth(0).fill(tc.email);
          await fields.nth(1).fill(tc.password);
          await page.getByRole('button', { name: 'Sign In' }).click();
          await expect(page.locator('.bg-red-100')).toBeVisible();
          const state = await readLockout(tc.email);
          expect(state.login_attempts).toBe(attempt);
          expect(Boolean(state.locked_until)).toBe(attempt === 3);
          if (attempt === 3 && state.locked_until) {
            const seconds = (Date.parse(state.locked_until) - Date.now()) / 1000;
            expect(seconds).toBeGreaterThan(25);
            expect(seconds).toBeLessThanOrEqual(31);
          }
        }
      } catch (error) {
        const artifact = testInfo.outputPath('FR02-lockout-boundary.png');
        await page.screenshot({ path: artifact, fullPage: true });
        await testInfo.attach('FR02 lockout evidence', { path: artifact, contentType: 'image/png' });
        throw error;
      } finally {
        await resetLockout(tc.email);
        const cleanedState = await readLockout(tc.email);
        expect(cleanedState.login_attempts).toBe(0);
        expect(cleanedState.locked_until).toBeNull();
      }
      return;
    }
    await fields.nth(0).fill(tc.email);
    await fields.nth(1).fill(tc.password);
    if (tc.expected === 'required') {
      await expect(fields.nth(tc.email ? 1 : 0)).toHaveAttribute('required', '');
      await expect(page).toHaveURL(/\/login$/);
      return;
    }
    await page.getByRole('button', { name: 'Sign In' }).click();
    if (tc.expected === 'success') {
      await expect(page).toHaveURL(`${base}/`);
      await expect.poll(() => page.evaluate(() => localStorage.getItem('token'))).not.toBeNull();
    } else {
      await expect(page.locator('.bg-red-100')).toBeVisible();
      for (const secret of [tc.email, tc.password].filter(Boolean)) {
        await expect(page.locator('.bg-red-100')).not.toContainText(secret);
      }
      await expect(page).toHaveURL(/\/login$/);
      await expect.poll(() => page.evaluate(() => localStorage.getItem('token'))).toBeNull();
    }
  });
}
