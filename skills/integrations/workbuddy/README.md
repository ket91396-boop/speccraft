# WorkBuddy Integration Guide

将 SpecCraft 的 3 个标准化 Skill 安装到本地 WorkBuddy 环境，让 WorkBuddy 在生成 B 端原型、导出 React/Tailwind 资产与执行规范自检时自动遵循 SpecCraft 契约。

## 安装步骤

在项目根目录或用户全局 WorkBuddy Skills 目录复制 `speccraft-*` 文件夹：

### 方式一：项目级安装（推荐）

```bash
mkdir -p .workbuddy/skills
cp -R skills/speccraft-prototype .workbuddy/skills/
cp -R skills/speccraft-engineering .workbuddy/skills/
cp -R skills/speccraft-audit-gate .workbuddy/skills/
```

### 方式二：用户级全局安装

```bash
mkdir -p ~/.workbuddy/skills
cp -R skills/speccraft-prototype ~/.workbuddy/skills/
cp -R skills/speccraft-engineering ~/.workbuddy/skills/
cp -R skills/speccraft-audit-gate ~/.workbuddy/skills/
```

## 触发示例指令

- **Track A 零配置 HTML 原型**：
  > “用 SpecCraft（speccraft-prototype）搭建一个安全告警工单工作台原型，优先从 `speccraft list styles --json` 选一套专业浅色风格和 `list-detail-workbench` 样板，跑完 `speccraft audit --runtime --json` 归零后输出 `dist/clean.html`。”
- **Track B React + Tailwind v4 工程化落地**：
  > “按 `speccraft-engineering` 规范将 `carbon-sharp-grid` 风格导出为 Tailwind v4 与 W3C Tokens，并拉取 `useEscStack`、`CustomSelect`、`RowActions` 到 `src/`，最后运行 `speccraft audit src --static-only --json` 验证零违规。”
- **已有界面合规体检与自愈**：
  > “使用 `speccraft-audit-gate` 对 `src/index.html` 执行 `speccraft audit src/index.html --runtime --json`，按 `fixPrompt` 逐项修复阻塞 error 并复检至退出码 0。”
