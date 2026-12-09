---
name: speccraft-prototype
description: This skill should be used when building B2B HTML prototypes with SpecCraft init scaffolds, 3 canonical styles, 15 first-pass core rules, and runtime audit self-healing.
agent_created: true
---

# SpecCraft Prototype (Track A)

## 1. Initialize Before Writing UI

Clarify business entities, status enums, actions, and permissions. Query `speccraft list styles --json` and `speccraft list templates --json`; select an official style and template instead of imitating them.
For a new project, run:
```bash
speccraft init . --name <project-name> --style <styleId> --template <templateId> --target html
```
For an existing initialized project, keep its scaffold; do not re-run init over business pages.

## 2. Load Only the Hot Rules

Read root `AI_RULES.md` first; run `speccraft prompt` for a copy-ready kickoff prompt (`--json` for structured output).
Follow its 15 first-pass core rules. Reuse `src/styles/tokens.css`, `src/styles/components.css`, and `src/runtime/sc-runtime.js`; never overwrite the base or hand-write a competing HTML shell.
Keep core rule wording in `packages/cli/src/core-rules.mjs`, shared by init and prompt; do not duplicate rule lists in prompts or integrations.

## 3. Assemble Incrementally; Load Cold Rules on Demand

Preserve scaffold `data-sc-*` contracts. Query `speccraft list components --query <keyword> --json` before adding components; switch styles with `speccraft theme <styleId>`.
Treat remaining rules as the **二线自动兜底库**: do not load all 106 rules into the first-pass context. Let audit trigger automated checks and repair instructions; query `speccraft list rules --query <keyword>` for scenario-specific or manual rules.
Read [DOM & Interaction Checklist](references/dom-checklist.md) only when implementing a relevant interaction or resolving a finding.

## 4. Audit, Repair, Re-run, Then Deliver

```bash
speccraft audit src/index.html --runtime --fix-prompt
```
Require real headless Chrome verification: exit `0` = pass; `1` = fix reported violations and re-run; `2` = fix path/config/browser execution errors and re-run. Never claim completion on a nonzero exit or use static-only as the final HTML gate.
```bash
speccraft build --clean --out dist/clean.html
speccraft audit dist/clean.html --runtime --fix-prompt
```
Deliver only after the clean output also exits `0`.
