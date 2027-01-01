# Changelog

All notable changes to PaidSync.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2027-01-01]

### Added
- README: a table of the 14 platform addresses, each serving one platform's tools
- `servers/<slug>/server.json`: a registry entry for six platform addresses, published by the same workflow as the main entry
- Tool lists and limits for Reddit, Pinterest, ChatGPT Ads and Merchant Center under `servers/`; Google Ads, Meta Ads, LinkedIn Ads, Google Analytics and Tag Manager have a repository of their own
- `.claude-plugin/` and `.mcp.json`: this repository installs as a Claude Code plugin; `gemini-extension.json`: and as a Gemini CLI extension
- `help-server/` with a Dockerfile: a local server that answers questions from these files and reaches no account
- Setup for Devin, where Windsurf's documentation now leads

### Changed
- README shortened; how the tool list works, the comparison with Google's and Meta's servers and the configuration checks are in `docs/how-it-works.md`

### Corrected
- The free plan's task number is no longer written here; paidsync.ai/pricing has it
- Most Google Analytics and Tag Manager change tools have no dry run; the files said some
- ChatGPT: the PaidSync app changes more than Google Ads and Meta; the files said only those two
- A link to a feedback form that no longer exists
- This file keeps changes to the server and its docs; notes about the company, its website and hosting are out

## [2026-12-24]

### Corrected
- Tool count: 770+ tools across 14 platforms, as on paidsync.ai/pricing; README, install guide and server.json said 630+
- README: which changes start as a preview and which need an explicit confirm
- README: removed the list of platforms described as reporting in ChatGPT
- Package version 2.3.3 for the registry entry that carries the corrected description

## [2026-10-26]

### Corrected
- Tool count: 630+ tools across 14 platforms (the live count on paidsync.ai and in the website's count file since 15 Oct); README, install guide and server.json said 610+
- Package version 2.3.2 for the registry entry that carries the corrected description

## [2026-10-02]

### Changed
- 610+ tools across 14 platforms (10 ad platforms plus GA4, Google Tag Manager, Search Console and Merchant Center)
- New campaigns are built on Google Ads, Meta, LinkedIn and ChatGPT Ads; existing campaigns are managed on TikTok, Microsoft, Snapchat, Reddit, Pinterest and X. Search Console is read-only in PaidSync
- Setup is sign-in only: add `https://mcp.paidsync.ai/mcp` and sign in. No API key in the URL; headless runs send the key in an `Authorization` header

### Corrected
- Earlier versions of this file listed a LinkedIn Marketing Partner status, which PaidSync does not hold, and pricing tiers that are retired. Current plans: [paidsync.ai/pricing](https://paidsync.ai/pricing)

## [2026-06-26]

### Added
- 430+ tools across 13 platforms (9 ad platforms plus 4 measurement and config platforms). New ad platforms live: Snapchat, Reddit, Pinterest, Microsoft / Bing Ads, and OpenAI / ChatGPT Ads. New measurement surface: Google Merchant Center feed and link management.
- Thin-dispatcher architecture. The full catalog sits behind three meta-tools (`paidsync_context`, `paidsync_tool_detail`, `paidsync_exec`) so tools load on demand instead of dumping every schema into the model's context.

### Changed
- Full campaign creation is available on Google, Meta, LinkedIn, and OpenAI. TikTok, Snapchat, Reddit, Pinterest, and Microsoft are read, manage, and optimize (campaign creation happens in each platform's own ad manager).

## [2026-04-23]

### Added
- Google Merchant Center integration (8 P0 tools): `connect_merchant_center`, `merchant_auth_status`, `list_merchant_accounts`, `set_active_merchant_account`, `get_merchant_account_status`, `list_product_issues`, `list_products`, `merchant_list_data_sources`

## [2026-04-22]

### Added
- Multi-identity walk for GA4, GTM, GSC, Meta, LinkedIn. One user can manage every ad account across multiple OAuth identities.

### Changed
- GTM OAuth scopes trimmed: removed `tagmanager.delete.containers` to reduce the consent screen for new users.

## [2026-04-21]

### Added
- Google Search Console integration. 6 tools: `connect_google_search_console`, `gsc_auth_status`, `list_gsc_properties`, `get_gsc_search_analytics`, `get_gsc_index_coverage`, `analyze_paid_organic_overlap`.
- The paid-plus-organic overlap analysis flags Google Ads keywords that the brand already ranks organically for in GSC.

---

For everything before April 2026, see the live changelog at [paidsync.ai/changelog](https://paidsync.ai/changelog).
