# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr08-checkout.spec.js >> C12 forged-total-review | Run by: 23120037 | 2026-12-08T08:26:26.923Z
- Location: tests\fr08-checkout.spec.js:5:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "100000"
Received: "99999"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - link "EShop" [ref=e5] [cursor=pointer]:
        - /url: /
      - navigation [ref=e6]:
        - link "Giỏ hàng" [ref=e7] [cursor=pointer]:
          - /url: /cart
        - generic [ref=e8]:
          - link "Chào, HW4 Test" [ref=e9] [cursor=pointer]:
            - /url: /profile
          - button "Thoát" [ref=e10] [cursor=pointer]
    - main [ref=e11]:
      - generic [ref=e12]:
        - heading "Xác Nhận Đơn Hàng" [level=2] [ref=e13]
        - generic [ref=e14]:
          - heading "Sản phẩm:" [level=3] [ref=e15]
          - list [ref=e16]:
            - listitem [ref=e17]: Phone Alpha x 1 — 100,000 ₫
        - generic [ref=e18]:
          - generic [ref=e19]: "Tổng tiền thanh toán (VND):"
          - spinbutton [active] [ref=e20]: "99999"
        - generic [ref=e21]:
          - generic [ref=e22]: Mã Giảm Giá
          - generic [ref=e23]:
            - textbox "Nhập mã giảm giá..." [ref=e24]
            - button "Áp dụng" [disabled] [ref=e25]
        - generic [ref=e26]: "Tổng thanh toán: 99,999 ₫"
        - button "Xác Nhận Thanh Toán" [ref=e28] [cursor=pointer]
    - contentinfo [ref=e29]: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
  - generic [ref=e30]: "Run by: 23120037 | 2026-12-08T08:26:37.254Z"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { cases, runTimestamp, studentId, tagRun } from './support.js';
  3  | 
  4  | for (const tc of cases('fr08-checkout.json')) {
  5  |   test(`${tc.id} ${tc.kind} | Run by: ${studentId} | ${runTimestamp}`, async ({ page }, testInfo) => {
  6  |     await tagRun(page);
  7  |     const base = process.env.WEB_URL || 'http://localhost:5173';
  8  |     const products = tc.items.flatMap((item, i) => Array.from({ length: item.quantity }, (_, n) => ({ ...item, id: `${i}-${n}`, quantity: 1, imageUrl: '', category_id: 1 })));
  9  |     await page.route('**/api/products**', route => route.fulfill({ json: products }));
  10 |     await page.route('**/api/login', route => route.fulfill({ json: { token: 'hw4-ui-test-token', user: { id: 9001, name: 'HW4 Test', email: 'test@eshop.com', role: 'user' } } }));
  11 |     await page.route('**/api/users/me', route => route.fulfill({ json: { id: 9001, name: 'HW4 Test', email: 'test@eshop.com', role: 'user' } }));
  12 |     let checkoutPayload;
  13 |     await page.route('**/api/checkout', async route => {
  14 |       checkoutPayload = route.request().postDataJSON();
  15 |       await route.fulfill({ status: 200, json: { message: 'accepted', orderId: 1000 + Number(tc.id.slice(1)) } });
  16 |     });
  17 |     await page.goto(`${base}/login`);
  18 |     const fields = page.locator('form input');
  19 |     await fields.nth(0).fill('test@eshop.com');
  20 |     await fields.nth(1).fill('Test1234!');
  21 |     await page.getByRole('button', { name: 'Sign In' }).click();
  22 |     await expect(page).toHaveURL(base + '/');
  23 |     for (let i = 0; i < products.length; i++) await page.locator('.grid button').nth(i).click();
  24 |     await page.locator('nav a[href="/cart"]').click();
  25 |     if (!tc.items.length) {
  26 |       await expect(page.getByText(/trống|trá»‘ng/i)).toBeVisible();
  27 |       return;
  28 |     }
  29 |     await page.locator('button').last().click();
  30 |     await expect(page).toHaveURL(`${base}/checkout`);
  31 |     await expect(page.getByRole('heading', { level: 2 })).toBeVisible();
  32 |     await expect(page.getByText(tc.items[0].name, { exact: false }).first()).toBeVisible();
  33 |     const totalInput = page.locator('input[type=number]').first();
  34 |     await expect(totalInput).toHaveValue(String(tc.expectedTotal));
  35 |     if (tc.probeEditableTotal) {
  36 |       await totalInput.fill(String(tc.probeEditableTotal));
  37 |       const attemptedTotal = await totalInput.inputValue();
  38 |       const artifact = testInfo.outputPath('FR08-editable-checkout-total.png');
  39 |       await page.screenshot({ path: artifact, fullPage: true });
  40 |       await testInfo.attach('FR08 editable total evidence', { path: artifact, contentType: 'image/png' });
> 41 |       expect(attemptedTotal).toBe(String(tc.expectedTotal));
     |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  42 |     }
  43 |     await page.locator('button').last().click();
  44 |     await expect.poll(() => checkoutPayload).toBeTruthy();
  45 |     expect(checkoutPayload.total_amount).toBe(tc.expectedTotal);
  46 |     await expect(page.locator('h2.text-green-600')).toBeVisible();
  47 |   });
  48 | }
  49 | 
```