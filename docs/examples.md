# defi-agents examples

Copy-paste requests and build commands for the DeFi Agents API at https://sperax.click.

## Example 1

```bash
# Get all agents (English)
curl https://sperax.click/index.json

# Get agents in any language
curl https://sperax.click/index.zh-CN.json

# Get agent manifest for indexing
curl https://sperax.click/agents-manifest.json
```

## Example 2

```text
https://sperax.click/index.json
```

## Example 3

```text
https://sperax.click/index.{locale}.json
```

## Example 4

```bash
git clone https://github.com/nirholas/defi-agents.git
cd defi-agents
bun install
bun run test
bun run build
```

## Example 5

```text
- Yield Optimizer (finds opportunities)
- Risk Assessment Agent (evaluates safety)
- Portfolio Tracker (monitors performance)
- Gas Optimizer (minimizes costs)
```

## Example 6

```bash
# Main index (all agents)
GET https://sperax.click/index.json

# Individual agent (English)
GET https://sperax.click/{agent-id}.json

# Localized agent
GET https://sperax.click/{agent-id}.zh-CN.json

# Language-specific index
GET https://sperax.click/index.zh-CN.json
```

Every snippet above is taken from the [repository documentation](https://github.com/nirholas/defi-agents#readme).
