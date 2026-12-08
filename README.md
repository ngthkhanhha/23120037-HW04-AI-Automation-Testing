# HW04 — Automation Testing

Student ID: **23120037**  
Selected web features: **FR-02 Login and account lockout (Pool A), FR-08 Checkout (Pool B), FR-14 Category management (Pool C).** The mobile feature FR-06 from HW02 is excluded as required by HW04.

## Test summary

| Metric | Result |
|---|---:|
| Features | 3 |
| Distinct test cases automated | 36 (12 per feature) |
| Test executions | 108 |
| Passed | 99 |
| Failed | 9 |
| Feature/browser report runs | 9 |
| Confirmed defects | 3 |

The nine failures are one FR-02, one FR-08, and one FR-14 case, each reproduced on Chromium, Chrome, and Edge. See `reports/Main_Report.md` for the analysis. Each report includes `Run by: 23120037` and an ISO timestamp in the test titles.

## HTML reports

| Feature | Chromium | Chrome | Edge |
|---|---|---|---|
| FR-02 | [Report](playwright-report/fr02-login-chromium/index.html) | [Report](playwright-report/fr02-login-chrome/index.html) | [Report](playwright-report/fr02-login-edge/index.html) |
| FR-08 | [Report](playwright-report/fr08-checkout-chromium/index.html) | [Report](playwright-report/fr08-checkout-chrome/index.html) | [Report](playwright-report/fr08-checkout-edge/index.html) |
| FR-14 | [Report](playwright-report/fr14-categories-chromium/index.html) | [Report](playwright-report/fr14-categories-chrome/index.html) | [Report](playwright-report/fr14-categories-edge/index.html) |

## Requirements

- Node.js 18 or newer
- Running EShop API at `http://localhost:3000`
- Web frontend at `http://localhost:5173`
- Admin frontend at `http://localhost:5174` (default seed password `Admin123!` in `backend/database.js`; the setup guide's `admin123` is stale)
- Chromium plus installed Google Chrome and Microsoft Edge

Install Playwright in this workspace with `npm install`, then install Chromium using `npx playwright install chromium`; this setup also uses locally installed Chrome and Edge. Install the SUT dependencies and start its API/web/admin services using the EShop setup guide. The suite looks for `eshop-sut` in the current directory or its parent; set `ESHOP_DIR` if it is elsewhere. From this directory run `npm run test:matrix`. The runner launches each feature separately in Chromium, Chrome, and Edge, producing nine HTML report folders and isolated per-run test artifacts. Set `STUDENT_ID`, `WEB_URL`, `ADMIN_URL`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` as needed.

## Data and suite

Test input is stored outside the scripts in `test-data/fr02-login.json`, `test-data/fr08-checkout.json` and `test-data/fr14-categories.json`. Suites are in `tests/`. FR-08 stubs API responses to keep UI state deterministic; it checks checkout rendering and the submitted client total, but does not prove backend recomputation. FR-02 uses the live login service and resets the login lockout fields before each test as fixture setup. FR-14 creates uniquely named categories and removes them after assertions; the empty-name case checks the documented requirement and may fail if the SUT accepts it.

## Deliverables still requiring real student action

1. Review the nine HTML reports and add any remaining observed-results detail to the report.
2. The public repository is [23120037-HW04-AI-Automation-Testing](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing); it has nine commits that modify test scripts. The real history is in `git-log.txt`.
3. Public GitHub Issues with screenshots: [FR-02 #1](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing/issues/1), [FR-08 #2](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing/issues/2), [FR-14 #3](https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing/issues/3).
4. Record and upload the Vietnamese 5+ minute demo with a real browser run, report review, one narrated script fix, and face camera or `whoami` plus `hostname`; add the unlisted URL.
5. Review the AI Audit and Critique, complete the self-assessment table, and replace the draft ZIP filename with the chosen self-assessed grade.

## Self-assessment (student to complete)

| Criterion | Maximum | Self-assessed |
|---|---:|---:|
| Task 1 — FR-02 | 25 | |
| Task 1 — FR-08 | 25 | |
| Task 1 — FR-14 | 25 | |
| Task 2 — Demo video | 15 | |
| Agent Skill | 10 | |
| **Total** | **100** | |

Demo video: **pending**  
Public GitHub repository: https://github.com/ngthkhanhha/23120037-HW04-AI-Automation-Testing

Reusable skill: [`agent-skills/playwright-matrix-testing/SKILL.md`](agent-skills/playwright-matrix-testing/SKILL.md). The required video demonstration of the skill remains pending.

Vietnamese recording outline: [`docs/VIDEO_DEMO_GUIDE.md`](docs/VIDEO_DEMO_GUIDE.md).
Detailed six-minute Vietnamese voice script: [`docs/VIDEO_DEMO_SCRIPT.md`](docs/VIDEO_DEMO_SCRIPT.md).

## AI use record

See `docs/AI_Audit.md` for the interaction record and `docs/AI_Critique.md` for a critique draft based on the code review performed so far. The student must review both and extend them with the actual run and review evidence before submission.
