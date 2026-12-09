# `@speccraft/cli`

SpecCraft command-line toolchain (`speccraft`) integrating `@speccraft/registry`, `@speccraft/runtime`, `@speccraft/auditor`, and `@speccraft/devbar` with zero third-party npm dependencies (Node.js v22+ ESM).

## Commands

| Command | Summary |
| --- | --- |
| `speccraft init [dir]` | Scaffold a Track A (`html`) prototype or Track B (`react-tailwind`) starter with `speccraft.config.json` and `.speccraft/team-rules.md`. |
| `speccraft list [styles\|components\|templates\|rules]` | Query registry catalogs with optional `--category`, `--query`, and `--json`. |
| `speccraft add <componentIds...>` | Output HTML demo/code or React/Tailwind snippet files (`--target`, `--out`). |
| `speccraft theme <styleId>` | Switch active skin/accent (`--accent`), update `speccraft.config.json`, `tokens.css` (preserving `tokensOverride`), `components.css`, and HTML `data-sc-*` attributes. |
| `speccraft export tokens` | Export `css-vars`, `tailwind-v4`, `w3c-json`, or `all` formats (`--style`, `--format`, `--out`). |
| `speccraft build` | Compile modular `src/` HTML + CSS + runtime into a standalone single-file HTML (`--clean` strips DevBar; default injects DevBar). |
| `speccraft audit [targetPathOrUrl]` | Run static and optional headless browser runtime audit (`--static-only`, `--runtime`, `--json`, `--fix-prompt`, `--fail-on`). Exits `0`, `1`, or `2`. |
| `speccraft upgrade` | Refresh managed `tokens.css`, `components.css`, and `sc-runtime.js` from installed packages while preserving config, `tokensOverride`, team rules, and user pages. |

## Cross-Package Integration

- `@speccraft/registry`: `resolveStyleId`, `listStyles`, `getStyle`, `getStyleCss`, `getTokenExport`, `listRules`, `listComponents`, `getComponent`, `listTemplates`, `getTemplate`.
- `@speccraft/runtime`: `TEMPLATE_IDS`, `REACT_CONTRACT_FILES`, `getRuntimeScript`, `getTemplateHtml`, `getReactContract`.
- `@speccraft/auditor`: `auditStatic`, `auditRuntime`, `auditFull`, `formatAuditReport`, `buildFixPrompt`.
- `@speccraft/devbar`: `buildDevBarInjectionBlock`, `stripDevBarBlock`.

## Scripts

```bash
npm run build --workspace=@speccraft/cli
npm test --workspace=@speccraft/cli
```
