# How the PaidSync MCP server works, and how these pages were checked

Background for the [README](../README.md): how the main address keeps its tool list short, how it compares with the servers of Google and Meta, and what was tested.

## How the tool list stays small

On the main address `tools/list` returns a starter set, not every schema, so the catalog does not fill the model's context before you type. ChatGPT is the exception: the PaidSync app there lists its tools directly. Elsewhere the rest sits behind a few meta-tools:

- `paidsync_context` lists the catalog grouped by platform (pass `include_tools` with a group, or `search`).
- `paidsync_tool_detail` returns one tool's exact arguments.
- `paidsync_read` runs any read-only tool by name.
- `paidsync_exec` runs a tool or script that makes changes, with the same checks as the single tools.

## How it compares with the platforms' own servers

Google publishes a free, open-source [Google Ads MCP server](https://github.com/googleads/google-ads-mcp) that you host yourself; its README, read on 1 January 2027, lists nine tools: GAQL reads and account discovery, plus changes to assets (video upload only when run locally over stdio), labels, negative keywords and shared negative lists. Google's own page says it cannot create, modify, pause or enable campaigns, ad groups, ads, budgets or bids. Meta documents its own [hosted ads MCP server](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview) at `https://mcp.facebook.com/ads`, which reads reporting, creates and edits campaigns, ad sets and ads, and covers catalogs and lift studies. If you need one platform and want the vendor's own server, start there. PaidSync is for teams that want campaign changes across several platforms from one hosted connection. The [Google Ads repo](https://github.com/PaidSync/google-ads-mcp#how-it-compares-with-googles-own-server) has a side-by-side table.

## Configuration checks

Run on 1 January 2027, unless a line says otherwise:

- The main address and all 14 platform addresses answer an unsigned request with `401` and a `WWW-Authenticate` header pointing to the OAuth metadata, which names `https://api.paidsync.ai` as the authorization server with dynamic client registration. This is what Claude, ChatGPT, Cursor and Codex read to start the sign-in.
- Claude Code 2.1.358: `claude mcp add --scope project --transport http` with a name and an address writes an entry like [`.mcp.json`](../.mcp.json). The server waits for your approval until you open `claude` in that folder.
- Codex 0.161.0: reads [the TOML entry](../examples/codex_config.toml). `codex mcp list` shows `Not logged in` until `codex mcp login paidsync` has run, and `OAuth` after.
- Cursor, 11 December 2026: the [Cursor entry](../examples/cursor_mcp.json) is read by `cursor-agent mcp list` (listed as needing approval until you enable it). Cursor's documentation now sits under the name Grok Build; the file and its format are the same.
- claude.ai, 11 December 2026: the PaidSync connector shows as connected on a signed-in PaidSync login.
- Windsurf: its documentation now leads to Devin Desktop, which reads `~/.config/devin/mcp_config.json`. Windsurf versions that read `~/.codeium/windsurf/mcp_config.json` take `serverUrl` instead of `url`.

These check the configs and the sign-in start. They do not replace a sign-in with your own login, which only you can do.

## Where the numbers come from

- 770+ tools across 14 platforms on the main address: the count on [paidsync.ai/pricing](https://paidsync.ai/pricing). [capability-matrix.json](https://paidsync.ai/capability-matrix.json) counts the tools that call each platform's own API, so it adds up to less.
- Tools per platform address: the live server version, started locally and asked for each address's list.
- Plans and limits: [paidsync.ai/pricing](https://paidsync.ai/pricing).

Checked on 1 January 2027. The catalog changes as tools ship. `paidsync_context` (your app's own tool list in ChatGPT and on a platform address) is the live list, and it wins if this file disagrees.

More setup guides: [Claude](https://paidsync.ai/connect/google-ads-to-claude), [ChatGPT](https://paidsync.ai/connect/google-ads-to-chatgpt), [Claude Code](https://paidsync.ai/connect/google-ads-to-claude-code), [Cursor](https://paidsync.ai/connect/ads-to-cursor), [Codex](https://paidsync.ai/connect/ads-to-codex).
