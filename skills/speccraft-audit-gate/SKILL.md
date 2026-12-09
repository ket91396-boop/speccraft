---
name: speccraft-audit-gate
description: This skill should be used when auditing existing UI or preview URLs against SpecCraft rules, interpreting audit-report exit codes, or running fixPrompt self-healing loops.
agent_created: true
---

# SpecCraft Audit Gate (Static + Runtime Compliance Loop)

Audit existing prototypes, frontend components, or live preview URLs using `@speccraft/auditor` via `speccraft audit`, triage blockers by severity, and iterate until the gate passes with exit code `0`.
Treat this skill as the 二线自动兜底库 entry: for first-pass generation read root `AI_RULES.md` or run `speccraft prompt` for the 15 core rules; do not preload all 106 rules. Retrieve details only via `speccraft list rules --query <keyword>` or relevant references. Automated checks do not replace judgment for manual rules.

## Workflow

### 1. Run Audit Against Target File, Directory, or URL
Choose the appropriate inspection mode:
```bash
# Built HTML or running dev server (static + real headless Chrome DOM/layout/interaction checks)
speccraft audit <targetPathOrUrl> --runtime --json

# React/TSX/CSS source directory (static checks only)
speccraft audit <targetDir> --static-only --json

# Human-readable AI repair instructions
speccraft audit <targetPathOrUrl> --runtime --fix-prompt
```
Consult [Exit Codes & Triage Rules](references/exit-codes-and-rules.md) for report schema fields and automated check IDs.

### 2. Interpret Exit Codes Strictly
- `0` (`passed: true`): Zero blocking issues above `--fail-on` threshold (default `error`). Safe to proceed or deliver.
- `1` (`passed: false`): Policy gate failed (`errorCount > 0`, or `warningCount > 0` when `--fail-on warning` is set). **Do not mark task complete.**
- `2` (`toolError` set): Target missing, invalid CLI flags, or runtime browser failed to launch/connect. Fix target path/server URL before retrying.

### 3. Triage & Repair in Priority Order
1. **Clear every `error` blocker first** (`issues.filter(i => i.severity === 'error')`):
   - **Realism & Copy (`R001`, `R004`, `R005`, `R006`, `R007`, `R017`)**: Remove demo/placeholder phrases, raw Markdown (`**`/`\``), exposed `null`/`undefined`, and `"敬请期待"` dead actions.
   - **Tables & Actions (`R018`, `R019`, `R023`, `R029`)**: Remove `"查看"`/`"详情"` buttons, compress to `<= 1 primary + 1 secondary + ···`, guard checkbox/switch row-click exclusions, fix `flex: 0 0 auto` on status dots.
   - **Layout & Tokens (`R036`, `R037`, `R041`, `R042`, `R043`, `R046`)**: Deduplicate headings, zero-height empty filter bars, enforce `minmax(0, 1fr)`, fix horizontal overflow/card clipping, replace hardcoded `#hex`/`rgb(...)` with `var(--...)` tokens.
   - **Overlays & Charts (`R072`, `R073`, `R078`, `R087`, `R089`)**: Replace native `<select>` / `alert` / `confirm`, rename `.top` drawers to `.is-top`, enforce complete `@keyframes` (`from`/`to`) + `try/catch` storage, clamp chart tooltips inside chart bounds.
2. **Resolve `warning` findings** (e.g., decorative emoji `R003`, minor contrast/overflow hints) until clean or explicitly documented in `speccraft.config.json`.
3. If an element is a deliberate DevBar or vendor block, isolate it only via documented attributes (`data-sc-devbar` / `data-sc-ignore-audit="true"`); never weaken or bypass application assertions.

### 4. Mandatory Re-Verification Loop
Never report completion after editing based on assumptions. Always re-run the exact same audit command:
```bash
speccraft audit <targetPathOrUrl> --runtime --json
```
Confirm `"passed": true`, `"exitCode": 0`, and `"summary.errorCount": 0` in tool output before finishing.
