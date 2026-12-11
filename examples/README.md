# Examples

Two kinds of examples live here.

**Client setup files.** `claude_code.md`, `codex_config.toml`, `cursor_mcp.json`, `windsurf_mcp_config.json` and `prompts.md` show how to add the PaidSync.ai MCP server (`https://paidsync.ai/mcp`) to each client.

**Runnable offline examples.** Each folder below has a prompt to ask your assistant on a live account, the PaidSync tools it typically uses, synthetic report fixtures, a pure `analyze` function with a CLI, and the exact expected output. The code runs offline on synthetic data. It never connects to PaidSync and never changes an account.

| Example | Job |
| --- | --- |
| [Cross-platform spend reconciliation](cross-platform-spend-reconciliation/README.md) | Compare detail rows with reported totals without mixing currencies. |
| [Search-term review](search-term-review/README.md) | Find costly zero-conversion queries while protecting converting queries. |
| [Budget-pacing change preview](budget-pacing-change-preview/README.md) | Show the before and after projection for a proposed daily budget. |
| [Meta creative fatigue](meta-creative-fatigue/README.md) | Compare frequency and CTR decay, with a sparse-data warning. |
| [Agency account triage](agency-account-triage/README.md) | Rank several accounts by concrete issues. |
| [GA4 vs Ads conversion reconciliation](ga4-vs-ads-conversion-reconciliation/README.md) | Explain possible gaps in attribution, dates and definitions. |

Run one example from its folder with `node analyze.mjs fixtures/sample.json`. Run every test from this folder with `npm test` (Node.js 18 or newer, no dependencies).
