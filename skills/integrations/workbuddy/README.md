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

## 极简开工入口

1. 先读项目根目录 `AI_RULES.md`，运行 `speccraft prompt` 获取 15 条首轮核心规范（支持 `--json`）。
2. 无配置时，先执行提示词附带的 `speccraft init` 命令；已初始化项目只增量开发，不重复初始化业务页。
3. 复用 `tokens.css` / `components.css` / `sc-runtime.js`，禁止覆盖底座或仿写官方风格。
4. 其余规则作为二线自动兜底库，不在首轮堆砌；按需 `speccraft list rules --query <关键词>`。
5. 执行 `speccraft audit src/index.html --runtime --fix-prompt`，修复并复检至退出码 `0`。退出码 `1`（违规）和 `2`（执行错误）均不可交付。
6. 执行 `speccraft build --clean --out dist/clean.html`，对干净产物再次运行 runtime audit 归零后交付。

开工提示词示例：先读 AI_RULES.md，按 speccraft prompt 的规则在现有骨架上完成工单工作台，审计归零后交付。
React/Tailwind 使用 `speccraft-engineering`：复用生成契约，静态自检后再对运行中的预览 URL 执行 runtime audit；存量页面体检使用 `speccraft-audit-gate`。
