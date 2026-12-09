/// <reference types="vite/client" />

declare module '*core-rules.mjs' {
  export const CORE_FIRST_PASS_RULES: { index: number; tag: string; ruleIds: string[]; text: string }[]
}
