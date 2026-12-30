# Industrial Web Dev MCP Kit

This workspace Antigravity plugin bundles recommended Model Context Protocol (MCP) servers for full-stack development, browser/E2E testing, and live framework documentation lookup.

## Why It Ships Disabled

`"disabled": true` is set in `plugin.json` so opening the repository never downloads or launches external `npx` packages unexpectedly.

## Enabling

1. Review `mcp_config.json`.
2. Ensure Node.js (`npx`) and internet access are available.
3. Open **Customizations** in Antigravity and toggle **Industrial Web Dev MCP Kit** on (or copy desired entries into `~/.gemini/config/mcp_config.json`).

## Optional Credentialed / Docker MCPs

See `mcp_config.full.example.json` for optional GitHub, PostgreSQL, and Semgrep MCP definitions. Supply credentials via environment variables — never commit real API keys, tokens, or connection strings to Git.

> Note: Check `docs/MCPS_AND_PLUGINS.md` before enabling `context7` or `github` if you prefer the official Antigravity Marketplace plugins instead.
