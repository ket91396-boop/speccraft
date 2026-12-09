# Contributing to SpecCraft

Thanks for helping improve **SpecCraft**! Please read these workspace boundaries and verification rules before submitting a PR.

## Repository Architecture

```text
.
├─ UI设计规范/          # Read-only upstream design rules & 12 base skin folders
├─ contracts/           # Locked JSON Schemas, DOM semantics & catalog-alignment.json (W0)
├─ packages/
│  ├─ registry/         # @speccraft/registry — SSOT compiler + CSS / Tailwind / W3C exports (W1)
│  ├─ runtime/          # @speccraft/runtime  — Zero-dep JS runtime & 6 HTML templates (W2)
│  ├─ auditor/          # @speccraft/auditor  — Static scanner + headless Chrome CDP inspector (W3)
│  ├─ cli/              # @speccraft/cli      — `speccraft` CLI toolchain (W4)
│  └─ devbar/           # @speccraft/devbar   — Shadow DOM review bar (W5)
├─ skills/              # Agent Skills (Claude Code / WorkBuddy / Codex / Cursor) & validate-skills.mjs (W6)
├─ web/                 # Standalone React + Vite showcase & online registry portal (W7)
└─ scripts/release.mjs  # Release gate, npm pack/publish & GitHub Release helper
```

## Workspace Rules

1. **Keep `web/` isolated from root `workspaces`**: Never add `"web"` to root `package.json` `"workspaces"`. Static site deploys run `cd web && npm ci && npm run build`.
2. **Contract stability**: Do not alter IDs or schemas in `contracts/` without updating `contracts/examples/*` and verifying `npm run verify:contracts`.
3. **Node.js & ESM**: Require Node.js `v22+` and pure ESM (`"type": "module"`). Keep `packages/*` runtime dependencies zero-install friendly.

## Required Pre-PR Checks

```bash
npm run verify:contracts
npm run verify:skills
npm run build
npm test
npm run release:dry-run
cd web && npm run build
```
