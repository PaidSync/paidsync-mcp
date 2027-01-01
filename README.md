# PaidSync MCP server: Google Ads, Meta Ads, LinkedIn Ads and GA4 MCP for Claude, ChatGPT, Cursor and Codex

PaidSync.ai connects Claude, ChatGPT, Gemini and other AI apps to 14 ad, tracking and analytics platforms, for reports and changes in plain words.
770+ tools across 14 platforms on one address, `https://mcp.paidsync.ai/mcp`: Google Ads, Meta, LinkedIn, TikTok, Microsoft Ads, ChatGPT Ads, Snapchat, Reddit, Pinterest and X, plus Google Analytics 4, Google Tag Manager, Search Console and Merchant Center.
There is a free plan, no card ([paidsync.ai/pricing](https://paidsync.ai/pricing) explains tasks and limits). Only need one platform? Each has [its own address](#one-address-per-platform). This repo holds the setup, tested configs and [troubleshooting](./TROUBLESHOOTING.md); the server is hosted and its source is not published.

## Quickstart

```
https://mcp.paidsync.ai/mcp
```

One address for every client, with no API key and nothing to host. Each client signs you in to PaidSync with OAuth on the first call. Signing in with Google creates an account; for email and password, [sign up](https://paidsync.ai/signup) first.

### Claude (claude.ai and Claude Desktop)

1. Open [PaidSync in the Claude connector directory](https://claude.ai/directory/connectors/paidsync-mcpp), or search `PaidSync` under Customize, Connectors, `+`. Click Connect.
2. Sign in to PaidSync and press Approve.
3. On Team and Enterprise, an Owner adds it first under Organization settings, Connectors. No directory? Add a custom connector with the address above.

### ChatGPT

1. Find the [PaidSync app](https://chatgpt.com/plugins/plugin_asdk_app_6a2da571f8f88191a20309aa4d11fdfc) under Plugins. The developer is Advanced Technology Labs LLC, which operates PaidSync.
2. Click Install plugin and sign in.
3. As a custom MCP server instead: [the steps](./TROUBLESHOOTING.md#adding-paidsync-to-chatgpt-as-a-custom-mcp-server).

### Claude Code

```bash
claude mcp add --transport http paidsync https://mcp.paidsync.ai/mcp
```

Then type `/mcp` inside a session, pick `paidsync` and sign in. `--scope user` covers every project. For a team, commit [this repo's `.mcp.json`](./.mcp.json) to yours.

Or as a plugin: `/plugin install paidsync-mcp --marketplace PaidSync/paidsync-mcp`. The PaidSync plugins in Claude's store connect this same address, so you need only one.

### Cursor

In `.cursor/mcp.json`, or `~/.cursor/mcp.json` for every project:

```json
{
  "mcpServers": {
    "paidsync": { "url": "https://mcp.paidsync.ai/mcp" }
  }
}
```

Then sign in from Customize (Settings, MCP in older versions).

### Gemini CLI

```bash
gemini extensions install https://github.com/PaidSync/paidsync-mcp
```

Then `/mcp auth paidsync` in a session.

### Devin and Windsurf

```bash
devin mcp add paidsync https://mcp.paidsync.ai/mcp
devin mcp login paidsync
```

Older Windsurf versions read [this file](./examples/windsurf_mcp_config.json).

### Codex

```bash
codex mcp add paidsync --url https://mcp.paidsync.ai/mcp
codex mcp login paidsync
```

The CLI, the IDE extension and Codex in the ChatGPT desktop app share this entry. [examples/codex_config.toml](./examples/codex_config.toml) makes Codex ask before every change.

### Then connect your ad account

Ask "Connect my Google Ads" (or Meta, LinkedIn, TikTok and so on, one at a time), or use the PaidSync dashboard. You sign in on the platform's own screen, so PaidSync never sees that password.

Config files: [`examples/`](./examples). What each platform needs: [docs/connect-platforms.md](./docs/connect-platforms.md).

## Help server

To let an assistant look around first, run the small server in [`help-server/`](./help-server/server.mjs). It tells which platform address, tool or prompt fits a question and how to fix a sign-in, from the files in this repo. It is not the PaidSync server: it has no account and cannot reach your ads. In a clone, with Node.js 20 or newer (or the [Dockerfile](./Dockerfile)):

```bash
claude mcp add paidsync-help -- node "$PWD/help-server/server.mjs"
```

## One address per platform

For a short tool list, use the address of one platform in place of the main one. Sign-in, account and plan are the same. Add the main address or platform addresses, not both, or tools show up twice.

<!-- addresses -->
| Platform | Address | Tools | More |
|---|---|---|---|
| Google Ads | `https://mcp.paidsync.ai/mcp/google-ads` | 150 | [google-ads-mcp](https://github.com/PaidSync/google-ads-mcp) |
| Meta Ads (Facebook, Instagram) | `https://mcp.paidsync.ai/mcp/meta-ads` | 99 | [meta-ads-mcp](https://github.com/PaidSync/meta-ads-mcp) |
| LinkedIn Ads | `https://mcp.paidsync.ai/mcp/linkedin-ads` | 38 | [linkedin-ads-mcp](https://github.com/PaidSync/linkedin-ads-mcp) |
| TikTok Ads | `https://mcp.paidsync.ai/mcp/tiktok-ads` | 31 | [our page](https://paidsync.ai/tiktok-ads-mcp) |
| Microsoft Advertising (Bing Ads) | `https://mcp.paidsync.ai/mcp/microsoft-ads` | 109 | [our page](https://paidsync.ai/microsoft-ads-mcp) |
| Snapchat Ads | `https://mcp.paidsync.ai/mcp/snapchat-ads` | 16 | [our page](https://paidsync.ai/snapchat-ads-mcp) |
| Reddit Ads | `https://mcp.paidsync.ai/mcp/reddit-ads` | 15 | [reddit-ads](./servers/reddit-ads/README.md) |
| Pinterest Ads | `https://mcp.paidsync.ai/mcp/pinterest-ads` | 15 | [pinterest-ads](./servers/pinterest-ads/README.md) |
| X Ads (Twitter Ads) | `https://mcp.paidsync.ai/mcp/x-ads` | 15 | [our page](https://paidsync.ai/x-ads-mcp) |
| ChatGPT Ads | `https://mcp.paidsync.ai/mcp/chatgpt-ads` | 29 | [chatgpt-ads](./servers/chatgpt-ads/README.md) |
| Google Analytics 4 | `https://mcp.paidsync.ai/mcp/ga4` | 30 | [google-analytics-mcp](https://github.com/PaidSync/google-analytics-mcp) |
| Google Tag Manager | `https://mcp.paidsync.ai/mcp/tag-manager` | 40 | [google-tag-manager-mcp](https://github.com/PaidSync/google-tag-manager-mcp) |
| Google Search Console | `https://mcp.paidsync.ai/mcp/search-console` | 8 | [our page](https://paidsync.ai/integrations) |
| Google Merchant Center | `https://mcp.paidsync.ai/mcp/merchant-center` | 27 | [merchant-center](./servers/merchant-center/README.md) |
<!-- /addresses -->

Counted on 1 January 2027, without ChatGPT.

- **Claude** gets five more on Meta (lead forms, customer lists), one on Microsoft Advertising and one on Google Analytics 4 (tracking keys).
- **ChatGPT** gets reports on these addresses, and campaign building on Google Ads and Meta Ads only. The PaidSync app in ChatGPT has more change tools.
- Google Ads and Microsoft Advertising leave some rare change tools to the main address.

## Five prompts to try

1. "Compare spend, CPA and ROAS for Google Ads, Meta and LinkedIn over the last 30 days." (`get_cross_platform_performance`)
2. "Where did my Google Ads waste money in the last 30 days, and how much could I recover?" (`get_wasted_spend_report`)
3. "Show me the last 7 days of Meta by campaign, then by placement." (`get_fb_performance`, `get_fb_performance_by_placement`)
4. "Break down last month's LinkedIn spend by job title and by company." (`get_linkedin_performance_by_dimension`)
5. "Sessions and key events by source and medium, last 28 days." (`run_ga4_report`)

More: [`examples/prompts.md`](./examples/prompts.md).

## What it covers

| Platform group | What PaidSync does there |
|---|---|
| Google Ads, Meta, LinkedIn, TikTok, Microsoft Ads, ChatGPT Ads | Reads, changes, and creates campaigns |
| Snapchat, Reddit, Pinterest, X | Reads and changes the campaigns you already run |
| Google Tag Manager, Google Analytics 4, Merchant Center | Reads and configures |
| Search Console | Reads only |

On the main address your app sees a starter set and finds the rest by search ([how](./docs/how-it-works.md#how-the-tool-list-stays-small)). Ready-made agent skills: [PaidSync/paidsync-ads-skills](https://github.com/PaidSync/paidsync-ads-skills).

## What it cannot do, or does differently

- Each platform connects separately, on its own sign-in screen. GA4, Tag Manager, Merchant Center and Search Console each take a Google login of their own. ChatGPT Ads takes an OpenAI Ads API key, entered on the PaidSync dashboard and never in the chat.
- It builds no new campaigns on Snapchat, Reddit, Pinterest and X, and changes nothing in Search Console.

## Checks before changes

These run on the PaidSync server, whatever client you use.

- **Dry run first.** New campaigns and budget changes on Google Ads, Meta and LinkedIn start as a preview and change nothing until `dry_run` is set to false. Most change tools for Google Analytics, Tag Manager and ChatGPT Ads, and the upload tools, have no dry run. Pausing and enabling on Snapchat, Reddit, Pinterest and X has none either, only the confirmation below.
- **Confirmation for hard-to-undo moves.** Pauses and removals need an explicit confirm (`confirm_destructive`).
- **Safe starting state.** New Google Ads and Meta campaigns start paused, and new LinkedIn campaigns start as drafts, unless you ask for them live.
- **Your client's approval.** Claude, ChatGPT, Cursor and Codex can each ask before a tool call. Keep that on for tools that change your account. The checks above are defaults, not locks. Approval cards and Undo live in the PaidSync web workspace.
- **Tokens** are stored encrypted (AES-256-GCM) in Google Cloud in the United States and deleted when you disconnect.

## FAQ

### How do I connect my ad accounts to Claude?

Add PaidSync from the [directory](https://claude.ai/directory/connectors/paidsync-mcpp), sign in and press Approve. Then say "Connect my Google Ads", and the same for each other platform.

### How do I connect my ad accounts to ChatGPT?

Install PaidSync from Plugins in ChatGPT and sign in. The rest works as in Claude.

### Which MCP server should I use to run ads with AI?

For one platform, look at its own server first. Google's is open source and you host it; Meta hosts its own. PaidSync suits several channels in one chat, with changes and not only reports. [The comparison](./docs/how-it-works.md#how-it-compares-with-the-platforms-own-servers) has the details.

### Is it safe to let an AI change my ads?

You decide how much it can do: let your client ask before each tool call, and read the previews. [Checks vary by tool](#checks-before-changes), and some configuration and upload tools apply on the first call. PaidSync is a third party that stores the platform's access tokens, so weigh that as you would with any hosted ads tool. Disconnect any time.

### Does it work with agency and manager accounts?

Yes: Google Ads manager (MCC) accounts, several Google logins in one connection, and Meta Business Managers with several ad accounts. If several could be meant, the assistant should ask.

## Get help

Something not working: [TROUBLESHOOTING.md](./TROUBLESHOOTING.md). For a tool bug, [open an issue](../../issues/new) ([how](./CONTRIBUTING.md)), never with a token or customer data. Account questions: support@paidsync.ai. Setup guides: [Claude](https://paidsync.ai/connect/google-ads-to-claude), [ChatGPT](https://paidsync.ai/connect/google-ads-to-chatgpt), [Cursor](https://paidsync.ai/connect/ads-to-cursor), [Codex](https://paidsync.ai/connect/ads-to-codex).

## License

[MIT](./LICENSE) for the contents of this repository.
