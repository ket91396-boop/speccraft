---
name: speccraft-prototype
description: Use when building B2B admin consoles, dashboards, rule forms, AI copilot workspaces, or interactive HTML prototypes with SpecCraft Track A single-file workflow, 15 isomorphic CSS skins, runtime contracts, and automated audit self-healing.
---

# SpecCraft Prototype (Track A Zero-Config HTML Workflow)

Build self-contained HTML prototypes powered by `@speccraft/registry`, `@speccraft/runtime`, `@speccraft/devbar`, and `@speccraft/auditor`. Keep each `SKILL.md` step strictly tied to CLI queries rather than guessing tokens or rules.

## Workflow

### 1. Align Business Entities & Real-World Copy
- Clarify core entities, status enums, primary actions, and role permissions before writing markup.
- Never write placeholder or demo copy (`原型演示`, `演示数据`, `模拟数据`, `Test 1`, `张三`, `xxx.com`, `敬请期待`) (`R001`, `R004`, `R007`).

### 2. Dynamically Query Styles, Templates & Component Rules
Run CLI queries instead of hardcoding catalogs:
```bash
speccraft list styles --json
speccraft list templates --json
speccraft list components --query <keyword> --json
speccraft list rules --query <ruleOrKeyword> --json
```
- Select one of the 15 canonical style IDs (e.g. `crafted-studio-blue`, `carbon-sharp-grid`, `frosted-glass-apple`, `linear-dark`, `light-float-teal`, `dark-pro-indigo`, `wireframe-gray`) and one of the 6 templates (`list-detail-workbench`, `ops-monitoring-dashboard`, `ai-copilot-workspace`, `rule-config-form`, `settings-rbac-center`, `workflow-approval-kanban`).

### 3. Initialize Scaffold (Do Not Reimplement Base Runtime)
```bash
speccraft init . --name <project-name> --style <styleId> --template <templateId> --target html --json
```
- Inspect `src/styles/tokens.css`, `src/styles/components.css`, `src/runtime/sc-runtime.js`, and `src/index.html`.
- Reuse `EscStack`, portal `CustomSelect`, `RowActions`, clamped chart tooltips, Toast, and Modal/Drawer helpers provided by `sc-runtime.js`; never rewrite custom native `<select>` overrides or `window.alert`/`confirm` (`R072`–`R074`).
- To switch skins at any stage: `speccraft theme <styleId> [--accent <accentId>]`.

### 4. Assemble Domain Pages Against `data-sc-*` Contracts
Read [DOM & Interaction Checklist](references/dom-checklist.md) for attribute details before adding custom sections:
- Root `<html>` carries `data-sc-app data-sc-style="<styleId>" data-sc-accent="<accentId>"`.
- Keep one primary page title (`R036`), collapse empty active filter bars to zero height (`R037`), and lock status dots with `flex: 0 0 auto` (`R029`).
- Table `RowActions`: at most 1 primary + 1 secondary action + `···` menu; ban `"查看"`/`"详情"` buttons (`R018`, `R019`), exclude checkboxes/switches from row-click handlers (`R023`), and mark top stacked drawers with `.is-top` (never `.top`, `R078`).
- All visual styles must use semantic CSS variables (`var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--line)`, `var(--brand)`, `R046`) and `repeat(N, minmax(0, 1fr))` (`R041`).

### 5. Mandatory Self-Healing Audit Gate
Run static + headless Chrome runtime verification before presenting output:
```bash
speccraft audit src/index.html --runtime --json
```
- Exit code `0`: passed (`errorCount: 0`).
- Exit code `1`: blocked by rule errors. Follow the JSON `fixPrompt` (or run `speccraft audit src/index.html --runtime --fix-prompt`), patch issues, and **re-run `speccraft audit`** until exit code `0`.
- Exit code `2`: invalid path, config, or tool error; resolve input path/runtime issue and re-run.

### 6. Build Preview & Clean Handoff Deliverables
```bash
speccraft build                 # Single-file HTML with DevBar (dist/index.html)
speccraft build --clean --out dist/clean.html  # Strips SPECCRAFT:DEVBAR & [data-sc-devbar]
speccraft audit dist/clean.html --runtime --json
```
