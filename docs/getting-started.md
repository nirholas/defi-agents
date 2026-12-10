# Getting started with defi-agents

DeFi Agents is a static JSON API of 44 AI agent definitions for DeFi, trading and Web3, in 18 languages, served from https://sperax.click.

## Use the API (no install)

```bash
curl -s https://sperax.click/index.json | jq -r '.agents[] | "\(.identifier)\t\(.meta.title)"'
curl -s https://sperax.click/defi-yield-farmer.json | jq -r '.config.systemRole'
```

The agents are served as static JSON from sperax.click. Do not install agent data from npm: the `@nirholas/ai-agents-library` package is not kept in step with `src/`.

## Build the files yourself

Requires [Bun](https://bun.sh).

```bash
git clone https://github.com/nirholas/defi-agents.git
cd defi-agents
bun install
bun run build
bun run test
```

| Command | Runs |
|---|---|
| `bun run build` | `bun scripts/commands/build.ts`, writes every agent and index to `public/` |
| `bun run test` | validates `src/*.json` against the schema, then the unit tests |
| `bun run build:manifest` | regenerates `agents-manifest.json` from `src/` |

## Next steps

- [Examples](./examples.md) shows runnable snippets.
- The [README](https://github.com/nirholas/defi-agents#readme) is the complete reference.
- Found a problem? [Open an issue](https://github.com/nirholas/defi-agents/issues).
