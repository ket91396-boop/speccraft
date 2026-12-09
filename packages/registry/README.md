# @speccraft/registry (W1)

- **职责**：作为 SpecCraft 的 SSOT（单一事实来源）编译器，从只读上游资产（`UI设计规范/` 与 `web/src/data/`）编译产出 `dist/manifest.json`、15 套风格资产（HTML 同构 `tokens.css` / `components.css` / `accents/*.css` 与 Track B 导出 `css-vars.css` / `tailwind-v4.css` / `tokens.json`）、106 条规则分片、95 项组件分片（含核心 React/Tailwind 参考片段）、6 套整页样板元数据分片及 `dist/llms.txt`。
- **引用契约**：
  - `../../contracts/catalog-alignment.json`
  - `../../contracts/registry.schema.json`

## 构建与自检

```bash
npm run build --workspace=@speccraft/registry
npm test --workspace=@speccraft/registry
```

## 消费 API (`src/index.mjs`)

- `loadManifest()` / `loadLlmsIndex()`
- `resolveStyleId(id)` / `listStyles()` / `getStyle(id)` / `getStyleCss(id, { accentId })`
- `getTokenExport(id, 'css-vars' | 'tailwind-v4' | 'tokens-json')`
- `listRules(filter)` / `getRule(idOrSlug)`
- `listComponents(filter)` / `getComponent(id)`
- `listTemplates()` / `getTemplate(id)`
