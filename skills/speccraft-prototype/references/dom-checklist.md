# Track A DOM & Interaction Reference (`contracts/dom-contract.md`)

Key contract anchors enforced by `@speccraft/runtime` and `@speccraft/auditor`:

1. **Shell Attributes (`<html>`)**:
   - Required: `data-sc-app`, `data-sc-style="<styleId>"`
   - Optional: `data-sc-accent="<accentId>"`
   - DevBar placeholder before `</body>`: `<!-- SPECCRAFT:DEVBAR -->`

2. **Overlay Priority Stack (`EscStack`, `R072`)**:
   - Pressing `Escape` closes strictly **1** topmost active layer:
     `select (50) > popover (40) > modal (30) > fullscreen (20) > drawer (10)`.
   - Topmost stacked drawer must carry class `is-top` (`R078`; never `.top`).

3. **Portal Select & Overflow Safety (`R073`–`R077`)**:
   - Replace native `<select>` with `[data-sc-select]` portal component (`z-index: 10000`).
   - Close on resize only when `window.innerWidth` or `window.innerHeight` actually changes (`R076`).

4. **Table Row Click & Action Compression (`R018`–`R024`)**:
   - Elements inside `[data-sc-row-actions]`, `.row-acts`, checkboxes, switches, links, or `[data-sc-no-row-click]` must never trigger row detail opening (`R023`).
   - Action column keeps at most 1 primary + 1 secondary action + `···` overflow menu; omit `"查看"` / `"详情"` buttons (`R018`, `R019`).

5. **Layout & Visual Restraint (`R029`, `R036`, `R037`, `R041`, `R046`)**:
   - Single heading across header/toolbar; collapse empty `[data-sc-active-filters]` to `height: 0` (`display: none` when count is 0).
   - Multi-column grids use `repeat(N, minmax(0, 1fr))` (`R041`).
   - Status dots (`[data-sc-dot]`) fix `width`/`height` + `flex: 0 0 auto` (`R029`).
   - Chart containers clamp 3-segment tooltips inside `[data-sc-chart]` bounds (`R089`).

6. **Clean Handoff Build (`R087` & DevBar Stripping)**:
   - `speccraft build` injects `<!-- SPECCRAFT:DEVBAR:START --> ... <!-- SPECCRAFT:DEVBAR:END -->`.
   - `speccraft build --clean` strips the paired marker block and any `[data-sc-devbar]` element.
