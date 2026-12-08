# BUG-FR02-01: Login attempt counter increments by two and locks after one failure

**Feature:** FR-02 — Login and account lockout  
**Severity:** High  
**Browsers:** Chromium, Google Chrome, Microsoft Edge

## Preconditions

Use the seeded `test@eshop.com` account with `login_attempts = 0` and `locked_until = NULL`.

## Steps to reproduce

1. Open the EShop web login page.
2. Submit `test@eshop.com` with an incorrect password once.
3. Inspect the account's `users` row in the SUT SQLite database.

## Expected result

The failed-attempt counter increases by exactly one. The account is locked only after three consecutive failures, for 30 seconds.

## Actual result

After one failed login, `login_attempts` increases from 0 to 2 and `locked_until` is set. Source review shows that the backend adds 2 to the counter and sets a 180-second lock. The boundary test reproduces the issue in all three browsers.

**Evidence screenshot:** `FR02-login-attempt-counter.png` (attached to this issue).
