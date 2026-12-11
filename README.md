# PaidSync MCP server: Google Ads, Meta Ads, LinkedIn Ads and GA4 MCP for Claude, ChatGPT, Cursor and Codex

A hosted MCP server that connects Claude, ChatGPT, Cursor, Codex or any MCP client to your ad accounts, so the assistant reads results and makes the changes you approve.
630+ tools across 14 platforms on one address, `https://mcp.paidsync.ai/mcp`: Google Ads, Meta, LinkedIn, TikTok, Microsoft Ads, ChatGPT Ads, Snapchat, Reddit, Pinterest and X, plus Google Analytics 4, Google Tag Manager, Search Console and Merchant Center.
Free for 100 tasks a month with no card (a task is one thing your AI does for you; Free has no top-up, so at 100 nothing runs until the monthly reset, per [paidsync.ai/pricing](https://paidsync.ai/pricing)). This repo holds the setup for every client, tested configs and [troubleshooting](./TROUBLESHOOTING.md); the server is hosted and its source is not published here.

## Quickstart

The server address is the same for every client.

```
https://mcp.paidsync.ai/mcp
```

There is no API key in the address and nothing to install or host. Each client signs you in to PaidSync with OAuth the first time it calls the server. New to PaidSync? Signing in with Google creates the account; for email and password, sign up at [paidsync.ai/signup](https://paidsync.ai/signup) first.

### Claude (claude.ai and Claude Desktop)

1. Open [PaidSync in the Claude connector directory](https://claude.ai/directory/connectors/paidsync-mcpp) and click Connect. Or open Customize, then Connectors, click `+`, search `PaidSync` and click Connect.
2. Sign in to PaidSync and press Approve.
3. On a client with no directory, add a custom connector with the server address above instead. On a Team or Enterprise plan, an Owner adds it first under Organization settings, then Connectors.

### ChatGPT

1. The PaidSync app is listed in ChatGPT's directory. Open the [PaidSync listing in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6a2da571f8f88191a20309aa4d11fdfc), or open Plugins in the ChatGPT sidebar and search `PaidSync`. The developer is Advanced Technology Labs LLC, the company that operates PaidSync.
2. Click Install plugin and sign in with your PaidSync login.
3. To add it as a custom MCP server instead, use ChatGPT on the web ([OpenAI's guide](https://developers.openai.com/api/docs/guides/custom-mcp-server)): open Plugins, select `+`, then Add custom MCP server. Enter a name and the server address above, choose OAuth, review the risk warning, select Create as a plugin, then install the plugin and start a new chat. Workspace permissions can restrict this.

In ChatGPT, Google Ads and Meta include changes. TikTok, LinkedIn, Reddit, Snapchat, Pinterest, X and ChatGPT Ads are reporting in ChatGPT; changes on those run from Claude and the other MCP clients.

### Claude Code

```bash
claude mcp add --transport http paidsync https://mcp.paidsync.ai/mcp
```

Then type `/mcp` inside a session, pick `paidsync` and sign in. Add `--scope user` to make it available in every project. To share it with a team, commit a `.mcp.json` at the repo root:

```json
{
  "mcpServers": {
    "paidsync": { "type": "http", "url": "https://mcp.paidsync.ai/mcp" }
  }
}
```

### Cursor

Add this to `.cursor/mcp.json` in your project, or `~/.cursor/mcp.json` for every project:

```json
{
  "mcpServers": {
    "paidsync": { "url": "https://mcp.paidsync.ai/mcp" }
  }
}
```

Open Cursor Settings, then MCP, and sign in when Cursor asks. Windsurf takes the same entry with `serverUrl` in `~/.codeium/windsurf/mcp_config.json`.

### Codex

```bash
codex mcp add paidsync --url https://mcp.paidsync.ai/mcp
codex mcp login paidsync
```

The login opens a browser window for your PaidSync sign-in. The entry lands in `~/.codex/config.toml`, which the Codex CLI, the IDE extension and Codex in the ChatGPT desktop app all read. To have Codex ask before any PaidSync tool that is not read-only, add the last line below to the entry:

```toml
[mcp_servers.paidsync]
url = "https://mcp.paidsync.ai/mcp"
default_tools_approval_mode = "writes"
```

### Then connect your ad account

In any chat, ask "Connect my Google Ads" (or Meta, LinkedIn, TikTok and so on, one at a time). The assistant replies with a link to the platform's own sign-in screen, so PaidSync never sees that password. You can also connect from the PaidSync dashboard; both routes use the same PaidSync login.

Ready-made config files are in [`examples/`](./examples). What each platform needs on its side: [docs/connect-platforms.md](./docs/connect-platforms.md). Something not working: [TROUBLESHOOTING.md](./TROUBLESHOOTING.md).

## Five prompts to try

1. "Compare spend, CPA and ROAS for Google Ads, Meta and LinkedIn over the last 30 days." (`get_cross_platform_performance`)
2. "Where did my Google Ads waste money in the last 30 days, and how much could I recover?" (`get_wasted_spend_report`)
3. "Show me the last 7 days of Meta by campaign, then by placement." (`get_fb_performance`, `get_fb_performance_by_placement`)
4. "Break down last month's LinkedIn spend by job title and by company." (`get_linkedin_performance_by_dimension`)
5. "Sessions and key events by source and medium, last 28 days." (`run_ga4_report`)

More in [`examples/prompts.md`](./examples/prompts.md).

## What it covers

| Platform group | What PaidSync does there |
|---|---|
| Google Ads, Meta, LinkedIn, TikTok, Microsoft Ads, ChatGPT Ads | Reads, changes, and creates campaigns |
| Snapchat, Reddit, Pinterest, X | Reads and changes the campaigns you already run |
| Google Tag Manager, Google Analytics 4, Merchant Center | Reads and configures |
| Search Console | Reads only |

Platform pages with tool lists and limits: [Google Ads](https://github.com/PaidSync/google-ads-mcp) (150+ tools), [Meta](https://github.com/PaidSync/meta-ads-mcp) (92), [LinkedIn](https://github.com/PaidSync/linkedin-ads-mcp) (34). Ready-made agent skills that work from exported files: [PaidSync/paidsync-ads-skills](https://github.com/PaidSync/paidsync-ads-skills).

## How the tool list stays small

`tools/list` returns a starter set, not every schema, so the catalog does not fill the model's context before you type. The rest sits behind a few meta-tools:

- `paidsync_context` lists the catalog grouped by platform (pass `include_tools` with a group, or `search`).
- `paidsync_tool_detail` returns one tool's exact arguments.
- `paidsync_read` runs any read-only tool by name.
- `paidsync_exec` runs a tool or script that makes changes, with the same checks as the single tools.

## What it cannot do, or does differently

- Each ad platform connects separately, on its own sign-in screen. Merchant Center, GA4 and Search Console use the same Google sign-in.
- Depth differs by platform. Snapchat, Reddit, Pinterest and X manage what already runs; they do not build new campaigns. Search Console is read-only.
- Some Google Analytics, Tag Manager and upload tools have no dry run and apply on the first call.
- Approval cards and Undo live in the PaidSync web workspace. Over MCP, the approval step is your client's own prompt.

## Checks before changes

These run on the PaidSync server, whatever client you use.

Checks vary by tool. Most campaign creates and updates preview first; some configuration and upload tools apply on the first call.

- **Dry run first.** Most campaign create and update tools return a preview by default (`dry_run`) and change nothing until a second, explicit call. Some Google Analytics, Tag Manager and upload tools have no dry run.
- **Confirmation for hard-to-undo moves.** On the campaign tools, pauses, enables, removals and budget changes refuse to run without `confirm_destructive`.
- **Safe starting state.** New Google Ads and Meta campaigns start paused, and new LinkedIn campaigns start as drafts, unless you ask for them live.
- **Your client's approval.** Claude, ChatGPT, Cursor and Codex can each ask before a tool call. Keep that on for tools that change your account. The server checks above are defaults, not locks, and the assistant can make a live change when you ask it to.
- **Approval cards and Undo** live in the PaidSync web workspace. Over MCP, the approval step is your client's own prompt.
- **Tokens.** Platform tokens are stored encrypted (AES-256-GCM) in Google Cloud in the United States and deleted when you disconnect.

## How it compares with the platforms' own servers

Google publishes a free, open-source [Google Ads MCP server](https://github.com/googleads/google-ads-mcp) that you host yourself; its README, read on 11 December 2026, lists nine tools: GAQL reads and account discovery, plus changes to assets (video upload only when run locally over stdio), labels, negative keywords and shared negative lists. Google's own page says it cannot create, modify, pause or enable campaigns, ad groups, ads, budgets or bids. Meta documents its own [hosted ads MCP server](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview) at `https://mcp.facebook.com/ads`, which reads reporting and creates and edits campaigns, ad sets and ads. If you need one platform and want the vendor's own server, start there. PaidSync is for teams that want campaign changes across several platforms from one hosted connection. Checks vary by tool: most campaign creates and updates preview first, and some configuration and upload tools apply on the first call. The [Google Ads repo](https://github.com/PaidSync/google-ads-mcp#how-it-compares-with-googles-official-server) has a side-by-side table.

## Configuration checks

Run on 11 December 2026 against `https://mcp.paidsync.ai/mcp`:

- The server answers an unsigned request with `401` and a `WWW-Authenticate` header pointing to its OAuth metadata, which names `https://api.paidsync.ai` as the authorization server with dynamic client registration. This is what Claude, ChatGPT, Cursor and Codex read to start the sign-in.
- Claude Code: `claude mcp add --scope project --transport http paidsync https://mcp.paidsync.ai/mcp` writes the `.mcp.json` shown above, and `claude mcp list` lists the server (pending approval until you open `claude` in that folder).
- Codex: `codex mcp add paidsync --url https://mcp.paidsync.ai/mcp` writes the TOML entry above and `codex mcp list` shows `Auth: OAuth`. Then `codex mcp login paidsync` signs you in.
- Cursor: the `.cursor/mcp.json` above is read by `cursor-agent mcp list` (listed as needing approval until you enable it).
- claude.ai: the PaidSync connector shows as connected on a signed-in PaidSync login.

These check the configs and the sign-in start. They do not replace a sign-in with your own login, which only you can do.

## FAQ

### How do I connect my ad accounts to Claude?

Add PaidSync from the [Claude connector directory](https://claude.ai/directory/connectors/paidsync-mcpp) (or as a custom connector at `https://mcp.paidsync.ai/mcp`), sign in and press Approve. Then ask Claude to connect each platform, for example "Connect my Google Ads", and sign in on that platform's own screen.

### How do I connect my ad accounts to ChatGPT?

Install PaidSync from Plugins in ChatGPT and sign in. To add it as a custom MCP server instead, follow the ChatGPT steps in the Quickstart above.

### What is the best MCP server for running ads with AI?

It depends on the job. Google's official server can be self-hosted; Meta's official ads server is hosted. Compare each server's current tools and hosting model. PaidSync suits several channels in one chat with changes, not only reports. Compare the tool lists against the tasks you actually run.

### Is it safe to let an AI change my ads?

You decide how much it can do. Your client (Claude, ChatGPT, Cursor, Codex) can ask before a tool call. On PaidSync, checks vary by tool: most campaign creates and updates preview as a dry run first, campaign pauses and removals need an explicit confirmation, and new Google Ads and Meta campaigns start paused (LinkedIn as drafts). Some configuration and upload tools apply on the first call. Sign-in to the ad platform happens on the platform's own screen, so PaidSync never sees that password, and you can disconnect at any time. PaidSync is a third party that stores the platform's access tokens (encrypted, United States), so weigh that the way you would any hosted ads tool.

### Does it work with agency and manager accounts?

Yes. Google Ads manager (MCC) accounts, several Google logins in one connection, and Meta Business Managers with several ad accounts are supported. When more than one account could be meant, the assistant should ask which one.

## Where the numbers come from

- 630+ tools across 14 platforms: tools that call an ad or analytics platform's API, from [paidsync.ai/capability-matrix.json](https://paidsync.ai/capability-matrix.json) (636 on 11 December 2026). The server's own catalog also holds account, helper and cross-platform tools, so `paidsync_context` lists more.
- Google Ads 150+, Meta 92, LinkedIn 34: [paidsync.ai/capability-matrix.json](https://paidsync.ai/capability-matrix.json) and each platform page.

Checked on 11 December 2026. The catalog changes as tools ship. `paidsync_context` returns the live list, and it wins if this file disagrees.

More setup guides: [Claude](https://paidsync.ai/connect/google-ads-to-claude), [ChatGPT](https://paidsync.ai/connect/google-ads-to-chatgpt), [Claude Code](https://paidsync.ai/connect/google-ads-to-claude-code), [Cursor](https://paidsync.ai/connect/ads-to-cursor), [Codex](https://paidsync.ai/connect/ads-to-codex).

## Get help

- Report a tool bug or ask for a tool: [open an issue](../../issues/new) (see [`CONTRIBUTING.md`](./CONTRIBUTING.md)). Never paste a token or customer data into an issue.
- Account questions: support@paidsync.ai
- Plans: [paidsync.ai/pricing](https://paidsync.ai/pricing)

This repository holds docs and client configs. The server itself is hosted by PaidSync, and its source is not published here.

## License

MIT for the contents of this repository. See [LICENSE](./LICENSE).
