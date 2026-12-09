import { AccentPreset, StyleTheme } from '../data/styles'

export type LocalAgentBrand = 'claude-code' | 'workbuddy' | 'codex' | 'cursor'

export const AGENT_BRANDS: { id: LocalAgentBrand; label: string; skillDir: string; ruleFile: string }[] = [
  { id: 'claude-code', label: 'Claude Code', skillDir: '.claude/skills', ruleFile: 'CLAUDE.md + settings.hooks.json' },
  { id: 'workbuddy', label: 'WorkBuddy', skillDir: '.workbuddy/skills', ruleFile: 'WorkBuddy Skills' },
  { id: 'codex', label: 'OpenAI Codex', skillDir: '.agents/skills', ruleFile: 'AGENTS.md' },
  { id: 'cursor', label: 'Cursor', skillDir: '.cursor/rules', ruleFile: '.cursor/rules/speccraft.mdc' }
]

export function buildOneSentenceInstallPrompt(
  agent: LocalAgentBrand,
  style: StyleTheme,
  accent: AccentPreset
): string {
  const brandMeta = AGENT_BRANDS.find((a) => a.id === agent) ?? AGENT_BRANDS[0]
  return [
    `请帮我完成 SpecCraft Skill 与 CLI 本地接入（目标工具：${brandMeta.label}）：`,
    `1) 检查 Node.js >=22 与 npx speccraft（如在当前 SpecCraft 仓库则执行 npm link --workspace=@speccraft/cli 或直接调用 packages/cli/bin/speccraft.js）；`,
    `2) 将仓库 skills/speccraft-prototype、skills/speccraft-engineering、skills/speccraft-audit-gate 安装到 ${brandMeta.skillDir}，并按 skills/integrations/ 复制 ${brandMeta.ruleFile} 门禁配置；`,
    `3) 运行 node skills/validate-skills.mjs 验证安装通过后，用 speccraft init . --style ${style.id} --accent ${accent.id} --template list-detail-workbench 初始化示例原型并运行 speccraft audit src/index.html --runtime --json 确认退出码为 0。`
  ].join('\n')
}

export function buildCliQuickCommands(styleId: string, accentId: string): string {
  return [
    `# 1. 一键初始化零配置 HTML 原型（或加 --target react-tailwind）`,
    `npx speccraft init . --style ${styleId} --accent ${accentId} --template list-detail-workbench`,
    ``,
    `# 2. 按需切换 15 套风格或导出 React/Tailwind v4 Tokens`,
    `npx speccraft theme ${styleId} --accent ${accentId}`,
    `npx speccraft export tokens --style ${styleId} --format all --out src/styles`,
    ``,
    `# 3. 静态 + 无头浏览器真机审计（0 通过 / 1 阻断并给 fixPrompt）与纯净交付打包`,
    `npx speccraft audit src/index.html --runtime --json`,
    `npx speccraft build --clean --out dist/clean.html`
  ].join('\n')
}

export function buildTailwindV4ThemeCss(style: StyleTheme, accent: AccentPreset): string {
  return [
    `/* SpecCraft Tailwind CSS v4 @theme · ${style.name} (${accent.name}) */`,
    `@import "tailwindcss";`,
    ``,
    `@theme {`,
    `  --color-bg: ${style.previewPalette.bg};`,
    `  --color-surface: ${style.previewPalette.surface};`,
    `  --color-panel: ${style.previewPalette.panelBg};`,
    `  --color-ink: ${style.previewPalette.ink};`,
    `  --color-line: ${style.previewPalette.line};`,
    `  --color-brand: ${accent.brand};`,
    `  --color-brand-strong: ${accent.brandD};`,
    `  --color-brand-soft: ${accent.brandBg};`,
    `  --font-sans: ${style.fonts.sans}, ${style.fonts.fallback};`,
    `  --font-mono: ${style.fonts.mono};`,
    `  --radius-card: ${style.previewPalette.radius};`,
    `}`,
    ``
  ].join('\n')
}

export function buildW3cTokensJson(style: StyleTheme, accent: AccentPreset): string {
  return `${JSON.stringify(
    {
      $schema: 'https://tr.designtokens.org/format/',
      meta: {
        styleId: style.id,
        styleName: style.name,
        accentId: accent.id,
        accentName: accent.name
      },
      color: {
        bg: { $type: 'color', $value: style.previewPalette.bg },
        surface: { $type: 'color', $value: style.previewPalette.surface },
        panel: { $type: 'color', $value: style.previewPalette.panelBg },
        ink: { $type: 'color', $value: style.previewPalette.ink },
        line: { $type: 'color', $value: style.previewPalette.line },
        brand: { $type: 'color', $value: accent.brand },
        brandStrong: { $type: 'color', $value: accent.brandD },
        brandSoft: { $type: 'color', $value: accent.brandBg }
      },
      typography: {
        sans: { $type: 'fontFamily', $value: `${style.fonts.sans}, ${style.fonts.fallback}` },
        mono: { $type: 'fontFamily', $value: style.fonts.mono }
      },
      radius: {
        card: { $type: 'dimension', $value: style.previewPalette.radius }
      }
    },
    null,
    2
  )}\n`
}
