# SpecCraft Agent Skills (W6)

> 本目录提供面向主流本地编程 Agent（**Claude Code** / **WorkBuddy** / **Codex** / **Cursor**）的标准化渐进披露 Skill 包、自动化审计门禁模板与冷启动安装指引。

## 目录结构

```text
skills/
├─ README.md                                  ← 本总览文档
├─ INSTALL.md                                 ← 终端用户一句话冷启动安装提示词与配置速查
├─ validate-skills.mjs                        ← 纯 Node.js 零依赖 Skill 与契约一致性校验脚本
├─ speccraft-prototype/                       ← Skill 1：主线 A 零配置 HTML 原型构建与换肤工作流
│  ├─ SKILL.md
│  └─ references/dom-checklist.md
├─ speccraft-engineering/                     ← Skill 2：主线 B React / Tailwind v4 / Design Tokens 衔接工作流
│  ├─ SKILL.md
│  └─ references/token-formats.md
├─ speccraft-audit-gate/                      ← Skill 3：静态 + 真机审计门禁与 fixPrompt 自愈闭环
│  ├─ SKILL.md
│  └─ references/exit-codes-and-rules.md
└─ integrations/                              ← 主流 Agent 开箱即用模板
   ├─ claude-code/
   │  ├─ CLAUDE.md.template
   │  └─ settings.hooks.sample.json
   ├─ codex-cursor/
   │  ├─ AGENTS.md.template
   │  └─ speccraft.mdc.template
   └─ workbuddy/
      └─ README.md
```

## 3 个 Skill 职责定位（渐进披露设计）

1. **`speccraft-prototype`**：服务主线 A 单文件 HTML 原型构建。引导 Agent 先用 `speccraft list styles/templates/components --json` 按需选型，调用 `speccraft init` 生成 `tokens.css` + `components.css` + `sc-runtime.js` 基座，交付前通过 `speccraft audit --runtime --json` 自愈至退出码 `0`，再打包 `speccraft build` / `speccraft build --clean`。
2. **`speccraft-engineering`**：服务主线 B React + Tailwind CSS v4 工程落地。通过 `speccraft export tokens --format all` 与 `speccraft add ... --target react-tailwind` 提取 Token 资产和 `useEscStack` / `CustomSelect` / `RowActions` 契约，并在提交前以 `speccraft audit --static-only --json` 拦截硬编码色值与交互违规。
3. **`speccraft-audit-gate`**：服务存量界面体检与自修复闭环。统一执行 `speccraft audit`、按 `0 / 1 / 2` 退出码分流、优先清零 `error` 再处理 `warning`，并强制复检归零。

## 冷热分层与唯一入口

- 新项目先 `speccraft init`，现有项目先读根目录 `AI_RULES.md`；禁止跳过骨架手写或覆盖重做底座。
- `speccraft prompt` 一键打印不超过 40 行的开工提示词，支持 `--json`；有配置自动读取且参数可覆盖，无配置附带 init 起手命令。
- 15 条首轮核心规范唯一来源为 `packages/cli/src/core-rules.mjs`，供 `AI_RULES.md`（不超过 80 行）与 prompt 共用，不在集成模板中复制维护。
- 其余规则作为二线自动兜底库：通过 `speccraft audit src/index.html --runtime --fix-prompt` 自动检查，按需 `speccraft list rules --query <关键词>` 检索人工或场景规则，不在首轮堆砌 106 条。
- 审计退出码 `0` 才允许交付；`1` 修复违规，`2` 修复运行错误，均须复检。React 源码静态检查后，还需运行页面的 runtime 检查。

## 依赖契约与自动化校验

- 契约基准：`../contracts/catalog-alignment.json`、`../contracts/registry.schema.json`、`../contracts/dom-contract.md`、`../contracts/audit-report.schema.json`、`../contracts/speccraft.config.schema.json`
- CLI 校验对齐：`../packages/cli/src/commands/*.mjs`
- 执行校验：

```bash
node skills/validate-skills.mjs
npm run verify:contracts
```
