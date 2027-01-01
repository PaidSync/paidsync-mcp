# ChatGPT Ads (OpenAI) address of the PaidSync MCP server

`https://mcp.paidsync.ai/mcp/chatgpt-ads` serves only the ChatGPT Ads tools of the [hosted PaidSync server](../../README.md), plus the tools that connect the account. PaidSync is a third party, independent of OpenAI.

## Set up

```bash
claude mcp add --transport http paidsync-chatgpt-ads https://mcp.paidsync.ai/mcp/chatgpt-ads
```

Then type `/mcp` in a session and sign in to PaidSync. Other clients take this address in place of the main one in the [Quickstart](../../README.md#quickstart). Say "Connect my ChatGPT Ads" and open the link.

## Limits

- Connecting uses an OpenAI Ads API key, not a sign-in. You enter it on the PaidSync dashboard, never in the chat, and each key opens one ad account.
- Pausing, enabling and archiving campaigns, ad groups and ads have no preview; each call needs an explicit confirmation instead.
- Archiving is permanent. Pause instead if you only want to stop spend.
- A budget change has to send the whole budget; fields left out are cleared.
- New ads are chat cards. Ads with 4 to 6 images work only on accounts OpenAI has made eligible.
- Uploading an image has no preview.
- In ChatGPT this address lists 11 tools and no change tools.

## Tools

29 tools: 10 read, 16 change something in ChatGPT Ads, 3 handle the connection to PaidSync. 6 of the 16 change tools show a preview first.

Counted on 1 January 2027 from the server version that was live that day. ChatGPT gets a shorter list (11 tools). The list your client shows is the live one and wins if this page disagrees.

Kind: `read` changes nothing. `change` writes to the platform. `connection` signs in, picks the account or reports a problem to PaidSync. Preview first: `yes` means the tool, by default, shows what it would do and sends nothing until a call tells it to apply.

### Connection and accounts

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `connect_platform` | connection |  | Returns a link to the PaidSync dashboard page where you enter your OpenAI Ads API key. |
| `openai_auth_status` | read |  | Shows whether an OpenAI Ads API key is stored and for which account. |
| `set_active_openai_account` | connection |  | Chooses the ad account later calls work on. |
| `get_openai_active_account` | read |  | Shows which account is chosen now. |
| `list_openai_accounts` | read |  | Lists the ad accounts behind your stored keys. |
| `list_openai_ad_accounts` | read |  | Older name for list_openai_accounts. |
| `list_openai_organizations` | read |  | Lists the OpenAI organizations of the key holder. |
| `paidsync_report_issue` | connection |  | Sends PaidSync a short description of a problem; changes nothing in ChatGPT Ads. |

### Reports

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `get_openai_performance` | read |  | Impressions, clicks, spend, CTR, CPC and CPM by account, campaign, ad group or ad. |

### Campaigns

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_openai_campaigns` | read |  | Lists campaigns with status and budget. |
| `create_openai_campaign` | change | yes | Creates a campaign, paused. |
| `update_openai_campaign` | change | yes | Changes a campaign; a budget has to be sent whole. |
| `pause_openai_campaign` | change | no | Pauses a campaign. |
| `enable_openai_campaign` | change | no | Turns a campaign on. |
| `archive_openai_campaign` | change | no | Archives a campaign for good. |
| `search_openai_geo_locations` | read |  | Finds location ids for countries, regions and US market areas. |

### Ad groups

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_openai_adgroups` | read |  | Lists a campaign's ad groups. |
| `create_openai_adgroup` | change | yes | Creates an ad group, paused. |
| `update_openai_adgroup` | change | yes | Changes an ad group, including its bidding. |
| `pause_openai_adgroup` | change | no | Pauses an ad group. |
| `enable_openai_adgroup` | change | no | Turns an ad group on. |
| `archive_openai_adgroup` | change | no | Archives an ad group for good. |

### Ads

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_openai_ads` | read |  | Lists an ad group's ads. |
| `create_openai_ad` | change | yes | Creates a chat card ad with one image, or 4 to 6 images on eligible accounts. |
| `update_openai_ad` | change | yes | Changes an ad. |
| `pause_openai_ad` | change | no | Pauses an ad. |
| `enable_openai_ad` | change | no | Turns an ad on. |
| `archive_openai_ad` | change | no | Archives an ad for good. |
| `upload_openai_creative_image` | change | no | Uploads an image from a public link for use in an ad. |
