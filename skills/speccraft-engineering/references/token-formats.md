# Track B Token Exports & `speccraft.config.json` Reference

## `speccraft export tokens` Formats

| CLI `--format` | Output File | Purpose |
| --- | --- | --- |
| `css-vars` | `tokens.css` | `:root` semantic CSS variables (`--bg`, `--surface`, `--ink`, `--line`, `--brand`, status colors, `--sans`, `--mono`) plus project `tokensOverride`. |
| `tailwind-v4` | `tailwind.theme.css` | Tailwind CSS v4 `@theme` mapping pointing semantic utility tokens to CSS variables (`--color-surface`, `--color-brand`, etc.). |
| `w3c-json` | `tokens.json` | W3C Design Tokens format (`$value` / `$type`) for cross-platform pipelines, Figma sync, or custom CSS-in-JS build steps. |
| `all` | All 3 files | Writes `tokens.css`, `tailwind.theme.css`, and `tokens.json` into `--out` directory. |

## Project Customization (`speccraft.config.json`)

- `style`: Canonical style ID (one of the 3 styles in `contracts/catalog-alignment.json`: `crafted-studio-blue`, `minimal-bw`, `wireframe-gray`; legacy aliases such as `light-float-blue`, `warm-orange`, `classic-navy`, `carbon-sharp-grid`, `linear-dark` resolve automatically).
- `tokensOverride`: Map of custom CSS variables matching `^--[a-z0-9-]+$`. Automatically re-applied during `speccraft theme`, `speccraft export tokens`, and `speccraft upgrade`.
- `rules.disabled`: Array of rule IDs (`R001`–`R106`) intentionally exempted by the project.
- `rules.severityOverrides`: Override map (`error` | `warning` | `info` | `off`).
- `rules.customDisallowedTerms`: Team-specific banned strings merged into static copy checks.
