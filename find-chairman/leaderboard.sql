-- 《理事長去哪了？》排行榜｜Supabase 安裝 SQL
-- 用法：Supabase Dashboard → SQL Editor → 整份貼上 → Run。可重複執行，不會清掉既有成績。
-- 與「未寄出的信」等其他資料表完全無關：不讀、不改、不連結。
-- 只存：場景、暱稱、秒數、問倒題數、連擊、時間，以及一組遊戲自己產生的隨機碼（用來認出同一台裝置）。

create table if not exists public.find_chairman_scores (
  player     uuid not null,
  stage      text not null check (stage in ('plaza','clean','canteen','parking','party')),
  nick       text not null check (char_length(nick) between 1 and 10),
  seconds    numeric(5,1) not null check (seconds between 8 and 900),
  solved     smallint not null default 0 check (solved between 0 and 5),
  combo      smallint not null default 0 check (combo between 0 and 60),
  is_hidden  boolean not null default false,      -- 管理用：不當暱稱改成 true 就會下架
  scored_at  timestamptz not null default now(),  -- 最佳成績的時間
  touched_at timestamptz not null default now(),  -- 最近一次登錄的時間
  primary key (stage, player)
);
create index if not exists find_chairman_scores_rank on public.find_chairman_scores (stage, seconds, scored_at) where not is_hidden;
create index if not exists find_chairman_scores_touch on public.find_chairman_scores (touched_at);

-- 不開放直接讀寫資料表，只能透過下面三個函式
alter table public.find_chairman_scores enable row level security;
revoke all on public.find_chairman_scores from public, anon, authenticated;

-- 看排行：前 20 名＋自己的名次（不會回傳任何人的隨機碼）
create or replace function public.find_chairman_top(p_stage text, p_player uuid default null)
returns json language sql stable security definer set search_path = '' as $$
  with r as (
    select s.player, s.nick, s.seconds, s.solved, s.combo,
           row_number() over (order by s.seconds, s.scored_at, s.player) as pos
    from public.find_chairman_scores s where s.stage = p_stage and not s.is_hidden
  )
  select json_build_object(
    'total', (select count(*) from r),
    'top', coalesce((select json_agg(json_build_object('pos', pos, 'nick', nick, 'seconds', seconds, 'solved', solved, 'combo', combo, 'me', coalesce(player = p_player, false)) order by pos) from r where pos <= 20), '[]'::json),
    'me', (select json_build_object('pos', pos, 'nick', nick, 'seconds', seconds, 'solved', solved, 'combo', combo) from r where player = p_player)
  );
$$;

-- 登錄成績：同一台裝置每個場景只留最快的一筆
create or replace function public.find_chairman_submit(p_player uuid, p_stage text, p_nick text, p_seconds numeric, p_solved int, p_combo int)
returns json language plpgsql security definer set search_path = '' as $$
declare v_nick text; v_last timestamptz;
begin
  v_nick := btrim(regexp_replace(regexp_replace(coalesce(p_nick, ''), '[[:cntrl:]\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]', '', 'g'), '\s+', ' ', 'g'));
  if char_length(v_nick) not between 1 and 10 then raise exception 'NICK_LENGTH'; end if;
  if v_nick ~ '[0-9]{5,}' or v_nick ~* '(https?:|www\.|\.com|@)' then raise exception 'NICK_PRIVATE'; end if;
  if p_player is null or p_seconds is null or p_seconds < 8 or p_seconds > 900 then raise exception 'BAD_SCORE'; end if;

  select max(touched_at) into v_last from public.find_chairman_scores where player = p_player;
  if v_last > now() - interval '3 seconds' then raise exception 'TOO_FAST'; end if;
  if (select count(*) from public.find_chairman_scores where touched_at > now() - interval '1 minute') >= 200 then raise exception 'BUSY'; end if;

  insert into public.find_chairman_scores as s (player, stage, nick, seconds, solved, combo)
  values (p_player, p_stage, v_nick, round(p_seconds, 1), least(greatest(coalesce(p_solved, 0), 0), 5), least(greatest(coalesce(p_combo, 0), 0), 60))
  on conflict (stage, player) do update set
    nick = excluded.nick, touched_at = now(),
    solved    = case when excluded.seconds < s.seconds then excluded.solved else s.solved end,
    combo     = case when excluded.seconds < s.seconds then excluded.combo else s.combo end,
    scored_at = case when excluded.seconds < s.seconds then now() else s.scored_at end,
    seconds   = least(s.seconds, excluded.seconds);
  return public.find_chairman_top(p_stage, p_player);
end $$;

-- 玩家刪除自己在所有場景的紀錄
create or replace function public.find_chairman_remove(p_player uuid)
returns int language plpgsql security definer set search_path = '' as $$
declare n int; begin delete from public.find_chairman_scores where player = p_player; get diagnostics n = row_count; return n; end $$;

revoke all on function public.find_chairman_top(text, uuid) from public;
revoke all on function public.find_chairman_submit(uuid, text, text, numeric, int, int) from public;
revoke all on function public.find_chairman_remove(uuid) from public;
grant execute on function public.find_chairman_top(text, uuid) to anon, authenticated;
grant execute on function public.find_chairman_submit(uuid, text, text, numeric, int, int) to anon, authenticated;
grant execute on function public.find_chairman_remove(uuid) to anon, authenticated;
notify pgrst, 'reload schema';

-- 管理：下架不當暱稱 → update public.find_chairman_scores set is_hidden = true where nick = '要下架的暱稱';
-- 管理：重開一季     → truncate public.find_chairman_scores;
