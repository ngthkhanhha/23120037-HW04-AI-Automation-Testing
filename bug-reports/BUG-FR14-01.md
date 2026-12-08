# BUG-FR14-01 — Empty category name is accepted

**Feature:** FR-14, admin category management  
**Severity:** Medium  
**Status:** Reproduced in local EShop SUT on Chromium, Chrome and Edge

## Preconditions

Sign in to Web Admin using the seeded administrator. The test suite resets any prior test lockout before login.

## Steps

1. Open the Categories tab.
2. Leave “Tên danh mục mới” empty.
3. Submit the form.
4. Inspect the category list.

## Expected

Reject the submission and do not add a category. FR-14 says the name is required and cannot be empty.

## Actual

The application adds another category row with an empty name. The automated row-count assertion failed on all three browsers. The test captured the page and removed the blank row in cleanup.

## Evidence

![Screenshot captured by the failing Playwright test](evidence/FR14-empty-category-accepted.png)

**GitHub Issue:** [BUG-FR14-01 #3](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing/issues/3) (public, screenshot attached).
