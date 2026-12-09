-- =============================================================================
-- SpecCraft 全网访问计数与在线统计初始化脚本（Supabase PostgreSQL）
-- 使用方式：
--   1. 打开 Supabase 控制台 -> SQL Editor -> New query
--   2. 完整粘贴本脚本并点击 Run 执行
-- 安全设计：
--   - 开启 RLS（Row Level Security），对 anon / authenticated 角色禁止直接 INSERT / UPDATE / DELETE
--   - 仅开放两个 SECURITY DEFINER 的 RPC 函数：
--       * increment_site_visits(p_site_key text) -> bigint   （原子递增 +1，返回最新累计值）
--       * get_site_visits(p_site_key text)       -> bigint   （只读查询当前累计值）
--   - 白名单限制站点 Key 格式，防止恶意写入脏数据
-- =============================================================================

-- 1. 建表：站点访问统计表
create table if not exists public.site_stats (
  site_key text primary key
    check (char_length(site_key) between 1 and 64 and site_key ~ '^[a-zA-Z0-9_-]+$'),
  total_visits bigint not null default 0 check (total_visits >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.site_stats is 'SpecCraft 全网累计访问统计表（禁止客户端直接修改，仅通过 RPC 递增与读取）';

-- 初始化默认站点记录（幂等）
insert into public.site_stats (site_key, total_visits)
values ('speccraft-web', 0)
on conflict (site_key) do nothing;

-- 2. 开启并收紧行级安全策略（RLS）
alter table public.site_stats enable row level security;

-- 清理旧策略，确保脚本可重复幂等执行
drop policy if exists "Allow anonymous read site_stats" on public.site_stats;
drop policy if exists "Deny direct insert site_stats" on public.site_stats;
drop policy if exists "Deny direct update site_stats" on public.site_stats;
drop policy if exists "Deny direct delete site_stats" on public.site_stats;

-- 仅允许匿名 / 登录用户只读统计数据
create policy "Allow anonymous read site_stats"
  on public.site_stats
  for select
  to anon, authenticated
  using (true);

-- 收回表级写权限（纵深防御：即使 RLS 变更，anon 也无法直接写入、篡改或删除）
revoke all on table public.site_stats from public;
revoke insert, update, delete, truncate on table public.site_stats from anon, authenticated;
grant select on table public.site_stats to anon, authenticated;

-- 3. RPC 函数：原子递增累计访问人次（+1）并返回最新值
create or replace function public.increment_site_visits(
  p_site_key text default 'speccraft-web'
)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_site_key text := coalesce(nullif(trim(p_site_key), ''), 'speccraft-web');
  v_total bigint;
begin
  -- 仅允许白名单内的合法 site_key，防止恶意刷爆表行数
  if v_site_key <> 'speccraft-web' then
    raise exception 'Invalid site_key: %', v_site_key using errcode = '22023';
  end if;

  insert into public.site_stats (site_key, total_visits, updated_at)
  values (v_site_key, 1, now())
  on conflict (site_key)
  do update set
    total_visits = public.site_stats.total_visits + 1,
    updated_at = now()
  returning total_visits into v_total;

  return v_total;
end;
$$;

-- 4. RPC 函数：只读获取累计访问人次（同一浏览器会话刷新页面时调用，不重复刷数）
create or replace function public.get_site_visits(
  p_site_key text default 'speccraft-web'
)
returns bigint
language plpgsql
security definer
stable
set search_path = public
as $$
declare
  v_site_key text := coalesce(nullif(trim(p_site_key), ''), 'speccraft-web');
  v_total bigint;
begin
  if v_site_key <> 'speccraft-web' then
    raise exception 'Invalid site_key: %', v_site_key using errcode = '22023';
  end if;

  select total_visits
    into v_total
    from public.site_stats
   where site_key = v_site_key;

  return coalesce(v_total, 0);
end;
$$;

-- 5. 函数执行权限授权（仅允许调用上述两个 RPC）
revoke all on function public.increment_site_visits(text) from public;
revoke all on function public.get_site_visits(text) from public;
grant execute on function public.increment_site_visits(text) to anon, authenticated;
grant execute on function public.get_site_visits(text) to anon, authenticated;

-- 6. 校验执行结果（执行后可在下方 Results 看到当前累计值）
select site_key, total_visits, updated_at
  from public.site_stats
 where site_key = 'speccraft-web';
