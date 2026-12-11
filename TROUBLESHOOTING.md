# Troubleshooting the PaidSync MCP server

The server address for every client is `https://mcp.paidsync.ai/mcp`. Most problems are in the client's config or in the platform's own permissions, not in the server.

## The client shows the server but 0 tools, or "needs authentication"

The sign-in has not finished. Each client signs you in with OAuth the first time it calls the server.

- **Claude Code**: type `/mcp`, pick `paidsync` and sign in. A server added with `--scope project` (the `.mcp.json` file) waits for your approval the first time you open `claude` in that folder.
- **Codex**: `codex mcp add` opens the browser sign-in by itself. If you closed it, run `codex mcp login paidsync`. `codex mcp list` should show `Auth: OAuth`.
- **Cursor**: open Cursor Settings, then MCP, enable `paidsync` and sign in. The Cursor CLI lists a new server as needing approval until you enable it.
- **claude.ai and Claude Desktop**: open Customize, then Connectors, and press Connect on PaidSync.
- **ChatGPT**: open the PaidSync app from Plugins and sign in again.

## The sign-in loops or lands on the wrong PaidSync login

Your browser is signed in to a different PaidSync login than the one you meant. Sign out at [paidsync.ai](https://paidsync.ai), then sign in again from the client. Each client keeps its own sign-in, so Claude and ChatGPT can sit on different logins.

## Claude Desktop config with a bare "url" does nothing

Claude Desktop adds remote servers as connectors (Customize, then Connectors, then Add custom connector), not through a `url` entry in `claude_desktop_config.json`. Use the connector route.

## ChatGPT does not offer "Add custom MCP server"

Custom MCP servers in ChatGPT need ChatGPT on the web, and a Business, Enterprise or Edu workspace admin can turn them off. Install the PaidSync app from Plugins instead, or ask your admin. See [OpenAI's guide](https://developers.openai.com/api/docs/guides/custom-mcp-server).

## Team or Enterprise Claude: "your organization requires approval"

An Owner adds the connector first under Organization settings, then Connectors. After that, each member connects with their own PaidSync login.

## An ad account is missing

- **Google Ads**: you signed in with a Google login that has no access to that account. Connect again and pick the login that opens it in Google Ads. Accounts under a manager account show through the manager. Ask "List my Google Ads accounts" to see what the connection reaches.
- **Meta**: the ad account was left unselected on Facebook's permission screen. Connect Meta again and keep it selected.
- **LinkedIn**: your member has no role on that ad account in Campaign Manager. Ask an Account Manager on the account to add you.
- **GA4**: the Google login has no role on that property. Add the login as a Viewer or higher in GA4 Admin.

More in [docs/connect-platforms.md](./docs/connect-platforms.md).

## A change is refused

- The platform role allows reports only. See the role notes in [docs/connect-platforms.md](./docs/connect-platforms.md).
- The tool returned a preview (`dry_run`) and is waiting for the second call. Say "apply it" after checking the preview.
- Pauses, enables, removals and budget changes need an explicit confirmation (`confirm_destructive`). A Google Ads budget move of more than 50% needs a second confirmation.
- Over ChatGPT, changes cover Google Ads and Meta. Changes on the other platforms run from Claude and the other MCP clients.

## The assistant says a platform is "not connected"

Each platform connects separately, on its own sign-in screen. Ask "Connect my Google Ads", "Connect my Meta ads" and so on, once for each. GA4, Tag Manager, Merchant Center and Search Console sign in with a Google login like Google Ads, but each connects on its own.

## Requests fail behind a company proxy or firewall

Allow `mcp.paidsync.ai` and `api.paidsync.ai` over HTTPS. The client must reach both: the first serves the tools, the second the sign-in.

## Still stuck

[Open an issue](../../issues/new) with the client, its version and the exact message. Never paste a token, a password or customer data. Account questions: support@paidsync.ai.

Checked on 11 December 2026.
