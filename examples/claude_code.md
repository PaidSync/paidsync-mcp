# Claude Code setup

PaidSync is a hosted remote MCP server. There is nothing to install and no key to paste.

## 1. Add the server

```bash
claude mcp add --transport http paidsync https://mcp.paidsync.ai/mcp
```

That registers the server for the current project. Add `--scope user` to make it available in every project.

## 2. Sign in

Start a session, type `/mcp`, pick `paidsync` and sign in with your PaidSync login in the browser window that opens. Claude Code stores the OAuth token for you. New to PaidSync? Continue with Google creates the account; for email and password, sign up at [paidsync.ai/signup](https://paidsync.ai/signup) first.

## 3. Check it

```bash
claude mcp list
```

Then, inside a session:

```
List my ad accounts and show last 7 days spend by platform.
```

## 4. Connect an ad platform

If the assistant finds no ad account, the server works but the ad account is not connected yet. Ask:

```
Connect my Google Ads
```

Open the link it returns and sign in on the platform's own screen.

## Headless runs

Prefer the OAuth sign-in above. For runs where nobody can sign in, keep a PaidSync API key in an environment variable and name it in a project `.mcp.json`, so Claude Code expands it when it connects and the key never lands in the URL, the file or your shell history:

```json
{
  "mcpServers": {
    "paidsync": {
      "type": "http",
      "url": "https://mcp.paidsync.ai/mcp",
      "headers": { "Authorization": "Bearer ${PAIDSYNC_API_KEY}" }
    }
  }
}
```

Applying a change to Google Ads still requires the OAuth sign-in. On other platforms a key can apply changes too, so treat it like a password and prefer OAuth.

## One platform only

Use the platform's own address and a name of its own, for example:

```bash
claude mcp add --transport http paidsync-tiktok-ads https://mcp.paidsync.ai/mcp/tiktok-ads
```

All 14 addresses are in the [README](../README.md#one-address-per-platform). Add one of these or the main address, not both.

## Troubleshooting

- **`paidsync` missing from `claude mcp list`.** The add command ran in another directory with local scope. Run it again with `--scope user`.
- **Only a few tools listed.** Expected. PaidSync lists a starter set. `paidsync_context` returns the full grouped catalog and `paidsync_tool_detail` gives a tool's exact arguments.
- **Sign-in loop or 401.** Type `/mcp`, pick `paidsync` and sign in again.
