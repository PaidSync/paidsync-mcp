# Contributing to PaidSync

This repo documents the hosted PaidSync MCP service. The MCP server source code is closed, but the docs, examples, and prompt library in this repo are open for contributions.

## What you can contribute

- **New AI client integration example.** A new entry in `examples/` for an MCP-compatible AI client we do not cover yet.
- **New prompt recipe.** A useful prompt for a specific workflow (cross-channel audit, conversion tracking setup, agency reporting). Add to `examples/prompts.md`.
- **Documentation fix.** Typo, outdated info, clearer wording.

## What is out of scope

- Source code for the PaidSync MCP server. The server is a hosted managed service, not open source.
- Pricing or plan changes. Pricing is set by the PaidSync team.
- New tools as a pull request. Ask for one in [an issue](../../issues/new) or at support@paidsync.ai instead.

## How to contribute

1. Fork the repo.
2. Create a branch: `git checkout -b add-prompt-pmax-audit`
3. Make your change. Keep edits focused (one PR per topic).
4. Open a PR with:
   - What you added
   - Why it matters
   - A real-world scenario where the example or prompt applies
5. We review weekly. Most PRs merge or get feedback within 7 days.

## Registry entries

The [MCP Registry](https://registry.modelcontextprotocol.io) entry for the main address is `server.json`. Six platform addresses have their own in `servers/<slug>/server.json`. A push to `main` that changes the main file publishes it. The platform entries stand under our domain name (`ai.paidsync/...`), and we publish them by hand with the key that proves the domain. A published version cannot be edited, so raise `version` with every change. Where a platform has its own repository, keep the `server.json` there identical.

## Help server

`help-server/server.mjs` is the same file in this repo and in the ten platform repos. It holds no facts of its own: it reads the README, `docs/`, `examples/` and `server.json` beside it. To correct an answer, correct the page. A change to the program goes into all of them.

## Style rules for prompts and docs

- Use plain English. No SaaS jargon ("supercharge", "unleash", "game-changer").
- No em dashes. Use periods, commas, or restructure.
- Specific is better than vague. "Pause ad groups under 1.5x ROAS" beats "optimize underperformers".
- Mention real platforms by name (Google Ads, Meta, LinkedIn, TikTok) not "all your ad platforms".
- Prompts must be paste-ready. Someone should be able to copy your prompt directly into Claude or ChatGPT and run it.

## Code of conduct

Be useful, be specific, be honest. Disagreements about feature accuracy are resolved with screenshots and live tests, not arguments.

## License

By contributing, you agree your contribution is licensed under MIT (same as this repo).
