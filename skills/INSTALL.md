# SpecCraft AI Agent 安装与冷启动指引

本指南帮助你在 **Claude Code**、**WorkBuddy**、**OpenAI Codex** 或 **Cursor** 中一键启用 SpecCraft Skills、CLI 工具链与自动化审计门禁。

---

## 一、终端用户一句话安装提示词

将下面这段提示词直接发送给你的本地 AI 编程助手（Claude Code / WorkBuddy / Codex / Cursor），Agent 即可自动完成安装、环境自检与首个可运行原型演示：

> 请帮我完成 SpecCraft Skills 与门禁的本地配置：检查 Node.js (>=22) 与 `speccraft` CLI（若尚未全局安装，使用 `packages/cli/bin/speccraft.js` 或执行 `npm link --workspace=@speccraft/cli`），将本仓库 `skills/speccraft-prototype`、`skills/speccraft-engineering`、`skills/speccraft-audit-gate` 安装到我当前使用的 Agent 技能目录（如 `.claude/skills/` 或 `.workbuddy/skills/`），按 `skills/integrations/` 复制对应的工程入口与钩子模板，运行 `node skills/validate-skills.mjs` 确认配置无误；然后在新项目目录用 `speccraft init` 初始化 `crafted-studio-blue` 风格 + `list-detail-workbench` 样板，先读生成的 `AI_RULES.md` 并运行 `speccraft prompt`，仅加载 15 条首轮规范；通过 `speccraft audit src/index.html --runtime --fix-prompt` 修复并复检至退出码 `0`。

---

## 二、各 Agent 手动配置速查

| Agent | Skills 安装路径 | 配套指令 / 门禁模板 |
| --- | --- | --- |
| **Claude Code** | `.claude/skills/speccraft-*` 或 `~/.claude/skills/speccraft-*` | `integrations/claude-code/CLAUDE.md.template`、`integrations/claude-code/settings.hooks.sample.json` |
| **WorkBuddy** | `.workbuddy/skills/speccraft-*` 或 `~/.workbuddy/skills/speccraft-*` | `integrations/workbuddy/README.md` |
| **OpenAI Codex** | `.agents/skills/speccraft-*` 或直接引用 `skills/speccraft-*` | `integrations/codex-cursor/AGENTS.md.template` |
| **Cursor** | `.cursor/rules/` | `integrations/codex-cursor/speccraft.mdc.template` |

---

## 三、CLI 全局挂载与环境校验

```bash
# 1. 可选：将 speccraft 命令全局链接到 PATH
npm link --workspace=@speccraft/cli

# 2. 验证 CLI 与 Registry 可用
speccraft --version
speccraft list styles --json

# 3. 校验全部 Skill Frontmatter、契约引用与模板完整性
node skills/validate-skills.mjs
```

---

## 四、日常开工与规则冷热分层

```bash
speccraft prompt                 # 有配置自动读取，无配置附带 init 起手命令
speccraft prompt --json          # 结构化输出，参数可覆盖配置但不写回项目
speccraft prompt --name ops-console --style crafted-studio-blue --template list-detail-workbench
```

先读 `AI_RULES.md`，复用底座并遵守 15 条首轮规范。其余规则作为二线自动兜底库，通过 `speccraft audit src/index.html --runtime --fix-prompt` 触发自动检查，或按需 `speccraft list rules --query <关键词>` 检索；不把 106 条规则贴进开工上下文。已初始化项目不要重复 init 覆盖业务页。

## 五、可选：零依赖 MCP Server 挂载

如果希望没有终端权限或偏向工具调用的 AI 客户端直接检索组件、样式、Token 与执行审计，可在客户端 MCP 配置中添加（将路径替换为本地仓库绝对路径或已链接的 `speccraft-mcp` 命令）：

```json
{
  "mcpServers": {
    "speccraft": {
      "command": "node",
      "args": ["/path/to/speccraft/packages/cli/bin/speccraft-mcp.js"]
    }
  }
}
```

