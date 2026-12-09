# @speccraft/auditor (W3)

- **职责**：提供静态源码扫描（`auditStatic`）、基于原生 Node.js CDP + 本机无头 Chrome 的真机交互与几何验收（`auditRuntime`）、全量合并审计（`auditFull`）、多格式报告输出（`formatAuditReport`）及面向 Coding Agent 的结构化 `buildFixPrompt`。
- **引用契约**：
  - `../../contracts/audit-report.schema.json`
  - `../../contracts/dom-contract.md`
  - `../../contracts/speccraft.config.schema.json`
  - `../../contracts/catalog-alignment.json`

## 构建与自检

```bash
npm run build --workspace=@speccraft/auditor
npm test --workspace=@speccraft/auditor
```

## 快速命令行用法

```bash
node packages/auditor/bin/audit.js <target> --mode full --format markdown --screenshot-dir /tmp/sc-shots
```

退出码约定：`0` = 无阻断问题，`1` = 存在错误门禁阻断，`2` = 参数或运行环境异常。
