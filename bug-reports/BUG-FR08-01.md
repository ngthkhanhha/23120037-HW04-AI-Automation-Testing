# BUG-FR08-01 — Checkout total is directly editable

**Feature:** FR-08, checkout  
**Severity:** Medium  
**Status:** Reproduced in local EShop SUT on Chromium, Chrome and Edge

## Preconditions

Sign in and navigate to checkout with at least one product in the cart.

## Steps

1. Read the calculated total in checkout.
2. Enter a different amount in the total input.

## Expected

The total is calculated from the cart and users cannot edit it directly.

## Actual

The input accepts a different value. The data-driven test attempted to replace 100,000 with 99,999 and verified the changed value. The checkout API response is mocked in this UI suite, so this evidence does not establish whether the real backend recalculates the amount.

## Evidence

![Screenshot captured by the failing Playwright test](evidence/FR08-editable-checkout-total.png)

**GitHub Issue:** [BUG-FR08-01 #2](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing/issues/2) (public, screenshot attached).
