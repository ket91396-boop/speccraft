/// <reference types="vite/client" />

declare module '*core-rules.mjs' {
  export const CORE_FIRST_PASS_RULES: { index: number; tag: string; ruleIds: string[]; text: string }[]
}

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
