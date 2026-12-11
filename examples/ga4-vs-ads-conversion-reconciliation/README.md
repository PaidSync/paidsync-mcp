# GA4 vs Ads conversion reconciliation

**Job:** Compare conversion counts while naming the measurement choices that can explain a gap. Attribution model, date basis and counted event definition can differ. The example identifies possible explanations; it cannot prove which one caused the numeric gap. It never “fixes” a report by forcing both counts to match.

**Ask your assistant on a live account:** “Use PaidSync to compare Google Ads conversions with GA4 conversions for the same nominal period. Show both counts and the difference. Check date basis, attribution model, conversion or event definition and timezone before explaining possible causes. Do not edit tracking or adjust either count to make them equal.”

**Typical PaidSync tools:** `get_performance_summary`, `get_conversion_tracking_status` and `run_ga4_report`. Check the actual report metadata and conversion definitions. Any later tracking change needs a preview of the exact setting and explicit confirmation.

Run `node analyze.mjs fixtures/sample.json` from this folder. `expected/sample.json` is the exact output. All fixture data is synthetic.
