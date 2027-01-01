# Google Merchant Center address of the PaidSync MCP server

`https://mcp.paidsync.ai/mcp/merchant-center` serves only the Merchant Center tools of the [hosted PaidSync server](../../README.md), plus the tools that connect the account. Its registry entry is [server.json](./server.json). PaidSync is a third party, independent of Google.

## Set up

```bash
claude mcp add --transport http paidsync-merchant-center https://mcp.paidsync.ai/mcp/merchant-center
```

Then type `/mcp` in a session and sign in to PaidSync. Other clients take this address in place of the main one in the [Quickstart](../../README.md#quickstart). Say "Connect my Merchant Center" and sign in with the Google login that opens the account.

## Limits

- It manages products, feeds, shipping and returns, not ads. Shopping campaigns are on the Google Ads address.
- Creating a supplemental feed and linking Google Ads have no preview.
- A Google Ads link works only after an admin of that Google Ads account approves it in Google Ads.
- Shipping changes need admin access in Merchant Center, and a Shopify import can overwrite them.
- Return policies cannot be edited, because Google offers no update. Create a new one, then delete the old one.
- Adding a product with an id that already exists in the same feed replaces that product.
- Product results run 1 to 2 days behind, and price comparisons exist only for some products.
- In ChatGPT this address lists 16 tools and no change tools.

## Tools

27 tools: 14 read, 10 change something in Google Merchant Center, 3 handle the connection to PaidSync. 7 of the 10 change tools show a preview first.

Counted on 1 January 2027 from the server version that was live that day. ChatGPT gets a shorter list (16 tools). The list your client shows is the live one and wins if this page disagrees.

Kind: `read` changes nothing. `change` writes to the platform. `connection` signs in, picks the account or reports a problem to PaidSync. Preview first: `yes` means the tool, by default, shows what it would do and sends nothing until a call tells it to apply.

### Connection and accounts

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `connect_platform` | connection |  | Returns a sign-in link to connect Google Merchant Center to PaidSync. |
| `merchant_auth_status` | read |  | Shows whether Merchant Center is connected and when the sign-in expires. |
| `set_active_merchant_account` | connection |  | Chooses the Merchant Center account later calls work on. |
| `list_merchant_accounts` | read |  | Lists the accounts your connected Google logins can open, including sub-accounts. |
| `get_merchant_account_status` | read |  | Shows account problems, their severity and whether Google Ads is linked. |
| `register_gcp_developer` | change | no | One-time developer registration for whoever runs the server; customers do not need it. |
| `paidsync_report_issue` | connection |  | Sends PaidSync a short description of a problem; changes nothing in Merchant Center. |

### Products

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_products` | read |  | Lists products with price, availability and image. |
| `merchant_insert_product` | change | yes | Adds a product, or replaces the one with the same id. |
| `merchant_delete_product` | change | yes | Deletes a product. |

### Product problems

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `list_product_issues` | read |  | Lists product disapprovals and warnings with how to fix them. |
| `list_merchant_offer_issues` | read |  | Groups one page of product problems by product id. |
| `summarize_merchant_offer_issues` | read |  | Counts products per problem for the whole account. |

### Reports and prices

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `get_product_performance` | read |  | Clicks, impressions, CTR and conversions per product; data runs 1 to 2 days behind. |
| `get_merchant_price_insights` | read |  | Compares your prices with other sellers and shows Google's suggested prices. |

### Feeds and links

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `merchant_list_data_sources` | read |  | Lists the account's data sources. |
| `update_merchant_data_source` | change | yes | Changes where a primary data source's products may show, and in which countries. |
| `merchant_create_supplemental_feed` | change | no | Creates a supplemental data source for overrides such as titles or labels. |
| `merchant_list_links` | read |  | Lists linked services such as Google Ads. |
| `merchant_create_link` | change | no | Asks to link a Google Ads account; its admin has to approve in Google Ads. |
| `merchant_delete_link` | change | yes | Removes a link to a service. |

### Shipping and returns

| Tool | Kind | Preview first | What it does |
| --- | --- | --- | --- |
| `get_merchant_shipping_settings` | read |  | Shows shipping services, rates and delivery times. |
| `update_merchant_shipping_settings` | change | yes | Changes shipping services you name; the others stay as they are. |
| `list_merchant_return_policies` | read |  | Lists online return policies. |
| `get_merchant_return_policy` | read |  | Shows one return policy. |
| `create_merchant_return_policy` | change | yes | Creates a return policy; Google does not let a policy be edited. |
| `delete_merchant_return_policy` | change | yes | Deletes a return policy for good. |
