# AI Audit Report — HW04

Declaration: **I use AI tools for the following tasks.**

| Tool | Date/time (Asia/Saigon) | Prompt / task | Output summary |
|---|---|---|---|
| ChatGPT / Codex (GPT-6) | 2026-12-08 (turn time not captured) | “hw4, đọc và hướng dẫn” | Read the supplied HW04 instructions and summarized feature selection, automation minimums, reports, video and submission deliverables in Vietnamese. |
| ChatGPT / Codex (GPT-6) | 2026-12-08 (turn time not captured) | “đây là bài làm hw02” | Inspected the supplied HW02 ZIP; identified FR-02, FR-08, FR-14 as the web feature selections and noted FR-06 is mobile. |
| ChatGPT / Codex (GPT-6) | 2026-12-08 (turn time not captured) | “tiến hành làm” | Inspected the local EShop source; created the Playwright configuration, three data-driven suites with 12 JSON cases apiece, and a nine-run browser/feature matrix. The final executed matrix ran 108 cases: 99 passed and nine failed, reproducing FR-02, FR-08 and FR-14 defects on all three browsers. Generated nine HTML reports, a reusable Agent Skill, and the Markdown/PDF reports. |

The original conversation export supplied the date but not per-turn clock times; those times are marked unavailable rather than guessed. The Playwright reports include their actual ISO execution timestamps. The scripts were reviewed against the EShop UI source in `eshop-sut`. Review identified that the login email field is implemented as text, checkout's total input is editable, and category creation has no visible required validation. The observed FR-02 counter and FR-14 empty-name failures were then reproduced against the running SUT. The student should add exact AI-session timestamps from their client history if available and personalize this audit before submission.
