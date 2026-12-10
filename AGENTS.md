# defi-agents Development Guidelines

> Static JSON API of 44 AI agent definitions for DeFi, trading and Web3, in 18 languages, served from https://sperax.click.

## Project overview

`src/<agent-id>.json` holds one agent each (system prompt, opening message, example questions). `bun run build` translates nothing: it reads `src/` and `locales/` and writes every agent and index, for 18 languages, to `public/` (git-ignored). `scripts/build-site.sh` assembles `_site/` (agents, `docs/`, schema, `llms.txt`, `sitemap.xml`, `.well-known/security.txt`) for Cloudflare Pages. This is a data library: there is no MCP server and no runtime API.

## Commands (Bun, TypeScript)

- `bun install`
- `bun run test`: validates every `src/*.json` against the schema, checks identifiers equal file names, then runs the unit tests (`bun test scripts`)
- `bun run build`: writes `public/`
- `bun run build:manifest`: regenerates `agents-manifest.json` from `src/`; commit the result when you add or remove an agent
- `bun run awesome`: rebuilds, then regenerates the agent list at the bottom of `README.md` and `README.zh-CN.md`
- `bun run format`: normalises `src/` and translates new agents with the OpenAI API (needs `OPENAI_API_KEY`)
- `bun run type-check`

## Rules

- The file name of an agent must equal its `identifier`.
- Do not hand-edit `agents-manifest.json` or the list after `<!-- AWESOME PROMPTS -->` in the READMEs; regenerate them.
- Keep counts (agents, languages) in docs derived from `src/` and `.i18nrc.js`, not typed from memory.
- Agents are prompts. Do not add wallet keys, private endpoints or instructions to execute transactions.
- Follow the existing code style and see [CONTRIBUTING.md](CONTRIBUTING.md).

## Terminal management

- Use background terminals for every command so a terminal ID is returned, and kill the terminal when the command completes.
- Do not reuse foreground shell sessions: stale sessions block later terminal operations in Codespaces.
- In GitHub Codespaces, agent-spawned terminals may be hidden but still work. If a terminal is unresponsive, kill it and start a new one.
