import { useEffect, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'

export interface PresenceStats {
  onlineCount: number
  totalVisits: number
  provider: 'local-channel' | 'supabase'
}

const TOTAL_VISITS_KEY = 'speccraft_total_visits_v1'
const SESSION_COUNTED_KEY = 'speccraft_session_counted_v1'
const SESSION_REMOTE_COUNTED_KEY = 'speccraft_remote_visit_counted_v1'
const VISITOR_ID_KEY = 'speccraft_visitor_id_v1'
const CHANNEL_NAME = 'speccraft-presence-v1'
const SUPABASE_PRESENCE_CHANNEL = 'speccraft-online-users'
const SITE_KEY = 'speccraft-web'
const HEARTBEAT_MS = 4000
const STALE_MS = 10000

let cachedClient: SupabaseClient | null = null
let cachedClientKey = ''

function getSupabaseEnv(): { url: string; anonKey: string } | null {
  const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
  const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()
  if (!url || !anonKey) return null
  if (!/^https?:\/\//i.test(url)) return null
  return { url, anonKey }
}

async function getSupabaseClient(url: string, anonKey: string): Promise<SupabaseClient> {
  const key = `${url}::${anonKey}`
  if (cachedClient && cachedClientKey === key) {
    return cachedClient
  }
  const { createClient } = await import('@supabase/supabase-js')
  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    },
    realtime: {
      params: {
        eventsPerSecond: 4
      }
    }
  })
  cachedClientKey = key
  return cachedClient
}

function getOrCreateVisitorKey(): string {
  try {
    const existing = window.sessionStorage.getItem(VISITOR_ID_KEY)
    if (existing) return existing
    const created =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    window.sessionStorage.setItem(VISITOR_ID_KEY, created)
    return created
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  }
}

function readLocalVisits(incrementIfNewSession: boolean): number {
  try {
    const stored = Number(window.localStorage.getItem(TOTAL_VISITS_KEY) || '0')
    const safeStored = Number.isFinite(stored) && stored > 0 ? Math.floor(stored) : 0
    const alreadyCounted = window.sessionStorage.getItem(SESSION_COUNTED_KEY) === '1'
    if (incrementIfNewSession && !alreadyCounted) {
      const next = Math.max(1, safeStored + 1)
      window.localStorage.setItem(TOTAL_VISITS_KEY, String(next))
      window.sessionStorage.setItem(SESSION_COUNTED_KEY, '1')
      return next
    }
    return Math.max(1, safeStored)
  } catch {
    return 1
  }
}

function cacheRemoteVisitsLocally(value: number): void {
  if (!Number.isFinite(value) || value <= 0) return
  try {
    const prev = Number(window.localStorage.getItem(TOTAL_VISITS_KEY) || '0')
    const next = Math.max(Math.floor(value), Number.isFinite(prev) ? Math.floor(prev) : 0)
    window.localStorage.setItem(TOTAL_VISITS_KEY, String(next))
  } catch {
    // 忽略隐私模式等 storage 限制
  }
}

function parseRpcVisits(data: unknown): number | null {
  if (typeof data === 'number' && Number.isFinite(data) && data > 0) {
    return Math.floor(data)
  }
  if (typeof data === 'string') {
    const parsed = Number(data)
    if (Number.isFinite(parsed) && parsed > 0) {
      return Math.floor(parsed)
    }
  }
  if (Array.isArray(data) && data.length > 0) {
    return parseRpcVisits(data[0])
  }
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>
    for (const key of ['total_visits', 'visits', 'count']) {
      if (key in record) {
        const parsed = parseRpcVisits(record[key])
        if (parsed !== null) return parsed
      }
    }
  }
  return null
}

function startLocalPresenceFallback(
  setOnlineCount: (n: number) => void,
  setTotalVisits: (n: number) => void
): () => void {
  const tabId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const peers = new Map<string, number>()
  peers.set(tabId, Date.now())

  const syncCount = () => {
    const now = Date.now()
    for (const [id, ts] of peers.entries()) {
      if (id !== tabId && now - ts > STALE_MS) {
        peers.delete(id)
      }
    }
    peers.set(tabId, now)
    setOnlineCount(peers.size)
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === TOTAL_VISITS_KEY && e.newValue) {
      const parsed = Number(e.newValue)
      if (!Number.isNaN(parsed) && parsed > 0) {
        setTotalVisits(Math.floor(parsed))
      }
    }
  }
  window.addEventListener('storage', onStorage)

  if (typeof BroadcastChannel === 'undefined') {
    syncCount()
    return () => {
      window.removeEventListener('storage', onStorage)
    }
  }

  const channel = new BroadcastChannel(CHANNEL_NAME)
  const post = (type: 'ping' | 'pong' | 'bye') => {
    try {
      channel.postMessage({ type, tabId, ts: Date.now() })
    } catch {
      // 忽略已关闭频道异常
    }
  }

  channel.onmessage = (event: MessageEvent<{ type: string; tabId: string; ts: number }>) => {
    const data = event.data
    if (!data || data.tabId === tabId) return
    if (data.type === 'bye') {
      peers.delete(data.tabId)
      syncCount()
      return
    }
    peers.set(data.tabId, Date.now())
    if (data.type === 'ping') {
      post('pong')
    }
    syncCount()
  }

  post('ping')
  syncCount()

  const timer = window.setInterval(() => {
    post('ping')
    syncCount()
  }, HEARTBEAT_MS)

  const onUnload = () => {
    post('bye')
  }
  window.addEventListener('beforeunload', onUnload)

  return () => {
    window.clearInterval(timer)
    window.removeEventListener('beforeunload', onUnload)
    window.removeEventListener('storage', onStorage)
    post('bye')
    channel.close()
  }
}

