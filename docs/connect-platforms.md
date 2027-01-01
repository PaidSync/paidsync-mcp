# Connect Google Ads, Meta Ads, LinkedIn Ads and GA4 to the PaidSync MCP server

First add the server to your client (Claude, ChatGPT, Cursor, Claude Code or Codex) with the [Quickstart](../README.md#quickstart). Then connect each platform once, in any chat, in plain words. The assistant answers with a link to the platform's own sign-in screen, so PaidSync never sees that password. You can also connect from the PaidSync dashboard; both routes use the same PaidSync login. A [platform's own address](../README.md#one-address-per-platform) works the same way and connects that platform only.

Each platform decides what the login you sign in with may see and change. If an account is missing or a change is refused, the role on the platform side is the first thing to check.

## Google Ads

1. Ask: "Connect my Google Ads".
2. On Google's screen, pick the Google login that opens your Google Ads account or your manager (MCC) account, and allow access.
3. Check it: "List my Google Ads accounts". Pick one with "Use account 123-456-7890", or name the account in each question.

- Manager accounts work, nested ones included. Client accounts under the manager are listed through it.
- Several Google logins can sit in one PaidSync connection: connect again and pick the other login.
- Reports need read access on the account in Google Ads. Changes need a Google Ads access level that allows edits (Standard or Admin).
- More: [Google Ads MCP server repo](https://github.com/PaidSync/google-ads-mcp), [guide for Claude](https://paidsync.ai/connect/google-ads-to-claude), [guide for ChatGPT](https://paidsync.ai/connect/google-ads-to-chatgpt).

## Meta Ads (Facebook and Instagram)

1. Ask: "Connect my Meta ads".
2. On Facebook's screen, keep every business and ad account you want the assistant to reach selected, then continue.
3. Check it: "List my Meta ad accounts".

- Business Managers with several ad accounts work.
- An ad account you left unselected on Facebook's screen stays invisible. Connect again and select it.
- Changes need a role on the ad account in Meta Business Settings that allows managing campaigns; a view-only role gives reports only.
- More: [Meta Ads MCP server repo](https://github.com/PaidSync/meta-ads-mcp), [guide for Claude](https://paidsync.ai/connect/meta-ads-to-claude), [guide for ChatGPT](https://paidsync.ai/connect/meta-ads-to-chatgpt).

## LinkedIn Ads

1. Ask: "Connect my LinkedIn Ads".
2. Sign in on LinkedIn's screen and allow access.
3. Check it: "List my LinkedIn ad accounts".

- Your LinkedIn member needs a role on the ad account in Campaign Manager. A Viewer gets reports; creating or changing campaigns needs Campaign Manager or Account Manager.
- New LinkedIn campaigns start as drafts.
- More: [LinkedIn Ads MCP server repo](https://github.com/PaidSync/linkedin-ads-mcp).

## Google Analytics 4

1. Ask: "Connect my Google Analytics".
2. On Google's screen, pick the Google login that opens your GA4 property.
3. Check it: "List my GA4 properties".

- GA4 connects on its own, even when Google Ads is already connected with the same Google login. Tag Manager, Merchant Center and Search Console work the same way.
- Reports need at least the Viewer role on the GA4 property. Creating key events or other settings needs the Editor role.
- Nearly all GA4 settings tools have no dry run and apply on the first call. Ask the assistant to show the change before you approve it.

## Questions to try after connecting

- "Where did my Google Ads waste money in the last 30 days?"
- "Show the last 7 days of Meta by campaign, then by placement."
- "Break down last month's LinkedIn spend by job title."
- "Sessions and key events by source and medium, last 28 days."

Checked on 11 December 2026; the addresses and the GA4 dry run note on 1 January 2027. Platform screens and role names change; if a step looks different, open an [issue](../../../issues/new).
