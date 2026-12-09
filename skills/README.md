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

## 依赖契约与自动化校验

- 契约基准：`../contracts/catalog-alignment.json`、`../contracts/registry.schema.json`、`../contracts/dom-contract.md`、`../contracts/audit-report.schema.json`、`../contracts/speccraft.config.schema.json`
- CLI 校验对齐：`../packages/cli/src/commands/*.mjs`
- 执行校验：

```bash
node skills/validate-skills.mjs
npm run verify:contracts
```