/**
 * 全网在线人数与累计访问计数 Hook。
 * - 当配置 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY 时：
 *   1. 通过 Supabase Realtime Presence 统计全网实时在线人数；
 *   2. 调用 Supabase RPC（increment_site_visits / get_site_visits）递增与读取累计访问人次，
 *      并结合 sessionStorage 防止同一浏览器会话刷新重复刷数；
 *   3. 如遇网络异常或配置未初始化，自动平滑降级为本地 BroadcastChannel，绝不阻塞页面渲染。
 * - 本地无环境变量时：自动使用 BroadcastChannel 多标签页心跳 + localStorage 本地计数。
 */
export function usePresenceStats(): PresenceStats {
  const supabaseEnv = getSupabaseEnv()
  const hasSupabaseEnv = Boolean(supabaseEnv)

  const [provider, setProvider] = useState<'local-channel' | 'supabase'>(
    hasSupabaseEnv ? 'supabase' : 'local-channel'
  )
  const [onlineCount, setOnlineCount] = useState<number>(1)
  const [totalVisits, setTotalVisits] = useState<number>(() =>
    readLocalVisits(!hasSupabaseEnv)
  )

  useEffect(() => {
    if (!supabaseEnv) {
      setProvider('local-channel')
      return startLocalPresenceFallback(setOnlineCount, setTotalVisits)
    }

    let disposed = false
    let fallbackCleanup: (() => void) | null = null
    let remoteCleanup: (() => void) | null = null

    const activateFallback = () => {
      if (disposed || fallbackCleanup) return
      setProvider('local-channel')
      setTotalVisits((prev) => Math.max(prev, readLocalVisits(true)))
      fallbackCleanup = startLocalPresenceFallback(setOnlineCount, setTotalVisits)
    }

    const connectRemote = async () => {
      let client: SupabaseClient
      try {
        client = await getSupabaseClient(supabaseEnv.url, supabaseEnv.anonKey)
      } catch {
        activateFallback()
        return
      }

      if (disposed) return

      // 1. 统计全网累计访问人次（同会话防刷新刷数）
      const syncVisits = async () => {
        try {
          let alreadyCountedRemote = false
          try {
            alreadyCountedRemote =
              window.sessionStorage.getItem(SESSION_REMOTE_COUNTED_KEY) === '1'
          } catch {
            alreadyCountedRemote = false
          }

          const rpcName = alreadyCountedRemote
            ? 'get_site_visits'
            : 'increment_site_visits'

          const { data, error } = await client.rpc(rpcName, {
            p_site_key: SITE_KEY
          })

          if (disposed) return

          if (error) {
            // 若未建表/网络不可达，静默保留本地统计值，不抛未捕获错误
            activateFallback()
            return
          }

          const remoteVisits = parseRpcVisits(data)
          if (remoteVisits !== null) {
            setTotalVisits(remoteVisits)
            cacheRemoteVisitsLocally(remoteVisits)
            if (!alreadyCountedRemote) {
              try {
                window.sessionStorage.setItem(SESSION_REMOTE_COUNTED_KEY, '1')
                window.sessionStorage.setItem(SESSION_COUNTED_KEY, '1')
              } catch {
                // 忽略 storage 限制
              }
            }
          }
        } catch {
          activateFallback()
        }
      }

      void syncVisits()

      // 2. 订阅 Supabase Realtime Presence 统计全网实时在线人数
      const visitorKey = getOrCreateVisitorKey()
      const realtimeChannel = client.channel(SUPABASE_PRESENCE_CHANNEL, {
        config: {
          presence: {
            key: visitorKey
          }
        }
      })

      const updateOnlineFromState = () => {
        if (disposed) return
        const state = realtimeChannel.presenceState()
        const uniqueUsers = Object.keys(state).length
        setOnlineCount(Math.max(1, uniqueUsers))
      }

      realtimeChannel
        .on('presence', { event: 'sync' }, updateOnlineFromState)
        .on('presence', { event: 'join' }, updateOnlineFromState)
        .on('presence', { event: 'leave' }, updateOnlineFromState)
        .subscribe(async (status) => {
          if (disposed) return
          if (status === 'SUBSCRIBED') {
            setProvider('supabase')
            try {
              await realtimeChannel.track({
                site: SITE_KEY,
                online_at: new Date().toISOString()
              })
              updateOnlineFromState()
            } catch {
              activateFallback()
            }
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            activateFallback()
          }
        })

      const onBeforeUnload = () => {
        void realtimeChannel.untrack()
      }
      window.addEventListener('beforeunload', onBeforeUnload)

      remoteCleanup = () => {
        window.removeEventListener('beforeunload', onBeforeUnload)
        void realtimeChannel.untrack()
        void client.removeChannel(realtimeChannel)
      }
    }

    void connectRemote()

    return () => {
      disposed = true
      fallbackCleanup?.()
      remoteCleanup?.()
    }
  }, [supabaseEnv?.url, supabaseEnv?.anonKey])

  return {
    onlineCount,
    totalVisits,
    provider
  }
}
