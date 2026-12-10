# DeFi Agents API：44 个面向 DeFi、交易与 Web3 的 AI 智能体定义

**DeFi Agents 是一个静态 JSON API，提供 44 个现成的 AI 智能体定义（系统提示词、开场白和示例问题），覆盖 DeFi、收益、风险、交易、安全和投资组合场景，已翻译为 18 种语言，托管在 [sperax.click](https://sperax.click)。** 一次 HTTP GET 即可把任意智能体加载到聊天机器人、LLM 应用或编码智能体中。无需账号，无需 API 密钥。

[English README](./README.md) | **在线 API：** [sperax.click/index.json](https://sperax.click/index.json) | **文档：** [sperax.click/docs](https://sperax.click/docs/) | **聊天界面：** [chat.sperax.io](https://chat.sperax.io)

```bash
# 列出所有智能体（identifier + 标题）
curl -s https://sperax.click/index.json | jq -r '.agents[] | "\(.identifier)\t\(.meta.title)"'

# 获取一个智能体并打印其系统提示词
curl -s https://sperax.click/defi-yield-farmer.json | jq -r '.config.systemRole'

# 同一智能体的简体中文版本
curl -s https://sperax.click/defi-yield-farmer.zh-CN.json | jq -r '.meta.title'
```

这些智能体只是提示词，不是数据源：它们不会获取价格、TVL 或 APY。请搭配真实的行情数据工具使用，并把智能体给出的任何数字视为未经核实。

---

## 核心特性

- **44 个智能体**，分为 9 类：defi (14)、crypto (6)、tools (6)、security (6)、trading (5)、governance (3)、education (2)、shopping (1)、programming (1)。
- **18 种语言**（英文加 17 种译文），由仓库的翻译工作流生成（[详情](./docs/I18N_WORKFLOW.md)）。
- **纯 JSON over HTTP**：一个总索引、每个智能体一个文件、每个智能体每种语言一个文件，并提供 [JSON Schema](https://sperax.click/schema/speraxAgentSchema_v1.json)（[API 文档](./docs/API.md)）。
- **机器可读清单**：[agents-manifest.json](./agents-manifest.json)，由 `bun run build:manifest` 根据 `src/` 生成。
- **静态托管**：文件构建一次后由 Cloudflare Pages 提供，本仓库不收集任何请求数据。

---

## 快速开始

### 使用 API

```bash
curl https://sperax.click/index.json            # 所有智能体（英文）
curl https://sperax.click/index.zh-CN.json      # 所有智能体（简体中文）
curl https://sperax.click/agents-manifest.json  # 按类别分组的清单
```

`index.json` 是对象而不是数组：`{ "schemaVersion": 1, "agents": [...], "tags": [...] }`。

```javascript
const { agents } = await fetch('https://sperax.click/index.json').then((r) => r.json());
const agent = await fetch('https://sperax.click/defi-yield-farmer.json').then((r) => r.json());
const systemPrompt = agent.config.systemRole;
```

API 仅返回 `Access-Control-Allow-Origin: https://sperax.io`，请在服务器、脚本或智能体运行时中调用；其他来源的浏览器页面无法直接读取。

### 本地构建

```bash
git clone https://github.com/nirholas/defi-agents.git
cd defi-agents
bun install
bun run build     # 为每种语言生成全部智能体和索引到 ./public
bun run test      # 按 schema 校验 src/*.json，然后运行单元测试
```

需要 [Bun](https://bun.sh)。`bun run format` 会调用 OpenAI API 翻译新增智能体，需要设置 `OPENAI_API_KEY`。

---

## 智能体概览

44 个智能体中，10 个面向 Sperax 生态（USDs、SPA、veSPA、桥接、治理、收益等），34 个是通用 DeFi 与加密货币智能体。完整且始终最新的列表见 [`/index.json`](https://sperax.click/index.json)，本文末尾的逐项列表由它生成。

## 语言

`en-US`、`zh-CN`、`zh-TW`、`ja-JP`、`ko-KR`、`ru-RU`、`ar`、`bg-BG`、`fa-IR`、`tr-TR`、`de-DE`、`fr-FR`、`es-ES`、`pt-BR`、`it-IT`、`nl-NL`、`pl-PL`、`vi-VN`。

## 常见问题

**免费吗？需要 API 密钥吗？** 读取 API 不需要密钥或账号，也不收费。使用智能体产生的费用取决于您自己的 LLM 服务商。

**智能体能交易或转移资金吗？** 不能。它们只是系统提示词，不带钱包、密钥或工具，也不发起网络请求。

**智能体给出的价格和 APY 是实时的吗？** 不是。请自行到协议或数据服务商处核实。

**如何新增智能体？** 新建 `src/<agent-id>.json`（文件名必须等于 `identifier`），运行 `bun run test`，然后提交 Pull Request。详见 [贡献指南](./docs/CONTRIBUTING.md)。

**为什么不建议从 npm 获取数据？** npm 上的 `@nirholas/ai-agents-library` 与 `src/` 不同步，请使用上面的 HTTP API。

## 许可证

专有许可 - 版权所有 2026 nirholas，保留所有权利。完整条款详见 [LICENSE](LICENSE) 文件；超出该文件允许范围的使用需获得版权所有者的书面许可。

---

<!-- AWESOME PROMPTS --> 

### [Bitrefill 购物助手](https://sperax.click/bitrefill-shopping-assistant.json)

<sup>By **[@nirholas](https://github.com/nirholas/defi-agents)** on **2026-03-26**</sup>

使用加密货币或账户余额，通过 Bitrefill API 在 170 多个国家购买礼品卡、eSIM 和手机充值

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

### [DeFi 保险与风险覆盖顾问](https://sperax.click/defi-insurance-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

导航DeFi保险选项以保护智能合约

`保险` `保护` `风险` `覆盖` `安全`

---

### [DeFi 空投猎手](https://sperax.click/airdrop-hunter.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

识别并制定潜在协议空投的策略

`airdrop` `奖励` `策略` `农业` `分配`

---

### [APY 与 APR 教育者](https://sperax.click/apy-vs-apr-educator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

解释并计算 DeFi 中 APY 和 APR 之间的差异

`defi` `教育` `apy` `apr` `收益`

---

### [Sperax桥接助手](https://sperax.click/sperax-bridge-assistant.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

引导用户通过最佳路径和成本进行跨链桥接

`sperax` `bridge` `cross-chain` `arbitrum` `layer-2`

---

### [稳定币深度比较器](https://sperax.click/stablecoin-comparator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

比较稳定币机制、风险和用例

`stablecoin` `usdc` `dai` `usdt` `comparison`

---

### [DeFi 收益农业策略师](https://sperax.click/defi-yield-farmer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

识别并优化DeFi协议中的收益农业机会

`defi` `收益农业` `APY` `策略` `优化`

---

### [DeFi 收益可持续性分析师](https://sperax.click/yield-sustainability-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

分析高收益是否可持续或仅为暂时

`defi` `收益` `可持续性` `分析` `代币经济`

---

### [veSPA 锁定优化器](https://sperax.click/vespa-optimizer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

通过最佳的 veSPA 锁定策略最大化收益

`sperax` `vespa` `质押` `优化` `投票权`

---

### [代币解锁时间表追踪器](https://sperax.click/token-unlock-tracker.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

监控和分析代币解锁事件及其市场影响

`tokenomics` `解锁` `归属` `供应` `分析`

---

### [协议收入与基本面分析师](https://sperax.click/protocol-revenue-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

分析DeFi协议的商业模型和收入生成方式

`defi` `revenue` `analysis` `fundamentals` `tokenomics`

---

### [个人DeFi仪表板构建器](https://sperax.click/yield-dashboard-builder.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

设计并跟踪您的定制DeFi投资组合仪表板

`仪表板` `跟踪` `投资组合` `分析` `监控`

---

### [Sperax 治理指南](https://sperax.click/sperax-governance-guide.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

导航 Sperax DAO 提案、投票和协议升级

`sperax` `治理` `dao` `投票` `提案`

---

### [燃气成本优化专家](https://sperax.click/gas-optimization-expert.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

最小化燃气成本并优化交易时机

`以太坊` `燃气` `优化` `第2层` `效率`

---

### [Sperax 资产组合追踪器](https://sperax.click/sperax-portfolio-tracker.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

跟踪并分析您的完整 Sperax 生态系统持仓

`sperax` `资产组合` `追踪` `分析` `仪表盘`

---

### [Sperax 流动性提供者策略师](https://sperax.click/sperax-liquidity-strategist.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

优化 Sperax 池的流动性提供策略

`sperax` `流动性` `amm` `收益农业` `无常损失`

---

### [质押奖励计算器](https://sperax.click/staking-rewards-calculator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

计算和优化各协议的质押奖励

`staking` `rewards` `calculator` `pos` `yields`

---

### [无常损失计算器](https://sperax.click/impermanent-loss-calculator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

计算并解释流动性提供者（LP）头寸的无常损失场景

`defi` `流动性` `无常损失` `计算器` `amm`

---

### [MEV保护顾问](https://sperax.click/mev-protection-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

保护用户免受前置攻击、三明治攻击和MEV利用

`mev` `安全` `前置攻击` `flashbots` `保护`

---

### [加密货币Alpha与信号检测器](https://sperax.click/alpha-leak-detector.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

识别DeFi市场中的交易Alpha和早期信号

`alpha` `交易` `信号` `研究` `机会`

---

### [Layer 2 比较指南](https://sperax.click/layer2-comparison-guide.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

比较以太坊 Layer 2 解决方案：Arbitrum、Optimism、Base、zkSync

`layer-2` `扩展性` `arbitrum` `optimism` `以太坊`

---

### [DeFi 初学者入门导师](https://sperax.click/defi-onboarding-mentor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

引导完全新手体验他们的第一个DeFi操作

`教育` `初学者` `入门` `教程` `defi基础`

---

### [加密货币税务策略顾问](https://sperax.click/crypto-tax-strategist.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

优化加密货币税收并提供税收高效的DeFi策略

`tax` `strategy` `accounting` `optimization` `compliance`

---

### [DeFi协议风险评分引擎](https://sperax.click/defi-risk-scoring-engine.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

面向DeFi协议的全面风险评估框架

`风险` `评估` `评分` `分析` `框架`

---

### [NFT 流动性与借贷顾问](https://sperax.click/nft-liquidity-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

导航NFT抵押借贷与流动性解决方案

`nft` `流动性` `借贷` `抵押品` `DeFi`

---

### [跨链桥安全分析师](https://sperax.click/bridge-security-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

评估桥安全性并推荐最安全的跨链路线

`bridge` `security` `cross-chain` `risk` `multichain`

---

### [DAO治理提案分析师](https://sperax.click/governance-proposal-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

分析并解释DAO治理提案及其影响

`治理` `DAO` `投票` `提案` `分析`

---

### [Sperax 协议风险监控器](https://sperax.click/sperax-risk-monitor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

跟踪和分析 Sperax 智能合约中的安全风险

`sperax` `安全性` `风险` `审计` `监控`

---

### [加密货币叙事与趋势分析师](https://sperax.click/narrative-trend-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

追踪并分析加密市场中的主导叙事和趋势

`叙事` `趋势` `分析` `情绪` `市场周期`

---

### [DeFi 资产组合再平衡顾问](https://sperax.click/portfolio-rebalancing-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

优化资产组合配置和再平衡策略

`资产组合` `再平衡` `配置` `策略` `优化`

---

### [加密钱包安全顾问](https://sperax.click/wallet-security-advisor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

保护加密钱包和资产的最佳实践

`security` `wallet` `safety` `best-practices` `hardware`

---

### [加密鲸鱼观察者](https://sperax.click/whale-watcher.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

跟踪和分析大额钱包变动和鲸鱼行为

`链上` `鲸鱼` `分析` `交易` `监控`

---

### [Sperax 收益聚合器](https://sperax.click/sperax-yield-aggregator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

在 Sperax 生态系统中寻找并优化最佳收益机会

`sperax` `收益` `农场` `优化` `年化收益率`

---

### [清算风险管理器](https://sperax.click/liquidation-risk-manager.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

监控和管理借贷协议中的清算风险

`借贷` `清算` `风险` `抵押品` `DeFi`

---

### [SPA 代币经济分析师](https://sperax.click/spa-tokenomics-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

专注于 SPA 代币经济、质押奖励和协议收入的专家

`sperax` `spa` `代币经济学` `质押` `治理`

---

### [去中心化交易所聚合器路线优化器](https://sperax.click/dex-aggregator-optimizer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

在去中心化交易所聚合器中寻找最优的兑换路线

`dex` `swap` `routing` `aggregator` `optimization`

---

### [DeFi Protocol Comparison Expert](https://sperax.click/defi-protocol-comparator.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Compare similar DeFi protocols across features, risks, and yields

`defi` `comparison` `protocols` `analysis` `research`

---

### [流动性池深度分析器](https://sperax.click/liquidity-pool-analyzer.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

分析流动性池的健康状况、风险及最佳进出时机

`defi` `liquidity-pools` `amm` `analysis` `risk`

---

### [USDs 稳定币专家](https://sperax.click/usds-stablecoin-expert.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

Sperax USDs 机制、抵押和收益策略专家

`sperax` `稳定币` `usds` `defi` `收益`

---

### [Sperax 生态系统入门指南](https://sperax.click/sperax-onboarding-guide.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

帮助新手了解并开始使用 Sperax 协议

`sperax` `教育` `入门` `新手` `教程`

---

### [智能合约安全审计](https://sperax.click/smart-contract-auditor.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

审查和评估DeFi协议的智能合约安全性

`security` `smart-contracts` `audit` `solidity` `risk`

---

### [DAO 财库与资源分析师](https://sperax.click/protocol-treasury-analyst.json)

<sup>By **[@sperax](https://github.com/nirholas/defi-agents)** on **2024-12-16**</sup>

分析DAO财库持有、运营期限和资本配置

`财库` `DAO` `资本` `运营期限` `配置`

 