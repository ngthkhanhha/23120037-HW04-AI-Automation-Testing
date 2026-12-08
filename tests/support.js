import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve as pathResolve } from 'node:path';
import { expect, test } from '@playwright/test';

const candidates = [
  process.env.ESHOP_DIR,
  pathResolve(process.cwd(), 'eshop-sut'),
  pathResolve(process.cwd(), '..', 'eshop-sut')
].filter(Boolean);
export const sutDir = candidates.find(path => existsSync(pathResolve(path, 'backend/package.json')));
if (!sutDir) throw new Error('EShop SUT not found. Set ESHOP_DIR to the EShop repository path.');
const backendRequire = createRequire(pathResolve(sutDir, 'backend/package.json'));
const sqlite3 = backendRequire('sqlite3').verbose();

export const studentId = process.env.STUDENT_ID || '23120037';
export const runTimestamp = process.env.RUN_TIMESTAMP || 'MISSING-ISO-TIMESTAMP';
export function cases(file) {
  return JSON.parse(readFileSync(new URL(`../test-data/${file}`, import.meta.url), 'utf8'));
}
export async function tagRun(page) {
  test.info().annotations.push({ type: 'run-metadata', description: `Run by: ${studentId} | ${runTimestamp}` });
  await page.addInitScript((id) => {
    document.addEventListener('DOMContentLoaded', () => {
      const tag = document.createElement('div');
      tag.textContent = `Run by: ${id} | ${new Date().toISOString()}`;
      tag.dataset.testRun = 'true';
      Object.assign(tag.style, { position: 'fixed', bottom: '0', right: '0', zIndex: '99999', background: '#fff', color: '#111', padding: '4px 8px', font: '12px monospace' });
      document.body.appendChild(tag);
    }, { once: true });
  }, studentId);
}
export async function verifyRunTag(page) {
  await expect(page.locator('[data-test-run="true"]')).toHaveText(
    new RegExp(`^Run by: ${studentId} \\| \\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$`),
  );
}
export async function assertVisibleText(page, text) {
  await expect(page.getByText(text, { exact: false }).first()).toBeVisible();
}
export function resetLockout(email) {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(pathResolve(sutDir, 'backend/database.sqlite'));
    db.run('UPDATE users SET login_attempts = 0, locked_until = NULL WHERE email = ?', [email], (error) => {
      db.close();
      if (error) reject(error); else resolve();
    });
  });
}
export function readLockout(email) {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(pathResolve(sutDir, 'backend/database.sqlite'));
    db.get('SELECT login_attempts, locked_until FROM users WHERE email = ?', [email], (error, row) => {
      db.close();
      if (error) reject(error); else resolve(row);
    });
  });
}
