# BUG-FR02-01 — Login counter increments by two and locks on first failure

**Feature:** FR-02, login/account lockout  
**Severity:** High  
**Status:** Reproduced in local EShop SUT on Chromium, Chrome and Edge

## Preconditions

Use the seeded `test@eshop.com` account with `login_attempts = 0` and `locked_until = NULL`.

## Steps

1. Open the web login page.
2. Submit `test@eshop.com` with an incorrect password once.
3. Inspect the `users` row in the local SUT SQLite database.

## Expected

The failed-attempt counter increases by exactly one. The temporary lock begins after three consecutive failures and lasts 30 seconds.

## Actual

After the first failed login, `login_attempts` becomes 2 and `locked_until` is set. Source review shows the server adds 2 and sets a 180-second lock. The automated assertion failed on each of the three tested browser engines.

## Evidence

![Screenshot captured by the failing Playwright test](evidence/FR02-login-attempt-counter.png)

**GitHub Issue:** [BUG-FR02-01 #1](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing/issues/1) (public, screenshot attached).
