---
name: speccraft-engineering
description: This skill should be used when migrating SpecCraft prototypes or tokens into React and Tailwind v4 codebases, exporting design tokens, or consuming typed interaction contracts.
agent_created: true
---

# SpecCraft Engineering (Track B React & Tailwind Workflow)

Export deterministic Design Tokens and typed React interaction contracts from `@speccraft/registry` and `@speccraft/runtime`.
After init, read root `AI_RULES.md` and run `speccraft prompt` for the shared 15 first-pass core rules. Keep remaining rules in the 二线自动兜底库: query `speccraft list rules --query <keyword>` only when relevant, and let audit emit repair instructions instead of loading all 106 rules.

## Workflow

### 1. Initialize or Export Engineering Token Assets
Either bootstrap a new Track B workspace or export directly into an existing React + Vite repo:
```bash
speccraft init . --name <app-name> --style <styleId> --target react-tailwind --json
```
Or export all token formats for a target style into your app's styles directory:
```bash
speccraft list styles --json
speccraft export tokens --style <styleId> --format all --out src/styles
```
Check [Token Formats Reference](references/token-formats.md) for output files (`tokens.css`, `tailwind.theme.css`, `tokens.json`) and format flags (`css-vars`, `tailwind-v4`, `w3c-json`, `all`).

### 2. Pull Typed React Component Snippets & Contracts
Query available components and extract React/Tailwind snippets + interaction contracts:
```bash
speccraft list components --query <keyword> --json
speccraft add button modal drawer form select table --target react-tailwind --out src/components/speccraft --json
```
When initializing with `--target react-tailwind`, core contracts are also placed in `src/contracts/`:
- `useEscStack.ts` — layer priority stack (`select > popover > modal > fullscreen > drawer`, `R072`)
- `CustomSelect.tsx` — portal dropdown with upward flip, keyboard navigation, and real-resize check (`R074`–`R077`)
- `RowActions.tsx` — compressed 1 primary + 1 secondary + `···` menu prohibiting `"查看"`/`"详情"` (`R018`–`R022`)

### 3. Enforce Engineering Styling & Interaction Constraints
- Import exported `tokens.css` (and `tailwind.theme.css` if using Tailwind v4 `@theme`) at the app root and bind `data-sc-app data-sc-style="<styleId>"` on the root wrapper.
- Prohibit hardcoded hex/rgb values (`#FFFFFF`, `#334155`, `rgb(...)`) inside component styles (`R046`); reference semantic tokens (`var(--bg)`, `var(--surface)`, `var(--surface-2)`, `var(--ink)`, `var(--line)`, `var(--brand)`, `var(--error)`, `var(--ok)`).
- Follow table/form contracts identically to Track A: `RowActions` action limits (`R019`), `min-width: 0` inside flex/grid (`R041`, `R043`), progressive `"If / Then"` rule form grouping (`R056`), and hiding disabled dependent fields when prerequisite toggles are off (`R057`).

### 4. Pre-Commit Static Audit Gate
Run static analysis across `src/` (supports `.tsx`, `.jsx`, `.css`, `.html`) before committing:
```bash
speccraft audit src --static-only --json
```
- If exit code is `1`, inspect `issues[]` and `fixPrompt` (or run `speccraft audit src --static-only --fix-prompt`), resolve violations, and re-run until `exitCode === 0`.
- When running against a local Vite/dev server (`http://localhost:...`), verify live layout and interaction rules with:
```bash
speccraft audit http://localhost:5173 --runtime --fix-prompt
```
Require runtime exit `0` before final UI delivery; static-only verifies source constraints, not live layout or interactions.
