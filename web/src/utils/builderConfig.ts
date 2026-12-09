import { ALL_RULE_MODULES, type TechStack } from './promptBuilder'
import { getAccentPreset, getStyleById } from '../data/styles'

export interface BuilderShareConfig {
  styleId?: string
  accentId?: string
  selectedRuleIds?: string[]
  techStack?: TechStack
}

export interface SavedBuilderProfile {
  id: string
  name: string
  styleId: string
  accentId: string
  selectedRuleIds: string[]
  techStack?: TechStack
  updatedAt: string
}

const VALID_RULE_IDS = new Set(ALL_RULE_MODULES.map((r) => r.id))
export const SAVED_PROFILE_STORAGE_KEY = 'speccraft_builder_saved_profile_v1'
export const SAVED_PROFILES_STORAGE_KEY = 'speccraft_builder_saved_profiles_v2'

export function sanitizeRuleIds(ids: string[]): string[] {
  return Array.from(new Set(ids)).filter((id) => VALID_RULE_IDS.has(id))
}

export function buildBuilderShareHash(config: { styleId: string; accentId: string; selectedRuleIds: string[]; techStack?: TechStack }): string {
  const sp = new URLSearchParams()
  const style = getStyleById(config.styleId)
  const accent = getAccentPreset(style, config.accentId)
  sp.set('style', style.id); sp.set('accent', accent.id); sp.set('rules', sanitizeRuleIds(config.selectedRuleIds).join(','))
  if (config.techStack) sp.set('tech', config.techStack)
  return `#/builder?${sp.toString()}`
}
export function buildBuilderShareUrl(config: { styleId: string; accentId: string; selectedRuleIds: string[]; techStack?: TechStack }): string {
  const base = `${window.location.origin}${window.location.pathname}${window.location.search}`
  return `${base}${buildBuilderShareHash(config)}`
}

export function parseBuilderHashParams(params: URLSearchParams): BuilderShareConfig | undefined {
  const rawStyle = params.get('style'); const rawAccent = params.get('accent'); const hasRulesParam = params.has('rules')
  if (!rawStyle && !rawAccent && !hasRulesParam && !params.get('tech')) return undefined
  const result: BuilderShareConfig = {}; const style = rawStyle ? getStyleById(rawStyle) : undefined
  if (style) { result.styleId = style.id; if (rawAccent) result.accentId = getAccentPreset(style, rawAccent).id } else if (rawAccent) result.accentId = rawAccent
  if (hasRulesParam) result.selectedRuleIds = sanitizeRuleIds((params.get('rules') ?? '').split(',').map((s) => s.trim()).filter(Boolean))
  const tech = params.get('tech'); if (tech === 'html' || tech === 'react-tailwind' || tech === 'react-antd' || tech === 'vue') result.techStack = tech
  return result
}

function normalizeProfile(parsed: Partial<SavedBuilderProfile>, index = 0): SavedBuilderProfile {
  const style = getStyleById(typeof parsed.styleId === 'string' ? parsed.styleId : '')
  const accent = getAccentPreset(style, typeof parsed.accentId === 'string' ? parsed.accentId : undefined)
  return { id: parsed.id || `profile-${index + 1}`, name: parsed.name || `配置 ${index + 1}`, styleId: style.id, accentId: accent.id, selectedRuleIds: Array.isArray(parsed.selectedRuleIds) ? sanitizeRuleIds(parsed.selectedRuleIds.filter((x): x is string => typeof x === 'string')) : [], techStack: parsed.techStack, updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString() }
}

export function loadSavedBuilderProfiles(): SavedBuilderProfile[] {
  try {
    const modern = window.localStorage.getItem(SAVED_PROFILES_STORAGE_KEY)
    if (modern) { const parsed = JSON.parse(modern); if (Array.isArray(parsed)) return parsed.map((p, i) => normalizeProfile(p, i)) }
    const legacy = window.localStorage.getItem(SAVED_PROFILE_STORAGE_KEY)
    if (!legacy) return []
    const migrated = [normalizeProfile(JSON.parse(legacy), 0)]
    window.localStorage.setItem(SAVED_PROFILES_STORAGE_KEY, JSON.stringify(migrated))
    return migrated
  } catch { return [] }
}
export function loadSavedBuilderProfile(): SavedBuilderProfile | null { return loadSavedBuilderProfiles()[0] ?? null }

export function saveBuilderProfile(profile: { name?: string; styleId: string; accentId: string; selectedRuleIds: string[]; techStack?: TechStack }, existingId?: string): SavedBuilderProfile {
  const id = existingId ?? `profile-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  const payload = normalizeProfile({ ...profile, id, name: profile.name || '我的常用配置', updatedAt: new Date().toISOString() })
  try {
    const profiles = loadSavedBuilderProfiles(); const index = profiles.findIndex((p) => p.id === payload.id)
    if (index >= 0) profiles[index] = payload; else profiles.unshift(payload)
    window.localStorage.setItem(SAVED_PROFILES_STORAGE_KEY, JSON.stringify(profiles))
  } catch { /* ignore storage errors */ }
  return payload
}
export function clearSavedBuilderProfile(): void { try { window.localStorage.removeItem(SAVED_PROFILE_STORAGE_KEY); window.localStorage.removeItem(SAVED_PROFILES_STORAGE_KEY) } catch { /* ignore */ } }
