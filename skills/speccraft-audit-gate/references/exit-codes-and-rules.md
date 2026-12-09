# Audit Report Contract & Automated Rules Reference

## `audit-report.schema.json` Structure

- Top-level fields: `schemaVersion` (`"1.0.0"`), `target`, `mode` (`"static" | "runtime" | "full"`), `passed`, `exitCode` (`0 | 1 | 2`), `summary`, `issues[]`, `fixPrompt`, optional `toolError`.
- `summary`: `totalIssues`, `errorCount`, `warningCount`, `infoCount`, `staticCount`, `runtimeCount`, `checkedRulesCount`.
- Each item in `issues[]` includes: `ruleId`, `engine` (`"static" | "runtime"`), `severity` (`"error" | "warning" | "info"`), `message`, `location` (`file`, `line`, `column`, `selector`), `suggestion`, `snippet`.

## Exit Code Contract

| Code | Meaning | Agent Action |
| --- | --- | --- |
| `0` | Passed gate (`errorCount === 0` under default `--fail-on error`) | Report verification evidence and proceed (`speccraft build --clean`). |
| `1` | Gate failed (`error` violations detected, or `warning` with `--fail-on warning`) | Read `fixPrompt` / `issues[]`, patch root causes, and re-run `speccraft audit`. |
| `2` | Execution/tool error (bad CLI args, missing file, Chrome launch error) | Fix invocation target/environment and re-run. |

## Querying Rule Details On Demand

Do not memorize all 106 rules. Inspect individual rules anytime:
```bash
speccraft list rules --query R046 --json
speccraft list rules --category 表格与操作列 --json
```
