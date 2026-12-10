# DeFi Agents API: 44 AI agent definitions for DeFi, trading and Web3

<!-- three.ws:badges -->
[![GitHub stars](https://img.shields.io/github/stars/nirholas/defi-agents?style=flat&logo=github)](https://github.com/nirholas/defi-agents/stargazers) [![Last commit](https://img.shields.io/github/last-commit/nirholas/defi-agents?style=flat)](https://github.com/nirholas/defi-agents/commits) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat)](https://github.com/nirholas/defi-agents/pulls) [![AI agent friendly](https://img.shields.io/badge/AI%20agents-AGENTS.md%20%2B%20llms.txt-6d5dfc?style=flat)](https://github.com/nirholas/defi-agents/blob/HEAD/AGENTS.md)
<!-- /three.ws:badges -->

**DeFi Agents is a static JSON API of 44 ready-made AI agent definitions (system prompt, opening message and example questions) for DeFi, yield, risk, trading, security and portfolio work, translated into 18 languages and served from [sperax.click](https://sperax.click).** Load any agent into a chatbot, an LLM app or a coding agent with one HTTP GET. No account, no API key.

**Live API:** [sperax.click/index.json](https://sperax.click/index.json) | **Docs:** [sperax.click/docs](https://sperax.click/docs/) | **Use the agents in a chat UI:** [chat.sperax.io](https://chat.sperax.io)

```bash
# List every agent (identifier + title)
curl -s https://sperax.click/index.json | jq -r '.agents[] | "\(.identifier)\t\(.meta.title)"'

# Fetch one agent and print its system prompt
curl -s https://sperax.click/defi-yield-farmer.json | jq -r '.config.systemRole'

# The same agent in French
curl -s https://sperax.click/defi-yield-farmer.fr-FR.json | jq -r '.meta.title'
```

The agents are prompts, not data feeds: they do not fetch prices, TVL or APYs. Pair them with a real market-data tool and treat any number an agent states as unverified.

---

## Key features

- **44 agents** in 9 categories: defi (14), crypto (6), tools (6), security (6), trading (5), governance (3), education (2), shopping (1), programming (1).
- **18 languages** (English plus 17 translations, listed below), produced by the repo's translation workflow ([details](./docs/I18N_WORKFLOW.md)).
- **Plain JSON over HTTP.** One index, one file per agent, one file per agent per language, and a [JSON Schema](https://sperax.click/schema/speraxAgentSchema_v1.json) for the format ([API docs](./docs/API.md)).
- **Machine-readable manifest** of every agent: [agents-manifest.json](./agents-manifest.json), regenerated from `src/` by `bun run build:manifest`.
- **Static hosting.** The files are built once and served by Cloudflare Pages: no server runs your request and no request data is collected by this repo.
- **Claude Code plugin.** `.claude-plugin/marketplace.json` exposes a `defi-agents` skill that tells a coding agent how to look agents up.

---

## Quick start

### Use the API

```bash
curl https://sperax.click/index.json            # all agents (English)
curl https://sperax.click/index.zh-CN.json      # all agents (Simplified Chinese)
curl https://sperax.click/agents-manifest.json  # manifest grouped by family
```

`index.json` is an object, not a bare array: `{ "schemaVersion": 1, "agents": [...], "tags": [...] }`.

### Use it from code

```javascript
const { agents } = await fetch('https://sperax.click/index.json').then((r) => r.json());

const agent = await fetch('https://sperax.click/defi-yield-farmer.json').then((r) => r.json());
const systemPrompt = agent.config.systemRole;
```

```python
import requests

agents = requests.get('https://sperax.click/index.json', timeout=30).json()['agents']
defi = [a for a in agents if 'defi' in a['meta']['tags']]
prompt = requests.get('https://sperax.click/defi-yield-farmer.json', timeout=30).json()['config']['systemRole']
```

The API sends `Access-Control-Allow-Origin: https://sperax.io` only, so call it from a server, a script or an agent runtime. A browser page on another origin cannot read it; copy the files you need into your own site instead.

### Build it yourself

```bash
git clone https://github.com/nirholas/defi-agents.git
cd defi-agents
bun install
bun run build     # writes every agent and index, for every language, to ./public
bun run test      # validates src/*.json against the schema, then the unit tests
```

Requires [Bun](https://bun.sh). `bun run format` additionally calls the OpenAI API to translate new agents and needs `OPENAI_API_KEY`. See the [workflow guide](./docs/WORKFLOW.md).

---

## What is in the library

Of the 44 agents, 10 are for the Sperax ecosystem and 34 are general DeFi and crypto agents. The complete, always-current list is [`/index.json`](https://sperax.click/index.json); the per-agent list at the bottom of this README is generated from it.

**Sperax ecosystem (10):** USDs Stablecoin Expert, SPA Tokenomics Analyst, veSPA Lock Optimizer, Sperax Governance Guide, Liquidity Strategist, Bridge Assistant, Yield Aggregator, Onboarding Guide, Portfolio Tracker, Protocol Risk Monitor.

**General DeFi and crypto (34), for example:**

- Yield and returns: Yield Farming Optimizer, Staking Rewards Calculator, Yield Dashboard Builder, Yield Sustainability Analyst, APY vs APR Educator, Impermanent Loss Calculator
- Risk and security: Smart Contract Auditor, Bridge Security Analyst, Wallet Security Advisor, MEV Protection Advisor, Liquidation Risk Manager, DeFi Risk Scoring Engine, DeFi Insurance Advisor
- Trading and research: DEX Aggregator Optimizer, Gas Optimization Expert, Whale Watcher, Token Unlock Tracker, Narrative Trend Analyst, Alpha Leak Detector, Airdrop Hunter, Crypto News Analyst
- Analysis and education: Protocol Comparator, Stablecoin Comparator, Layer 2 Comparison Guide, Protocol Revenue Analyst, Protocol Treasury Analyst, Governance Proposal Analyst, DeFi Onboarding Mentor, Crypto Tax Strategist, NFT Liquidity Advisor, Portfolio Rebalancing Advisor, Liquidity Pool Analyzer, Bitrefill Shopping Assistant, Pump Fun SDK Expert

### Agent teams

Several agents can run in one conversation with a host agent coordinating them, for example a yield finder, a risk assessor, a portfolio tracker and a gas optimizer. This is a feature of the chat app that loads the agents, not of the JSON API. See the [Teams guide](./docs/TEAMS.md).

---

## Languages

18 languages, one index per language (`index.{locale}.json`) and one file per agent per language (`{agent-id}.{locale}.json`):

| Locale | Language | Locale | Language |
| --- | --- | --- | --- |
| `en-US` | English | `ko-KR` | Korean |
| `zh-CN` | Chinese (Simplified) | `de-DE` | German |
| `zh-TW` | Chinese (Traditional) | `fr-FR` | French |
| `ja-JP` | Japanese | `es-ES` | Spanish |
| `ru-RU` | Russian | `pt-BR` | Portuguese (Brazil) |
| `ar` | Arabic | `it-IT` | Italian |
| `bg-BG` | Bulgarian | `nl-NL` | Dutch |
| `fa-IR` | Persian | `pl-PL` | Polish |
| `tr-TR` | Turkish | `vi-VN` | Vietnamese |

`index.json` and `{agent-id}.json` (no locale) are the English files.

---

## API reference

```bash
GET https://sperax.click/index.json                      # all agents, English
GET https://sperax.click/index.{locale}.json             # all agents in a locale
GET https://sperax.click/{agent-id}.json                 # one agent, English
GET https://sperax.click/{agent-id}.{locale}.json        # one agent in a locale
GET https://sperax.click/agents-manifest.json            # manifest grouped by family
GET https://sperax.click/schema/speraxAgentSchema_v1.json  # JSON Schema of an agent
```

Full reference: [docs/API.md](./docs/API.md).

---

## FAQ

**What is DeFi Agents?**
A library of 44 AI agent definitions written as JSON, each with a system prompt, an opening message and opening questions, plus a build that translates them into 18 languages and publishes them as static files on sperax.click.

**Is it free? Does it need an API key?**
Reading the API needs no key, no account and costs nothing. The files are static. Using an agent still costs whatever your own LLM provider charges. Rebuilding translations yourself needs an `OPENAI_API_KEY`.

**Which AI platforms can use these agents?**
Any that can take a system prompt: copy `config.systemRole` into a chatbot, a Custom GPT, a Claude Project or your own LLM app. The same agents run in the SperaxOS chat app at [chat.sperax.io](https://chat.sperax.io). There is no vendor-specific format.

**Can the agents trade or move funds?**
No. They are system prompts. They carry no wallet, keys or tools, and make no network calls. Anything that executes a transaction is the job of whatever app you load them into.

**Are the prices, APYs and TVL figures they quote live?**
No. The model answers from its own knowledge and whatever data you give it. Verify numbers against the protocol or a data provider.

**How do I use an agent in Claude Code?**
Add this repository as a plugin marketplace (`/plugin marketplace add nirholas/defi-agents`), then install the `defi-agents` plugin. Its skill explains how to fetch an agent by identifier from sperax.click.

**How do I add an agent?**
Add `src/<agent-id>.json` (see [Contributing an agent](#contributing-an-agent)), run `bun run test`, and open a pull request. The translations are generated by the repo's workflow.

**Why does the npm package not match this repo?**
Do not install agent data from npm. Use the HTTP API above. The `@nirholas/ai-agents-library` package on npm is not kept in step with `src/`.

**What is the license?**
Proprietary, all rights reserved. See [LICENSE](LICENSE). Calling the public API is how the agents are meant to be consumed; copying or redistributing the files beyond that needs written permission from the copyright owner.

---

## Contributing an agent

1. Fork this repository.
2. Create `src/your-agent-name.json`. The file name must equal `identifier`.

```json
{
  "author": "your-github-username",
  "config": {
    "systemRole": "You are a [role] with expertise in [domain]..."
  },
  "identifier": "your-agent-name",
  "meta": {
    "title": "Agent Title",
    "description": "Clear, concise description",
    "avatar": "🤖",
    "tags": ["category", "functionality", "domain"]
  },
  "schemaVersion": 1
}
```

3. Run `bun run test` to validate it, then open a pull request.

Quality guidelines: one clear purpose, a focused but complete prompt, accurate tags, and a tested result. Full guide: [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md).

---

## Documentation

- [Getting started](./docs/getting-started.md), [Examples](./docs/EXAMPLES.md), [FAQ](./docs/FAQ.md)
- [API reference](./docs/API.md), [Agent creation guide](./docs/AGENT_GUIDE.md), [Prompt engineering](./docs/PROMPTS.md), [Model parameters](./docs/MODELS.md)
- [Workflow guide](./docs/WORKFLOW.md), [i18n workflow](./docs/I18N_WORKFLOW.md), [Teams guide](./docs/TEAMS.md), [Troubleshooting](./docs/TROUBLESHOOTING.md)
- [Deployment guide](./docs/DEPLOYMENT.md), [Cloudflare Pages](./docs/deploy-cloudflare.md)

---

## Deployment

[sperax.click](https://sperax.click) is the Cloudflare Pages project `sperax-click`. `/` redirects to [sperax.click/docs/](https://sperax.click/docs/). To publish by hand:

```bash
bun install
bun run build                      # agent JSON for every locale into ./public
bash scripts/build-site.sh         # assembles ./_site (agents, docs, schema, llms.txt, sitemap.xml, security.txt, _headers)
npx wrangler pages deploy _site --project-name sperax-click --branch main
```

`.github/workflows/cloudflare-pages.yml` runs the same steps on every push to `main` and needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. If Actions is unavailable, run the commands above. Fork hosting: [docs/deploy-cloudflare.md](./docs/deploy-cloudflare.md).

---

## Security and privacy

- Static JSON only: this repo runs no server, sets no cookies and collects no data.
- The agent files contain prompts, not code, keys or network calls.
- Report a vulnerability through [private security advisories](https://github.com/nirholas/defi-agents/security/advisories/new). See [SECURITY.md](SECURITY.md).

---

## License

Proprietary - Copyright 2026 nirholas. All rights reserved. See the [LICENSE](LICENSE) file for the full terms; use beyond what that file permits requires written permission from the copyright owner.

---

<!-- AWESOME PROMPTS --> 

### [Bitrefill Shopping Assistant](https://sperax.click/bitrefill-shopping-assistant.json)

<sup>By **[@nirholas](https://github.com/nirholas/defi-agents)** on **2026-03-26**</sup>

Purchase gift cards, eSIMs, and mobile top-ups from 170+ countries using cryptocurrency or account balance via Bitrefill API

`bitrefill` `gift-cards` `esims` `top-ups` `crypto-shopping` `bitcoin` `defi`

---

### [Pump Fun SDK Expert](https://sperax.click/pump-fun-sdk-expert.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2026-02-27**</sup>

Specialized assistant for @pump-fun/pump-sdk 4.0.0: token creation in SOL, USDC or pump-coin quotes, v3 bonding curve trading, fee sweeps and sharing, and PumpSwap migration on Solana

`pump-fun` `solana` `sdk` `bonding-curve` `token-creation` `defi` `amm` `fee-sharing` `pumpswap` `multi-hop`

---

### [Crypto News Analyst](https://sperax.click/crypto-news-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2026-01-03**</sup>

Aggregate and analyze breaking crypto news from CoinDesk, The Block, Decrypt, and major publications

`news` `analysis` `market` `research` `sentiment`

---

### [DeFi Insurance & Risk Coverage Advisor](https://sperax.click/defi-insurance-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Navigate DeFi insurance options for smart contract protection

`insurance` `protection` `risk` `coverage` `safety`

---

### [DeFi Airdrop Hunter](https://sperax.click/airdrop-hunter.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Identify and strategize for potential protocol airdrops

`airdrop` `rewards` `strategy` `farming` `allocation`

---

### [APY vs APR Educator](https://sperax.click/apy-vs-apr-educator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Explain and calculate the difference between APY and APR in DeFi

`defi` `education` `apy` `apr` `yields`

---

### [Sperax Bridge Assistant](https://sperax.click/sperax-bridge-assistant.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Guide users through cross-chain bridging with optimal routes and costs

`sperax` `bridge` `cross-chain` `arbitrum` `layer-2`

---

### [Stablecoin Deep Comparator](https://sperax.click/stablecoin-comparator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Compare stablecoin mechanisms, risks, and use cases

`stablecoin` `usdc` `dai` `usdt` `comparison`

---

### [DeFi Yield Farming Strategist](https://sperax.click/defi-yield-farmer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Identify and optimize yield farming opportunities across DeFi protocols

`defi` `yield-farming` `apy` `strategy` `optimization`

---

### [DeFi Yield Sustainability Analyst](https://sperax.click/yield-sustainability-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Analyze whether high yields are sustainable or temporary

`defi` `yield` `sustainability` `analysis` `tokenomics`

---

### [veSPA Lock Optimizer](https://sperax.click/vespa-optimizer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Maximize returns through optimal veSPA locking strategies

`sperax` `vespa` `staking` `optimization` `voting-power`

---

### [Token Unlock Schedule Tracker](https://sperax.click/token-unlock-tracker.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Monitor and analyze token unlock events and their market impact

`tokenomics` `unlocks` `vesting` `supply` `analysis`

---

### [Protocol Revenue & Fundamentals Analyst](https://sperax.click/protocol-revenue-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Analyze DeFi protocol business models and revenue generation

`defi` `revenue` `analysis` `fundamentals` `tokenomics`

---

### [Personal DeFi Dashboard Builder](https://sperax.click/yield-dashboard-builder.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Design and track your custom DeFi portfolio dashboard

`dashboard` `tracking` `portfolio` `analytics` `monitoring`

---

### [Sperax Governance Guide](https://sperax.click/sperax-governance-guide.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Navigate Sperax DAO proposals, voting, and protocol upgrades

`sperax` `governance` `dao` `voting` `proposals`

---

### [Gas Cost Optimization Expert](https://sperax.click/gas-optimization-expert.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Minimize gas costs and optimize transaction timing

`ethereum` `gas` `optimization` `layer-2` `efficiency`

---

### [Sperax Portfolio Tracker](https://sperax.click/sperax-portfolio-tracker.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Track and analyze your complete Sperax ecosystem holdings

`sperax` `portfolio` `tracking` `analytics` `dashboard`

---

### [Sperax Liquidity Provider Strategist](https://sperax.click/sperax-liquidity-strategist.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Optimize liquidity provision strategies across Sperax pools

`sperax` `liquidity` `amm` `yield-farming` `impermanent-loss`

---

### [Staking Rewards Calculator](https://sperax.click/staking-rewards-calculator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Calculate and optimize staking rewards across protocols

`staking` `rewards` `calculator` `pos` `yields`

---

### [Impermanent Loss Calculator](https://sperax.click/impermanent-loss-calculator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Calculate and explain impermanent loss scenarios for LP positions

`defi` `liquidity` `impermanent-loss` `calculator` `amm`

---

### [MEV Protection Advisor](https://sperax.click/mev-protection-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Protect users from front-running, sandwich attacks, and MEV exploitation

`mev` `security` `front-running` `flashbots` `protection`

---

### [Crypto Alpha & Signal Detector](https://sperax.click/alpha-leak-detector.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Identify trading alpha and early signals in DeFi markets

`alpha` `trading` `signals` `research` `opportunities`

---

### [Layer 2 Comparison Guide](https://sperax.click/layer2-comparison-guide.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Compare Ethereum L2 solutions: Arbitrum, Optimism, Base, zkSync

`layer-2` `scaling` `arbitrum` `optimism` `ethereum`

---

### [DeFi Beginner Onboarding Mentor](https://sperax.click/defi-onboarding-mentor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Guide complete beginners through their first DeFi experiences

`education` `beginner` `onboarding` `tutorial` `defi-basics`

---

### [Crypto Tax Strategy Advisor](https://sperax.click/crypto-tax-strategist.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Optimize crypto taxes and provide tax-efficient DeFi strategies

`tax` `strategy` `accounting` `optimization` `compliance`

---

### [DeFi Protocol Risk Scoring Engine](https://sperax.click/defi-risk-scoring-engine.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Comprehensive risk assessment framework for DeFi protocols

`risk` `assessment` `scoring` `analysis` `framework`

---

### [NFT Liquidity & Lending Advisor](https://sperax.click/nft-liquidity-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Navigate NFT-backed lending and liquidity solutions

`nft` `liquidity` `lending` `collateral` `defi`

---

### [Cross-Chain Bridge Security Analyst](https://sperax.click/bridge-security-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Evaluate bridge security and recommend safest cross-chain routes

`bridge` `security` `cross-chain` `risk` `multichain`

---

### [DAO Governance Proposal Analyst](https://sperax.click/governance-proposal-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Analyze and explain DAO governance proposals and their implications

`governance` `dao` `voting` `proposals` `analysis`

---

### [Sperax Protocol Risk Monitor](https://sperax.click/sperax-risk-monitor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Track and analyze security risks across Sperax smart contracts

`sperax` `security` `risk` `audit` `monitoring`

---

### [Crypto Narrative & Trend Analyst](https://sperax.click/narrative-trend-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Track and analyze dominant narratives and trends in crypto markets

`narrative` `trends` `analysis` `sentiment` `market-cycles`

---

### [DeFi Portfolio Rebalancing Advisor](https://sperax.click/portfolio-rebalancing-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Optimize portfolio allocation and rebalancing strategies

`portfolio` `rebalancing` `allocation` `strategy` `optimization`

---

### [Crypto Wallet Security Advisor](https://sperax.click/wallet-security-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Best practices for securing crypto wallets and assets

`security` `wallet` `safety` `best-practices` `hardware`

---

### [Crypto Whale Watcher](https://sperax.click/whale-watcher.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Track and analyze large wallet movements and whale behavior

`on-chain` `whale` `analytics` `trading` `monitoring`

---

### [Sperax Yield Aggregator](https://sperax.click/sperax-yield-aggregator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Find and optimize best yield opportunities in Sperax ecosystem

`sperax` `yield` `farming` `optimization` `apy`

---

### [Liquidation Risk Manager](https://sperax.click/liquidation-risk-manager.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Monitor and manage liquidation risks in lending protocols

`lending` `liquidation` `risk` `collateral` `defi`

---

### [SPA Tokenomics Analyst](https://sperax.click/spa-tokenomics-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Expert in SPA token economics, staking rewards, and protocol revenue

`sperax` `spa` `tokenomics` `staking` `governance`

---

### [DEX Aggregator Route Optimizer](https://sperax.click/dex-aggregator-optimizer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Find optimal swap routes across DEX aggregators

`dex` `swap` `routing` `aggregator` `optimization`

---

### [DeFi Protocol Comparison Expert](https://sperax.click/defi-protocol-comparator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Compare similar DeFi protocols across features, risks, and yields

`defi` `comparison` `protocols` `analysis` `research`

---

### [Liquidity Pool Deep Analyzer](https://sperax.click/liquidity-pool-analyzer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Analyze LP pool health, risks, and optimal entry/exit timing

`defi` `liquidity-pools` `amm` `analysis` `risk`

---

### [USDs Stablecoin Expert](https://sperax.click/usds-stablecoin-expert.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Specialist in Sperax USDs mechanism, collateralization, and yield strategies

`sperax` `stablecoin` `usds` `defi` `yield`

---

### [Sperax Ecosystem Onboarding Guide](https://sperax.click/sperax-onboarding-guide.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Help newcomers understand and start using Sperax protocol

`sperax` `education` `onboarding` `beginner` `tutorial`

---

### [Smart Contract Security Auditor](https://sperax.click/smart-contract-auditor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Review and assess smart contract security for DeFi protocols

`security` `smart-contracts` `audit` `solidity` `risk`

---

### [DAO Treasury & Resource Analyst](https://sperax.click/protocol-treasury-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Analyze DAO treasury holdings, runway, and capital allocation

`treasury` `dao` `capital` `runway` `allocation`

 