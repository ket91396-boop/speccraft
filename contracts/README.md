# SpecCraft 多模块协同总控契约说明（Contracts Overview）

> 本目录 `contracts/` 由 **W0** 锁定，是 **W1–W7** 并行开发与联调的唯一前置接口契约（Single Source of Truth）。
> 所有 JSON Schema 统一采用 **JSON Schema Draft 2020-12**，字段名统一 `camelCase`，顶层固定包含 `"schemaVersion": "1.0.0"`。

---

## 1. 6 份契约文件与校验脚本清单

| 文件 | 作用 | 生产方 | 消费方 |
|---|---|---|---|
| `contracts/catalog-alignment.json` | 从 `web/src/data/*` 与 `UI设计规范/` 提取的全量权威 ID 字典（15 套风格、106 条规则、95 项组件、6 套样板，消除 12 目录 vs 15 风格口径差异） | W0（只读提取） | W1, W2, W3, W4, W5, W6, W7 |
| `contracts/registry.schema.json` | 定义 SSOT 注册表 `manifest.json`、风格/规则/组件/样板分片及 HTML/React/Tailwind/W3C Token 导出路径结构 | W1 | W4, W5, W6, W7 |
| `contracts/dom-contract.md` | 定义页面壳层、浮层与 Esc 优先级栈、`is-top` 命名、表格/下拉/筛选/图表/圆点/复制属性、z-index 区间、外部批注共存与 DevBar 剔除协议 | W0（锁定） | W2, W3, W5, W6, W7 |
| `contracts/audit-report.schema.json` | 定义静态 + 无头真机统一审计报告 JSON 结构、`fixPrompt` 及退出码契约（`0` 通过 / `1` error 门禁阻断 / `2` 执行异常） | W3 | W4, W5, W6, W7 |
| `contracts/speccraft.config.schema.json` | 定义原型/项目根目录 `speccraft.config.json` 格式（风格、主题色、模板、交付目标、Token 覆写、规则开关与自定义词、构建与审计配置） | 项目配置 | W3, W4, W5, W6, W7 |
| `contracts/README.md` | 概述 6 份契约职责、W0–W7 输入输出与目录分工，以及契约扩展升级流程 | W0（锁定） | W1–W7 |

> 自动化校验脚本：`contracts/validate-contracts.mjs`（零第三方依赖，通过根目录 `npm run verify:contracts` 执行，覆盖全部 JSON 语法、Schema 元数据、上游源文件口径比对、Workspace 包结构与示例校验）。

---

## 2. 多模块目录所有权与输入输出矩阵（W0–W7）

| 线程 | 包 / 目录 | 所有权（只改自己目录） | 读取契约 / 上游输入 | 核心产出 |
|---|---|---|---|---|
| **W0** | `contracts/`、根 `package.json`、`packages/*/package.json`、`skills/README.md` | 本次已锁定 | `UI设计规范/`（只读）、`web/src/data/*`（只读） | 6 份契约 + 校验脚本 + 最小 monorepo 脚手架 |
| **W1** | `packages/registry/`（`@speccraft/registry`） | `packages/registry/**` | `catalog-alignment.json`、`registry.schema.json`、`UI设计规范/`、`web/src/data/*` | `manifest.json`、分片 JSON、HTML 同构 CSS 及 `tailwind-v4.css` / `tokens.json` / `css-vars.css` |
| **W2** | `packages/runtime/`（`@speccraft/runtime`） | `packages/runtime/**` | `dom-contract.md`、`catalog-alignment.json`、`@speccraft/registry` | 主线 A 原生零依赖 Runtime（Esc 栈、Portal CustomSelect、RowActions、Clamped Tooltip、Toast/Modal/Drawer）与 6 套样板骨架 |
| **W3** | `packages/auditor/`（`@speccraft/auditor`） | `packages/auditor/**` | `audit-report.schema.json`、`dom-contract.md`、`speccraft.config.schema.json`、`catalog-alignment.json` | 静态扫描器 + 无头浏览器真机审计引擎 + `fixPrompt` 生成器 |
| **W4** | `packages/cli/`（`@speccraft/cli`） | `packages/cli/**` | 全部契约 + `@speccraft/registry` + `@speccraft/runtime` + `@speccraft/auditor` + `@speccraft/devbar` | `speccraft` CLI（`init` / `build` / `build --clean` / `audit` / `export` / `theme`） |
| **W5** | `packages/devbar/`（`@speccraft/devbar`） | `packages/devbar/**` | `dom-contract.md`、`audit-report.schema.json`、`speccraft.config.schema.json`、`catalog-alignment.json` | 可开关内嵌评审条（15 套风格/Accent 实时换肤、审计结果面板、与外部批注共存、`--clean` 可剥离） |
| **W6** | `skills/` | `skills/**` | 全部契约 + `speccraft` CLI | 面向 Coding Agent 的 3 个标准化 Skill 及审计门禁 Hook |
| **W7** | 端到端联调与集成验收（不独占业务包） | 测试夹具 / 集成验证用例 | `@speccraft/registry`、`@speccraft/runtime`、`@speccraft/auditor`、`@speccraft/cli`、`@speccraft/devbar`、`skills/` | 全链路原型构建、15 套换肤、React/Tailwind 导出及审计门禁端到端回归验收 |

---

## 3. 领地红线与契约变更规则

1. **只读资产红线**：任何 W1–W7 线程**严禁修改** `UI设计规范/`、`web/`、`.workbuddy/`、`.knodo/`、`.screenshot-images/`，也**严禁将 `web` 加入根目录 `workspaces`**（确保 `cd web && npm ci && npm run build` 部署链路零影响）。
2. **契约冻结与变更流程**：
   - W1–W7 **不得私自修改** `contracts/` 下的任何 Schema、ID 字典或 DOM 契约。
   - 若后续线程在实现过程中确实发现契约缺口（例如新增必填 `data-sc-*` 属性、新增导出字段），必须先向主控者汇报具体缺口与兼容影响，由主控者评审升级 `contracts/`（并同步更新 `contracts/examples/*` 与 `validate-contracts.mjs`）后，再通知相关线程适配。
3. **合并前门禁**：任何对仓内结构的改动都必须保证根目录 `npm run verify:contracts` 退出码为 `0`。
