<div align="center">

# SpecCraft

**30 秒看懂：一套让本地 AI Agent 一次画对 B 端界面与工程代码的双线规范引擎**

15 套同构皮肤 · 106 条 UI 铁律 · 95 项组件 · 6 套整页样板 · 无头浏览器真机审计门禁

[在线官网大厅](https://ket91396-boop.github.io/speccraft/) · [在线 Registry (`manifest.json`)](https://ket91396-boop.github.io/speccraft/registry/manifest.json) · [GitHub Packages](https://github.com/ket91396-boop?tab=packages) · [快速上手](#-30-秒快速上手) · [发给 AI 的一句话](#-发给-local-agent-的一句话冷启动)

</div>

---

## 为什么做 SpecCraft？

直接让 AI 生成 B 端后台、工作台或配置页，经常出现 **写死 `#FFFFFF` 导致暗黑主题破图**、**复选框误触发整行抽屉**、**原生 `<select>` 与弹出层 Esc 连环关闭**、**操作列平铺 5 个按钮带“查看详情”** 以及 **“演示数据 / 张三 / 敬请期待”** 等翻车问题。

SpecCraft 提供两条互补交付主线 + 自动化审计门禁：

- **主线 A（零配置单文件 HTML 原型）**：通过 `speccraft init` 拉取零依赖原生运行时 `sc-runtime.js`（Esc 优先级栈、Portal 自绘下拉、RowActions 防误触、Tooltip 边界钳制）与 6 套整页样板；内嵌 Shadow DOM 评审条（DevBar）支持 **15 套皮肤实时切换与规则高亮**；`speccraft build --clean` 产出双击即可运行的干净单文件 HTML。
- **主线 B（React / Tailwind v4 工程化衔接）**：通过 `speccraft export tokens --format all` 一键导出 `tailwind.theme.css`（`@theme`）、`tokens.css`（CSS Variables）与 W3C `tokens.json`，并用 `speccraft add ... --target react-tailwind` 提取 **24 项核心交互组件 React 片段** 与 `useEscStack.ts`、`CustomSelect.tsx`、`RowActions.tsx` 强契约。
- **远程热更新与 MCP 接入**：支持 `--registry-url`（或 `SPECCRAFT_REGISTRY_URL`）直接从已上线官网 `/registry` 热更新皮肤与规范，并提供零依赖 stdio MCP Server（`speccraft-mcp`）。
- **审计自愈门禁**：`speccraft audit --runtime --json` 同时运行静态规则扫描与无头 Chrome 真机检查，返回结构化 `issues[]` 与 AI 可直接消费的 `fixPrompt`（退出码 `0` 通过 / `1` 存在阻塞 error / `2` 运行异常）。

---

## 🚀 30 秒快速上手

> 仓库地址：[https://github.com/ket91396-boop/speccraft](https://github.com/ket91396-boop/speccraft) · 在线官网：[https://ket91396-boop.github.io/speccraft/](https://ket91396-boop.github.io/speccraft/) · 环境要求：Node.js `>= 22.0.0`、npm `>= 10.0.0`

**方式 1：零账号本地直装（推荐）**

```bash
git clone https://github.com/ket91396-boop/speccraft.git
cd speccraft && npm link --workspace=@speccraft/cli

# 在任意空目录初始化原型（默认 crafted-studio-blue + list-detail-workbench）
speccraft init ../release-console --style crafted-studio-blue --template list-detail-workbench
cd ../release-console

# 按需查看风格、切换 15 套皮肤，或从已发布官网热更新皮肤资产
speccraft list styles --json
speccraft theme minimal-bw
speccraft upgrade --registry-url https://ket91396-boop.github.io/speccraft/registry

# 静态 + 无头 Chrome 真机规范体检（退出码 0 才算过关）
speccraft audit src/index.html --runtime --json

# 构建可现场换肤的评审版，或彻底剥离 DevBar 的纯净客户交付版
speccraft build
speccraft build --clean --out dist/clean.html

# 导出工程侧 React / Tailwind v4 / W3C Design Tokens
speccraft export tokens --style crafted-studio-blue --format all --out src/styles
```

**方式 2：从 npm / GitHub Packages 安装**

```bash
# 1) 公网 npmjs.org（在仓库配置 NPM_TOKEN 并运行 release workflow 发包后可零配置直跑）：
npx @ket91396/cli init release-console --style crafted-studio-blue --template list-detail-workbench

# 2) GitHub Packages（已随 v0.1.0 发布）：
npm config set @ket91396-boop:registry https://npm.pkg.github.com
npx @ket91396-boop/cli init release-console --style crafted-studio-blue --template list-detail-workbench
```

> 若后续需要同步发布到公网 `npmjs.org`，在 GitHub 仓库 `Settings → Secrets and variables → Actions` 添加 `NPM_TOKEN` Secret（以及可选的 `NPM_SCOPE` 变量）后，触发 [release.yml](.github/workflows/release.yml) 即可自动发包。
如使用支持 MCP 的 AI 客户端（Claude Code / Cursor / Codex / WorkBuddy），可挂载零依赖 stdio 服务：

```json
{
  "mcpServers": {
    "speccraft": {
      "command": "node",
      "args": ["packages/cli/bin/speccraft-mcp.js"]
    }
  }
}
```

---

## 🤖 发给 Local Agent 的一句话冷启动

把下面这段话直接发给 **Claude Code**、**WorkBuddy**、**OpenAI Codex** 或 **Cursor**：

> 请帮我完成 SpecCraft Skill 与 CLI 的本地配置：检查 Node.js `>=22` 与 `speccraft` CLI（未全局安装时使用 `packages/cli/bin/speccraft.js`），将本仓库 `skills/speccraft-prototype`、`skills/speccraft-engineering`、`skills/speccraft-audit-gate` 安装到当前 Agent 的技能目录，按 `skills/integrations/` 配置规则与审计钩子，运行 `node skills/validate-skills.mjs` 验证通过；随后在一个新目录用 `speccraft init` 初始化一套 `crafted-studio-blue` 风格 + `list-detail-workbench` 样板的「研发变更审批与发布台」原型，用 `speccraft audit --runtime --json` 自检并修复至退出码 `0`，再打包 `speccraft build --clean`。

---

## 🎨 真机端到端闭环实景对比

下方两张截图均由本仓 `speccraft init → audit → build → DevBar 实时换肤` 在真实无头 Chrome 中全链路自动采集：

| 精雕素白 · Beautiful UI（`crafted-studio-blue` + DevBar 评审面板） | 现场一键切换极简黑白 · Vercel Geist（`minimal-bw` · 同构零破绽） |
| :---: | :---: |
| ![SpecCraft 精雕素白工作台实机截图](web/public/showcase/release-console-light.png) | ![SpecCraft 极简黑白工作台实机截图](web/public/showcase/release-console-minimal-bw.png) |

---

## 🛡️ 团队治理与定制

每个原型或工程项目根目录下维护一份 [speccraft.config.json](contracts/speccraft.config.schema.json)：

- **`tokensOverride`**：配置团队品牌色 CSS 变量覆写（`--brand` 等），执行 `speccraft theme` 与 `speccraft upgrade` 时自动重新追加保留，不被上游升级覆盖。
- **`.speccraft/team-rules.md` 与 `rules` 字段**：支持 `disabled[]`、`severityOverrides{}` 与 `customDisallowedTerms[]` 团队禁用词，全自动纳入 `speccraft audit` 与 Claude Code `PostToolUse` / `Stop` Hook（见 [settings.hooks.sample.json](skills/integrations/claude-code/settings.hooks.sample.json)）。

---

## 🧩 架构与仓库布局

```text
.
├─ UI设计规范/                 # 只读上游设计资产（00-全局规则.md 与 12 个基础风格目录）
├─ contracts/                  # W0 锁定契约（catalog-alignment.json / JSON Schemas / dom-contract.md）
├─ packages/
│  ├─ registry/                # W1 · @speccraft/registry（15 风格 / 106 规则 / 95 组件 / 6 样板 / Token 导出）
│  ├─ runtime/                 # W2 · @speccraft/runtime （零依赖 sc-runtime.js + 6 样板 + React 契约）
│  ├─ auditor/                 # W3 · @speccraft/auditor （静态规则扫描 + CDP 真机体检 + fixPrompt）
│  ├─ cli/                     # W4 · @speccraft/cli     （speccraft 8 合 1 命令行工具链）
│  └─ devbar/                  # W5 · @speccraft/devbar  （Shadow DOM 评审悬浮条，--clean 彻底剥离）
├─ skills/                     # W6 · 渐进披露 Agent Skills 与 Claude Code / Codex / Cursor / WorkBuddy 模板
├─ web/                        # W7 · 独立展示官网（构建时自动同步 /registry/manifest.json 与 /llms.txt）
└─ scripts/release.mjs         # 全链路验证 + npm pack/publish + GitHub Release 自动化脚本
```

- **在线 Registry 入口（静态官网构建同步）**：`/registry/manifest.json`、`/llms.txt`
- **发布自动化（Scoped `@ket91396-boop/*`）**：`node scripts/release.mjs --dry-run --scope @ket91396-boop`；打 `v*` tag 后由 [release.yml](.github/workflows/release.yml) 发布 GitHub Packages 与 GitHub Release，由 [deploy-pages.yml](.github/workflows/deploy-pages.yml) 自动发布官网与在线 Registry。
- **常用仓库级验证命令**：

```bash
npm run verify:contracts       # 校验全部 Schema 与上游目录口径一致性
npm run verify:skills          # 校验 3 个 Skill Frontmatter 与契约引用
npm run build && npm test      # 构建并运行 @speccraft/* 全部 5 个子包单测与真机审计测试
npm run release:dry-run        # 完整发包预演（含 npm pack --dry-run 与 web 构建）
cd web && npm ci && npm run build
```

## License

[MIT](LICENSE)
