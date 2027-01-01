# Reddit Ads address of the PaidSync MCP server

`https://mcp.paidsync.ai/mcp/reddit-ads` serves only the Reddit Ads tools of the [hosted PaidSync server](../../README.md), plus the tools that connect the account. PaidSync is a third party, independent of Reddit.

## Set up

```bash
claude mcp add --transport http paidsync-reddit-ads https://mcp.paidsync.ai/mcp/reddit-ads
```

Then type `/mcp` in a session and sign in to PaidSync. Other clients take this address in place of the main one in the [Quickstart](../../README.md#quickstart). Say "Connect my Reddit Ads" and sign in on Reddit's page.

## Limits

- Campaigns, ad groups and ads cannot be created here; create them in Reddit Ads Manager. This address reports on existing ones and changes their status, budget, bids and names.
- Pausing a campaign and turning it on have no preview; each call needs an explicit confirmation instead.
- A budget or bid change of more than 50% needs a second confirmation.
- Report times use GMT unless you name a time zone, so numbers can differ from Reddit Ads Manager.
- Ads can be listed but not edited.
- In ChatGPT this address lists 9 tools and no change tools.

## Tools

15 tools: 7 read, 5 change something in Reddit Ads, 3 handle the connection to PaidSync. 3 of the 5 change tools show a preview first.

Counted on 1 January 2027 from the server version that was live that day. ChatGPT gets a shorter list (9 tools). The list your client shows is the live one and wins if this page disagrees.

Kind: `read` changes nothing. `change` writes to the platform. `connection` signs in, picks the account or reports a problem to PaidSync. Preview first: `yes` means the tool, by default, shows what it would do and sends nothing until a call tells it to apply.

### Connection and accounts

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `connect_platform` | connection |  | Returns a sign-in link to connect Reddit Ads to PaidSync. |
| `reddit_auth_status` | read |  | Shows whether Reddit is connected and when the sign-in expires. |
| `set_active_reddit_account` | connection |  | Chooses the ad account later calls work on. |
| `list_reddit_accounts` | read |  | Lists the ad accounts your connected logins can open. |
| `list_reddit_ad_accounts` | read |  | Older name for list_reddit_accounts. |
| `paidsync_report_issue` | connection |  | Sends PaidSync a short description of a problem; changes nothing in Reddit. |

### Reports

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `get_reddit_performance` | read |  | Impressions, clicks, spend and conversions by account, campaign, ad group or ad. |

### Campaigns

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_reddit_campaigns` | read |  | Lists campaigns. |
| `update_reddit_campaign` | change | yes | Changes a campaign's status or name. |
| `update_reddit_campaign_budget` | change | yes | Changes a campaign's daily budget; a change above 50% needs a second confirmation. |
| `pause_reddit_campaign` | change | no | Pauses a campaign. |
| `enable_reddit_campaign` | change | no | Turns a paused campaign on. |

### Ad groups and ads

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_reddit_adgroups` | read |  | Lists ad groups. |
| `update_reddit_adgroup` | change | yes | Changes an ad group's status, daily budget, bid or name. |
| `list_reddit_ads` | read |  | Lists ads. |
