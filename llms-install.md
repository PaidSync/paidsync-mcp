# Installing the PaidSync MCP server

Instructions for an AI agent that is setting this server up for a user.

PaidSync's hosted MCP server: 770+ tools across 14 platforms (Google Ads, Meta, LinkedIn, TikTok, Microsoft Ads, ChatGPT Ads, Snapchat, Reddit, Pinterest, X, GA4, Tag Manager, Search Console, Merchant Center). A free plan, no card (https://paidsync.ai/pricing).

## Server

- Transport: Streamable HTTP
- Address: `https://mcp.paidsync.ai/mcp` (all 14 platforms)
- One platform only: `https://mcp.paidsync.ai/mcp/<slug>` with slug `google-ads`, `meta-ads`, `linkedin-ads`, `tiktok-ads`, `microsoft-ads`, `snapchat-ads`, `reddit-ads`, `pinterest-ads`, `x-ads`, `chatgpt-ads`, `ga4`, `tag-manager`, `search-console` or `merchant-center`. Name the server `paidsync-<slug>`. Do not add it next to the main address.
- Auth: OAuth. The client signs the user in to PaidSync on first use. Do not put a key in the URL.

## Steps by client

- **Claude Code:** `claude mcp add --transport http paidsync https://mcp.paidsync.ai/mcp`, then `/mcp` in a session to sign in. Add `--scope user` for every project.
- **Cursor:** add `{"mcpServers": {"paidsync": {"url": "https://mcp.paidsync.ai/mcp"}}}` to `.cursor/mcp.json` or `~/.cursor/mcp.json`, then the user signs in from Customize (Settings, then MCP, in older versions).
- **Devin CLI and Devin Desktop:** `devin mcp add paidsync https://mcp.paidsync.ai/mcp`, then `devin mcp login paidsync`.
- **Windsurf versions that read `~/.codeium/windsurf/mcp_config.json`:** the Cursor entry with `serverUrl` instead of `url`.
- **Codex:** `codex mcp add paidsync --url https://mcp.paidsync.ai/mcp`, then `codex mcp login paidsync`.
- **Claude (claude.ai, Desktop):** the user adds PaidSync from the connector directory (https://claude.ai/directory/connectors/paidsync-mcpp) or as a custom connector with the address above. An agent cannot do this step for them.
- **ChatGPT:** the user installs PaidSync from Plugins (https://chatgpt.com/plugins/plugin_asdk_app_6a2da571f8f88191a20309aa4d11fdfc), or, in ChatGPT on the web, opens Plugins, selects `+`, then Add custom MCP server, enters the address above, chooses OAuth, selects Create as a plugin, installs it and starts a new chat (https://developers.openai.com/api/docs/guides/custom-mcp-server).

## After connecting

1. Ask the user to say "Connect my Google Ads" and open the link, which goes to the platform's own sign-in screen.
2. Verify with: "List my ad accounts and show last 7 days spend by platform."
3. On the main address, call `paidsync_context` for the grouped tool catalog and `paidsync_tool_detail` for a tool's exact arguments. A platform address lists all its tools directly and has neither.

## Rules for the agent

- Run any tool that offers `dry_run` as a preview first, show it to the user, and apply only after they confirm.
- Pass `confirm_destructive` only after the user approved that exact pause, enable or removal.
- When the user has several accounts and has not named one, ask. Never guess.
