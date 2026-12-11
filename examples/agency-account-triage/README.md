# Agency account triage

**Job:** Rank multiple accounts by visible issues. The example assigns 3 points for unhealthy tracking, 2 for at least 100 currency units of spend and zero conversions, 1 for absolute pacing variance of at least 20%, and 1 for disapproved ads. Scores are a triage aid, not an account health verdict. Each account retains its own currency.

**Ask your assistant on a live account:** “Use PaidSync to list the client accounts I can access and get a recent performance summary, budget pacing, conversion tracking status and policy issues for each. Rank accounts by concrete issues, with evidence and dates. Do not change any account.”

**Typical PaidSync tools:** `list_accounts`, `set_active_account`, `get_performance_summary`, `get_budget_pacing` and `get_conversion_tracking_status`, plus the available policy-issue report. Select the intended account before each report. A proposed change needs a preview tied to that account, then explicit confirmation.

Run `node analyze.mjs fixtures/sample.json` from this folder. `expected/sample.json` is the exact output. All fixture data is synthetic.
