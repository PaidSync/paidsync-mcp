# Search-term review

**Job:** Find search queries with enough clicks and spend to review as negatives, while protecting every query with a conversion anywhere in the selected rows. A candidate is a review suggestion, not a negative keyword action. The synthetic thresholds are 10 clicks and 50 units of account currency.

**Ask your assistant on a live account:** “Use PaidSync to review the last 30 days of Google Ads search terms. Group identical queries across campaigns, show spend, clicks and conversions, and suggest costly zero-conversion queries for human review. Never suggest a converting query as a negative. Do not add negatives.”

**Typical PaidSync tools:** `get_search_terms_report` and `analyze_search_term_ngrams`. For an approved change, `add_negative_keywords` should preview the proposed list first; inspect match type and scope, then confirm the exact list separately.

Run `node analyze.mjs fixtures/sample.json` from this folder. `expected/sample.json` is the exact output. All fixture data is synthetic.
