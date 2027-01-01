# Prompts to try

Paste these into Claude, ChatGPT, Cursor, Codex or any MCP client once PaidSync is connected.

Most prompts below that change something preview first and wait for your confirmation. Checks vary by tool: some configuration and upload tools apply on the first call, so read the tool's notes before you approve.

## 1. Find wasted spend

```
Where did my Google Ads waste money in the last 30 days, and how much could I recover?
```

Tools: `get_wasted_spend_report`

## 2. Costly search terms

```
Show the Google Ads search terms from the last 30 days that cost the most without a single conversion.
```

Tools: `get_search_terms_report`

## 3. Negatives from n-grams

```
Which words in my Google Ads search terms keep spending without converting? Preview adding them as negatives to my top campaign. Do not apply yet.
```

Tools: `analyze_search_term_ngrams`, `add_negative_keywords`

## 4. Budget pacing

```
My monthly Google Ads budget is $5,000. Am I on track, and where will the month end?
```

Tools: `get_budget_pacing`

## 5. Account audit

```
Run a full audit of my Google Ads account and tell me what to fix first.
```

Tools: `run_account_audit`

## 6. Weekly read

```
Show me the last 7 days of Meta by campaign, then by placement. My monthly budget is $5,000: am I on track?
```

Tools: `get_fb_performance`, `get_fb_performance_by_placement`, `get_fb_budget_pacing`

## 7. Delivery issues

```
Are any of my Meta ads or ad sets stuck in review or limited? Tell me why.
```

Tools: `get_delivery_issues`

## 8. B2B breakdown

```
Break down last month's LinkedIn spend by job title and by company.
```

Tools: `get_linkedin_performance_by_dimension`

## 9. Cross-platform view

```
Compare spend, CPA and ROAS for Google Ads, Meta and LinkedIn over the last 30 days.
```

Tools: `get_cross_platform_performance`

## 10. GA4 report

```
Show Google Analytics 4 sessions and key events by source and medium, last 28 days.
```

Tools: `run_ga4_report`

`paidsync_context` returns the live catalog on the main address. Number 9 needs the main address; the others also work on their platform's own address.
