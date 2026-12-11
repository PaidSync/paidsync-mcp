# Cross-platform spend reconciliation

**Job:** Sum campaign spend by platform and currency, compare it with report totals, and surface differences. Amounts in different currencies are never added together. Use the same period and account timezone for both reports.

**Ask your assistant on a live account:** “Use PaidSync to get Google Ads and Meta Ads campaign spend and platform totals for the same last seven complete days. Show account, dates, timezone and currency for each. Reconcile detail rows to the totals and explain any difference. Do not change anything.”

**Typical PaidSync tools:** `get_performance_summary`, `get_fb_performance` and, where available, `get_cross_platform_performance`. The assistant should inspect report dates, timezone and currency before comparing figures.

**Change rule:** This is a read-only job. If a later recommendation changes an account, ask for a preview and then confirm the exact change separately.

Run `node analyze.mjs fixtures/sample.json` from this folder. `expected/sample.json` is the exact output. All fixture data is synthetic.
