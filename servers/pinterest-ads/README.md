# Pinterest Ads address of the PaidSync MCP server

`https://mcp.paidsync.ai/mcp/pinterest-ads` serves only the Pinterest Ads tools of the [hosted PaidSync server](../../README.md), plus the tools that connect the account. PaidSync is a third party, independent of Pinterest.

## Set up

```bash
claude mcp add --transport http paidsync-pinterest-ads https://mcp.paidsync.ai/mcp/pinterest-ads
```

Then type `/mcp` in a session and sign in to PaidSync. Other clients take this address in place of the main one in the [Quickstart](../../README.md#quickstart). Say "Connect my Pinterest Ads" and sign in on Pinterest's page.

## Limits

- Campaigns, ad groups and ads cannot be created here; create them in Pinterest Ads Manager. This address reports on existing ones and changes their status, budget, bids and names.
- Pausing a campaign and turning it on have no preview; each call needs an explicit confirmation instead.
- A budget or bid change of more than 50% needs a second confirmation.
- A campaign's objective can be changed only while the campaign is a draft.
- Pinterest no longer records engagement attribution; only older figures can be read, until 30 September 2027.
- Ads can be listed but not edited.
- In ChatGPT this address lists 9 tools and no change tools.

## Tools

15 tools: 7 read, 5 change something in Pinterest Ads, 3 handle the connection to PaidSync. 3 of the 5 change tools show a preview first.

Counted on 1 January 2027 from the server version that was live that day. ChatGPT gets a shorter list (9 tools). The list your client shows is the live one and wins if this page disagrees.

Kind: `read` changes nothing. `change` writes to the platform. `connection` signs in, picks the account or reports a problem to PaidSync. Preview first: `yes` means the tool, by default, shows what it would do and sends nothing until a call tells it to apply.

### Connection and accounts

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `connect_platform` | connection |  | Returns a sign-in link to connect Pinterest Ads to PaidSync. |
| `pinterest_auth_status` | read |  | Shows whether Pinterest is connected and when the sign-in expires. |
| `set_active_pinterest_account` | connection |  | Chooses the ad account later calls work on. |
| `list_pinterest_accounts` | read |  | Lists the ad accounts your connected logins can open. |
| `list_pinterest_ad_accounts` | read |  | Older name for list_pinterest_accounts. |
| `paidsync_report_issue` | connection |  | Sends PaidSync a short description of a problem; changes nothing in Pinterest. |

### Reports

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `get_pinterest_performance` | read |  | Campaign results: impressions, clicks, spend, conversions and ROAS. |

### Campaigns

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_pinterest_campaigns` | read |  | Lists campaigns. |
| `update_pinterest_campaign` | change | yes | Changes a campaign's status or name; the objective only while it is a draft. |
| `update_pinterest_campaign_budget` | change | yes | Changes a campaign's daily or lifetime spend cap; a change above 50% needs a second confirmation. |
| `pause_pinterest_campaign` | change | no | Pauses a campaign. |
| `enable_pinterest_campaign` | change | no | Turns a paused campaign on. |

### Ad groups and ads

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_pinterest_adgroups` | read |  | Lists ad groups. |
| `update_pinterest_adgroup` | change | yes | Changes an ad group's status, spend cap, bid, bid strategy or name. |
| `list_pinterest_ads` | read |  | Lists ads. |
