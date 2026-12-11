# Budget-pacing change preview

**Job:** Compare the remaining-month projection under the current daily budget with a proposed daily budget. This arithmetic is a local preview. It does not call a PaidSync change tool or apply a budget.

**Ask your assistant on a live account:** “Use PaidSync to show this month's budget pacing for my Google Ads campaigns. For the campaign I name, propose a new daily budget and show current and proposed daily values, projected month-end spend under both, and the difference. Preview the exact account change. Do not apply it.”

**Typical PaidSync tools:** `get_budget_pacing` and `get_performance_summary`; a live preview of an approved proposal may use `update_campaign_budget` in dry-run mode. Applying a change needs a separate explicit confirmation after the preview. ChatGPT also asks permission for the non-read-only tool call.

Run `node analyze.mjs fixtures/sample.json` from this folder. `expected/sample.json` is the exact output. All fixture data is synthetic.
