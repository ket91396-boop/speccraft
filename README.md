<div align="center">

# SpecCraft v2.0

**面向 AI Agent 的 B 端界面质量编译器与真机自愈门禁**

3 套像素级王牌视觉体系 · 防翻车零依赖运行时底座 · 35+ 规则静态 + 无头 Chrome 真机自愈审计门禁

[在线官网大厅](https://ket91396-boop.github.io/speccraft/) · [在线 Registry (`manifest.json`)](https://ket91396-boop.github.io/speccraft/registry/manifest.json) · [GitHub Packages](https://github.com/ket91396-boop?tab=packages) · [快速上手](#-30-秒快速上手) · [发给 AI 的一句话](#-发给-local-agent-的一句话冷启动)

</div>

---

## 为什么做 SpecCraft？

直接让 AI 生成 B 端后台、工作台或配置页，经常出现 **写死 `#FFFFFF` 导致暗黑主题破图**、**复选框误触发整行抽屉**、**原生 `<select>` 与弹出层 Esc 连环关闭**、**操作列平铺 5 个按钮带“查看详情”** 以及 **“演示数据 / 张三 / 敬请期待”** 等翻车问题。

SpecCraft 不让 Agent 从空白画布猜界面，而是把视觉体系、交互底座和交付验收编译成一条可执行闭环：

`init → 读取 15 条首轮铁律 → 增量开发 → audit --runtime → 按 fixPrompt 修复并复检至 0 → build`

### 三大核心壁垒

1. **3 套像素级王牌视觉体系：形神同步真换肤。** 精雕素白 · Beautiful UI（`crafted-studio-blue`）、极简黑白 · Vercel Geist（`minimal-bw`）、低保真线框 · 需求评审（`wireframe-gray`）。DevBar 同时切换语义 Token 与组件 CSS：圆角、阴影、底纹、字体和边框随体系同步变化，不是只替换品牌色；同一业务 DOM 可现场往返切换。
2. **防翻车零依赖运行时底座。** `speccraft init` 直接交付原生 `sc-runtime.js`、样式与整页骨架：EscStack 一次只关最上层浮层、Portal 自绘下拉不被裁切、RowActions 防整行误触、Tooltip 边界钳制、存储异常安全兜底。Agent 复用底座增量开发，不重写一套高风险交互。
3. **35+ 规则静态 + 无头 Chrome 真机自愈审计门禁。** `speccraft audit --runtime --json` 联合源代码扫描与真实 DOM / 计算样式检查，当前去重覆盖 35 项规则及底座契约。报告返回 `issues[]`、实测位置与 `fixPrompt`，由 Agent 修复后重复审计；**退出码 `0` 才准交付**，`1` 表示阻塞违规，`2` 表示执行异常，不允许跳过或谎报通过。

### 两条交付路径

- **单文件 HTML 原型**：`speccraft build` 生成内嵌 DevBar 的可现场换肤评审版；`speccraft build --clean` 剥离评审条，生成双击即可运行的干净单文件。
- **React / Tailwind v4 工程化衔接**：`speccraft export tokens --format all` 导出 `tailwind.theme.css`（`@theme`）、`tokens.css` 与 W3C `tokens.json`；`speccraft add ... --target react-tailwind` 提取 React 片段和 `useEscStack.ts`、`CustomSelect.tsx`、`RowActions.tsx` 交互契约。
- **Registry 与 MCP**：支持 `--registry-url`（或 `SPECCRAFT_REGISTRY_URL`）更新远程规范资产，并提供零依赖 stdio MCP Server（`speccraft-mcp`）。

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

# 先读初始化生成的 AI_RULES.md，获取同源的 15 条首轮铁律
speccraft prompt

# 按需查看或切换 3 套王牌体系（也可在构建后的 DevBar 中现场切换）
speccraft list styles --json
speccraft theme minimal-bw

# 静态 + 无头 Chrome 真机规范体检；按 fixPrompt 修复并复检至退出码 0
speccraft audit --runtime --json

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

> 请基于当前仓库配置 SpecCraft v2.0：确认 Node.js `>=22` 和 CLI（未全局安装时使用 `node <仓库绝对路径>/packages/cli/bin/speccraft.js`），按 `skills/INSTALL.md` 安装并验证 Agent 集成；在新目录执行 `speccraft init . --style crafted-studio-blue --template list-detail-workbench`，先读生成的 `AI_RULES.md` 并运行 `speccraft prompt`，严格遵守与 `packages/cli/src/core-rules.mjs` 同源的 **15 条首轮铁律**，只复用现成底座增量开发，其他规则按需检索、不在首轮堆砌；完成业务后强制运行 `speccraft audit --runtime --json`，按 `issues[]` / `fixPrompt` 修复并重复审计至退出码 `0`（`1` 修违规，`2` 修执行异常，禁止跳过），通过后再执行 `speccraft build` 和 `speccraft build --clean --out dist/clean.html`，交付评审版与干净版。

15 条首轮铁律唯一来源：[core-rules.mjs](packages/cli/src/core-rules.mjs)；初始化生成的 `AI_RULES.md` 与 `speccraft prompt` 自动复用，不另抄一份易过期清单。真机审计需可用的 Chrome / Chromium，可通过 `CHROME` 或 `CHROME_PATH` 指定浏览器路径。

---

## 🎨 真机端到端闭环实景对比

下方三张图来自当前仓库 CLI 的同一个 `crafted-studio-blue + list-detail-workbench` 原型：`speccraft init → audit --runtime --json（exit 0）→ build → DevBar 实时换肤`。未替换业务 DOM、未为截图注入修饰样式；无头 Chrome 视口 **1440×900 @2x**，PNG 原图 **2880×1800**，换肤面板保持展开。

| 精雕素白 · Beautiful UI | 极简黑白 · Vercel Geist | 低保真线框 · 需求评审 |
| :---: | :---: | :---: |
| ![SpecCraft 精雕素白真换肤实景](web/public/showcase/release-console-crafted.png) | ![SpecCraft 极简黑白真换肤实景](web/public/showcase/release-console-minimal.png) | ![SpecCraft 低保真线框真换肤实景](web/public/showcase/release-console-wireframe.png) |
| `crafted-studio-blue` · 精致层次与轻阴影 | `minimal-bw` · 无斜线底纹、非胶囊业务按钮 | `wireframe-gray` · 去装饰、虚线边界 |

同一页面连续往返换肤验证 Token 与组件形态同步恢复；极简黑白额外核验业务主按钮圆角非 `999px`、无渐变或阴影残留。DevBar 的 Shadow DOM 工具条独立于业务视觉体系。

---

## 🛡️ 团队治理与定制

每个原型或工程项目根目录下维护一份 [speccraft.config.json](contracts/speccraft.config.schema.json)：

- **`tokensOverride`**：配置团队品牌色 CSS 变量覆写（`--brand` 等），执行 `speccraft theme` 与 `speccraft upgrade` 时自动重新追加保留，不被上游升级覆盖。
- **`.speccraft/team-rules.md` 与 `rules` 字段**：支持 `disabled[]`、`severityOverrides{}` 与 `customDisallowedTerms[]` 团队禁用词，全自动纳入 `speccraft audit` 与 Claude Code `PostToolUse` / `Stop` Hook（见 [settings.hooks.sample.json](skills/integrations/claude-code/settings.hooks.sample.json)）。

---

## 🧩 架构与仓库布局

```text
.
├─ UI设计规范/                 # 只读上游设计资产（00-全局规则.md 与 3 套王牌风格）
├─ contracts/                  # W0 锁定契约（catalog-alignment.json / JSON Schemas / dom-contract.md）
├─ packages/
│  ├─ registry/                # W1 · @speccraft/registry（3 套王牌体系 / 规范与样板 / Token 导出）
│  ├─ runtime/                 # W2 · @speccraft/runtime （零依赖 sc-runtime.js + 6 样板 + React 契约）
│  ├─ auditor/                 # W3 · @speccraft/auditor （静态规则扫描 + CDP 真机体检 + fixPrompt）
│  ├─ cli/                     # W4 · @speccraft/cli     （初始化 / prompt / 换肤 / 审计 / 单文件构建）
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
(cd web && npm ci && npm run build) # 独立官网构建与在线 Registry 同步
node scripts/release.mjs --dry-run --scope @ket91396-boop --skip-tests # 与 CI 一致的发包预演
```

## License

[MIT](LICENSE)
