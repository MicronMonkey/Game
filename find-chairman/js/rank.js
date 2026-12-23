/* 排行榜連線：只透過三個資料庫函式存取（安裝檔 leaderboard.sql）。這裡的是公開用 publishable key，不是機密金鑰 */
(function () {
  const URL_ = 'https://srqbvnrkthjwbkyjkbgc.supabase.co', KEY = 'sb_publishable_H8Hab-L05fz-rloMdPm9tg_rJstQ4fM';
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)));
  let me = { id: '', nick: '' };
  try { me = Object.assign(me, JSON.parse(localStorage.getItem('findChairman.player') || '{}')); } catch (e) {}
  if (!me.id) me.id = uuid();
  const keep = () => { try { localStorage.setItem('findChairman.player', JSON.stringify(me)); } catch (e) {} };
  const MSG = { NICK_LENGTH: '暱稱要 1 到 10 個字', NICK_PRIVATE: '不要放工號、電話、網址或信箱', TOO_FAST: '太快了，等三秒再按一次', BUSY: '現在太多人登錄，等一下再試', BAD_SCORE: '這個成績無法登錄' };
  async function call(fn, body) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 9000); let r;
    try { r = await fetch(`${URL_}/rest/v1/rpc/${fn}`, { method: 'POST', signal: ac.signal, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
    catch (e) { throw new Error('連不上排行榜，請檢查網路後再試'); } finally { clearTimeout(t); }
    const j = await r.json().catch(() => null); if (r.ok) return j;
    if (j && j.code === 'PGRST202') throw new Error('排行榜還沒開通，敬請期待');
    throw new Error(MSG[j && j.message] || '排行榜忙線中，等一下再試');
  }
  window.Rank = {
    get nick() { return me.nick; },
    top: s => call('find_chairman_top', { p_stage: s, p_player: me.id }),
    submit(s, nick, r) { me.nick = nick; keep(); return call('find_chairman_submit', { p_player: me.id, p_stage: s, p_nick: nick, p_seconds: +r.t.toFixed(1), p_solved: r.solved, p_combo: r.combo }); },
    async remove() { const n = await call('find_chairman_remove', { p_player: me.id }); me = { id: uuid(), nick: '' }; keep(); return n; }
  };
})();
