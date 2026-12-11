# Meta creative fatigue

**Job:** Compare early and late CTR with late frequency. Flag a review only when late frequency is at least 3 and CTR has fallen at least 25%. If either period has fewer than 1,000 impressions, return a sparse-data warning and no fatigue flag. These thresholds are illustrative, not a platform rule.

**Ask your assistant on a live account:** “Use PaidSync to compare each Meta ad's recent seven days with the previous seven days. Show impressions, clicks, CTR and frequency. Flag high frequency with falling CTR, and call out sparse data. Do not pause or edit ads.”

**Typical PaidSync tools:** `get_fb_performance` with ad-level and date breakdowns. A later change needs a preview of the exact ad action and then explicit confirmation; ChatGPT asks you to confirm a change before it runs.

Run `node analyze.mjs fixtures/sample.json` from this folder. `expected/sample.json` is the exact output. All fixture data is synthetic.
