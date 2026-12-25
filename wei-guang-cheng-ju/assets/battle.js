/* 微光成炬：洗版大戰、夜班衝刺。
   改文字與難度：洗版改 SPAM、REAL、WAVES；衝刺改 LEGS、RUN。帶頭留言與證據卡的文字在 game.js 的 DEBATE_ROUNDS。 */
(function () {
  "use strict";
  /* ================= 文字與難度 ================= */
  const SPAM = ["不要搞分裂啦", "想紅喔？", "協議都簽了，認命", "我中立，但你很吵", "十年不用吵多好", "不爽不要做", "玻璃心", "拿錢辦事的吧", "散了散了"];
  const LONG = "我中立說一句：大家不要搞分裂、不要被利用。以上，理性討論。";
  const REAL = [["an", "我也想看條文"], ["hao", "夜班的我也想問 +1"], ["lin", "原來不是只有我不懂"], ["mei", "吃飽再一起問啦"], ["zhe", "來源我幫你標好了"], ["wu", "慢慢講，我們在"], ["yun", "先聽完，再回應"], ["cf", "謝謝你問出口"], ["cm", "公式公開就好了啊"], ["clerk", "海報我幫你貼正了"], ["reporter", "條文公開時間是？"], ["auntie", "蛋餅算你的，加油"]];
  // 每一波：sp 出現間隔、v 下降秒數、real 真同事比例、same 同文連發、long 長文、fake 有頭像的假帳號
  const WAVES = [{ sp: 1.05, v: 5.2, real: .34 }, { sp: .92, v: 4.8, real: .30, same: .5 }, { sp: .88, v: 4.6, real: .32, same: .35 }, { sp: .85, v: 4.4, real: .28, same: .35, long: .22 }, { sp: .80, v: 4.2, real: .30, same: .3, long: .14, fake: .35 }, { sp: .74, v: 3.9, real: .30, same: .35, long: .15, fake: .4 }];
  const NOTE = ["點掉洗版的，真同事的留言讓它下來", "一樣的字就是同文洗版，點一個全部消失", "私訊也來了，看清楚再點", "長文要多點幾下", "有頭像也可能是假的，看是不是同一句", "最後一波，撐住"];
  const LEGS = [
    { k: "hero", n: "你", tip: "左右換線，遇到矮的可以跳", v: 7.4 }, { k: "hao", n: "志豪", tip: "志豪不怕撞：第一次撞到沒事", v: 7.5, shield: 1 }, { k: "lin", n: "小林", tip: "小林跑得快，看清楚再換線", v: 8.7 }, { k: "zhe", n: "阿哲", tip: "阿哲眼尖：隔壁線的委託書也撿得到", v: 8.0, magnet: 1 }, { k: "wu", n: "老吳", tip: "老吳慢慢跑，多給你 6 秒", v: 7.0, time: 6 }
  ];
  const RUN = { leg: 56, time: 41, lanes: [10.95, 11.9, 12.85], gap: [10.5, 9.4, 9.2, 8.4, 8.2], tile: 87.2 };

  let G, T, P, Toy, B = null, root, best = {};
  const $ = (q) => root.querySelector(q), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.random() * a.length | 0], buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), re = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  const HTML = `<div class="bt-f"></div>
    <div class="pz-top"><div class="pz-time"><i></i><div class="bar"><u></u></div><b></b></div><div class="bt-sub"></div></div>
    <button class="pz-x" aria-label="離開">✕</button><div class="pz-combo"></div><div class="pz-plus"></div><div class="bt-word"></div><p class="bt-cap"></p>
    <div class="pz-low"><div class="pz-tip"></div><div class="pz-act"></div></div><div class="pz-card"></div>`;

  /* 其他檔案可以加關卡（結局在 finale.js） */
  const KIND = {};
  const H = { get B() { return B; }, get field() { return $(".bt-f"); }, q: (s) => root.querySelector(s), put, solo, card, closeCard: () => closeCard(), combo, word, quit, start, tip, act: (h) => { $(".pz-act").innerHTML = h; }, sub: (h) => { $(".bt-sub").innerHTML = h; }, shake: (v) => { B.shake = v; },
    time: (n, k, v) => { $(".pz-time i").textContent = n; $(".pz-time u").style.transform = `scaleX(${k})`; $(".pz-time b").textContent = v; $(".pz-time").classList.remove("low"); }, caption: (x, big) => { const e = $(".bt-cap"); e.textContent = x || ""; e.className = "bt-cap" + (big ? " big" : ""); void e.offsetWidth; if (x) e.classList.add("go"); } };
  /* ---------- 共用 ---------- */
  function tip(t, c) { const e = $(".pz-tip"); if (e.dataset.t === t) return; e.dataset.t = t; e.className = "pz-tip " + (c || ""); e.textContent = t; if (t) re(e, "go"); }
  function plus(t, bad) { const e = $(".pz-plus"); e.textContent = t; e.classList.toggle("bad", !!bad); re(e, "go"); }
  function combo(ok) { if (!ok) { B.combo = 0; $(".pz-combo").className = "pz-combo"; return; } B.combo = B.t - B.last < 2 ? B.combo + 1 : 1; B.last = B.t; B.max = Math.max(B.max, B.combo); if (B.combo > 1) { const e = $(".pz-combo"); e.innerHTML = `<b>${B.combo}</b> 連擊`; e.className = "pz-combo c" + Math.min(4, B.combo >> 2); re(e, "go"); } }
  function word(t) { const e = $(".bt-word"); e.textContent = t; re(e, "go"); }
  function card(html, btns, cls) { const e = $(".pz-card"); e.className = "pz-card on " + (cls || ""); e.innerHTML = `<div class="in">${html}<div class="row"></div></div>`; for (const [t, fn, c] of btns) { const b = document.createElement("button"); b.textContent = t; b.className = c || ""; b.onclick = () => { P.Snd.play("ok"); buzz(12); fn(); }; e.querySelector(".row").append(b); } }
  const closeCard = () => { $(".pz-card").className = "pz-card"; };
  function put(name, x, y, z, ry, sit) { const t = Toy.make(name), sh = new T.Mesh(new T.CircleGeometry(.42, 24), new T.MeshBasicMaterial({ color: 0x140a18, transparent: true, opacity: .3, depthWrite: false })); t.root.position.set(x, y, z); t.root.rotation.y = ry || 0; sh.rotation.x = -Math.PI / 2; sh.position.y = .06; t.root.add(sh); G.scene.add(t.root); B.extra.add(t.root); const a = new P.Actor(t, !!sit); a.shadow = sh; a.id = name; return a; }
  function drop(o) { G.scene.remove(o); B.extra.delete(o); o.traverse((q) => q.skeleton && q.skeleton.dispose()); }
  function solo() { for (const c of G.scene.children) if (c.visible && !c.isLight && !B.extra.has(c) && !B.rooms.has(c) && !P.FX.owns(c)) { c.visible = false; B.hid.add(c); } B.rooms.forEach((r) => { r.visible = true; }); }
  const team = () => (G.trial ? P.ORDER : [...new Set([...G.persuadedIds(), ...P.ORDER])]);

  function start(kind, trial) {
    if (!Toy.sets.studio || !window.WGWorld.ready || P.active) return false; if (B) clean();
    G.stopInnerVoice(); G.modalOpen = true; document.body.classList.add("pz-on"); root.className = "on " + kind; $(".bt-f").innerHTML = ""; $(".pz-act").innerHTML = ""; $(".pz-tip").dataset.t = ""; $(".pz-tip").textContent = ""; $(".bt-sub").innerHTML = "";
    B = { kind, ph: "intro", t: 0, combo: 0, max: 0, last: -9, extra: new Set(), rooms: new Set(), hid: new Set(), shake: 0, cam: { p: new T.Vector3(), l: new T.Vector3() }, want: { p: new T.Vector3(), l: new T.Vector3() } };
    P.Snd.start(); P.Snd.level(0); $(".bt-cap").className = "bt-cap"; $(".bt-word").className = "bt-word"; (kind === "spam" ? spamInit : kind === "run" ? runInit : () => KIND[kind].init(H))(); return true;
  }
  function clean() { if (!B) return; P.Snd.dim(0); G.stopVoice(); [...B.extra].forEach(drop); B.rooms.forEach((r) => { r.position.x = 0; r.visible = false; }); B.hid.forEach((o) => { o.visible = true; }); const U = Toy.U; U.uCool.value = 0; U.uR.value = 999; U.uGlow.value = 0; U.uNight.value = 0; U.uWorld.value = 0; U.uT.value.set(1, 1, 1); U.uSn.value = 0; U.uCut.value = 0; U.uN.value = 0; Toy.tint(); closeCard(); B = null; }
  function quit() { const tr = G.trial; clean(); P.Snd.stop(); root.className = ""; document.body.classList.remove("pz-on"); G.modalOpen = false; if (tr) return G.leaveTrial(); G.camReset(); G.refreshHud(); }
  function keep(k, r) { const o = "SAB"; if (!best[k] || o.indexOf(r) < o.indexOf(best[k])) best[k] = r; try { localStorage.setItem("wg-battle", JSON.stringify(best)); } catch (e) {} }
  function finish(r, title, lines, again) {
    keep(B.kind, r); const rew = G.trial ? "" : G.battleDone(B.kind, r); card(`<div class="rank r${r}">${r}</div><h3>${title}</h3>${lines.map((l) => `<p>${l}</p>`).join("")}${rew ? `<div class="get"><b>${rew}</b></div>` : ""}`, [[G.trial ? "回標題" : "回去繼續走走", quit, "go"], ["再挑戰一次", () => again()]], "res");
  }

  /* ================= 洗版大戰 ================= */
  const SEAT = [-1.2, 1.2], SPOT = [[.98, .15], [-.98, .1], [1.9, -.5], [-1.85, -.55], [.5, -.95], [-.55, -1.0]];
  function spamInit() {
    B.rooms.add(Toy.sets.studio); solo(); Toy.tint(0xe2d2d8); B.hero = put("hero", SEAT[0], 0, SEAT[1], 0, true); B.hero.pose("sit", "worry"); B.mates = []; Object.assign(B, { hp: 100, gas: 0, w: 0, list: [], sp: .4, bad: 0, pop: 0, real: 0, sky: new T.Color("#141d42") });
    $(".pz-time i").textContent = "撐住"; view(true); hpBar(); dots();
    card(`<div class="who">${face("hero")}<div><h3>洗版大戰</h3><p>你只是問了一句「條文呢？」，留言區就炸了。</p></div></div><ul class="hw"><li><b>點掉</b>洗版留言，別讓它砸到你</li><li><b>放過</b>真同事的留言，他們會幫你打氣</li><li>底氣集滿，<b>出示證據</b>回擊帶頭的</li></ul>`, [["開始", () => { closeCard(); spamGo(); }, "go"]], "low");
  }
  const face = (k) => (P.Face.url[k] ? `<img src="${P.Face.url[k]}" alt="">` : "<u></u>");
  function view(now) { const w = innerWidth > innerHeight; B.want.p.set(SEAT[0] + .08, w ? 2.15 : 2.35, SEAT[1] + (w ? 3.5 : 4.1)); B.want.l.set(SEAT[0], w ? 1.98 : 2.28, SEAT[1]); if (now) { B.cam.p.copy(B.want.p); B.cam.l.copy(B.want.l); } }
  function hpBar() { $(".pz-time u").style.transform = `scaleX(${B.hp / 100})`; $(".pz-time b").textContent = Math.ceil(B.hp); $(".pz-time").classList.toggle("low", B.hp < 30); }
  function dots() { $(".bt-sub").innerHTML = `<div class="gas"><span>底氣</span><div><u style="width:${B.gas}%"></u></div></div><div class="wv">${WAVES.map((_, i) => `<i class="${i < B.w ? "on" : i === B.w ? "now" : ""}"></i>`).join("")}</div>`; }
  function spamGo() { B.ph = "fall"; B.t = 0; B.sp = .3; P.Snd.level(Math.min(3, 1 + (B.w >> 1))); tip(NOTE[B.w], "hand"); setTimeout(() => B && B.ph === "fall" && B.kind === "spam" && tip(""), 3600); B.same = null; }
  const colsN = () => (innerWidth > 700 ? 4 : 2), hitY = () => innerHeight * (innerWidth > innerHeight ? .62 : .60);
  function fall() {
    const W = WAVES[B.w], n = colsN(), free = []; for (let i = 0; i < n; i++) if (!B.list.some((c) => c.col === i && c.y < 160)) free.push(i); if (!free.length) return; const col = pick(free); let c;
    const reals = B.list.filter((q) => q.real).length; if (B.same && B.same.n > 0) { B.same.n--; c = { t: B.same.t, hp: 1, fake: Math.random() < (W.fake || 0) }; }
    else if (Math.random() < W.real && reals < 2) { const r = pick(REAL.filter((q) => !B.list.some((x) => x.who === q[0]))); c = { real: 1, who: r[0], t: r[1], hp: 1 }; }
    else if (W.long && Math.random() < W.long) c = { t: LONG, hp: 3, long: 1 };
    else { c = { t: pick(SPAM), hp: 1, fake: false }; if (W.same && Math.random() < W.same) B.same = { t: c.t, n: 2 + (Math.random() * 2 | 0) }; }
    c.col = col; c.y = 62; c.v = (hitY() - 62) / W.v * (c.long ? .78 : 1) * rnd(.94, 1.08); const e = c.e = document.createElement("button"); e.type = "button"; e.className = "cm" + (c.real ? " real" : "") + (c.long ? " long" : "");
    const nm = c.real ? nameOf(c.who) : c.fake ? pick(["熱心員工", "十年老員工", "路人甲"]) : "用戶" + (Math.random() * 9e3 + 1e3 | 0), im = c.real ? face(c.who) : c.fake ? face(pick(["cf", "cm", "zhou"])) : "<u></u>";
    e.innerHTML = `${im}<span><small>${nm}${c.real || c.fake ? "" : "<i>新帳號</i>"}</small><b>${esc(c.t)}</b></span>`; const wid = Math.min(560, innerWidth) / 2; e.style.left = (n === 2 ? (col + .5) * innerWidth / 2 : innerWidth / 2 + (col - 1.5) * 232) + "px"; e.style.width = (n === 2 ? innerWidth / 2 - 14 : 220) + "px";
    e.addEventListener("pointerdown", (ev) => { ev.preventDefault(); tap(c); }); $(".bt-f").append(e); B.list.push(c);
  }
  const nameOf = (k) => (G.NPCS.find((n) => n.id === k) || { name: { cf: "產線同事", cm: "廠務同事", clerk: "店員小琪", reporter: "記者", auntie: "早餐店阿姨" }[k] || "同事" }).name;
  // 縮放消失時以自己的中心為準，不會飄走
  function pivot(e) { const r = e.getBoundingClientRect(); e.style.transformOrigin = `${r.x + r.width / 2 - e.offsetLeft}px ${r.y + r.height / 2 - e.offsetTop}px`; }
  function gone(c, cls) { c.dead = 1; pivot(c.e); c.e.classList.add(cls); setTimeout(() => c.e.remove(), 380); B.list.splice(B.list.indexOf(c), 1); }
  function gas(v) { B.gas = clamp(B.gas + v, 0, 100); const u = $(".gas u"); if (u) u.style.width = B.gas + "%"; if (B.gas >= 100 && B.ph === "fall") boss(); }
  function hurt(v, txt) { B.hp = Math.max(0, B.hp - v); B.bad++; hpBar(); combo(false); B.shake = .12; B.hero.hop(1); B.hero.pose("scared"); B.hero.face("shock", .7); setTimeout(() => B && B.hero && B.ph !== "win" && B.hero.pose("sit"), 700); P.Snd.play("bad"); G.playSfxFile("thud", { vol: .5 }); buzz([40, 30, 40]); if (txt) tip(txt); if (B.hp <= 0) lose(); }
  function tap(c) {
    if (c.dead || B.ph !== "fall") return;
    if (c.real) { gone(c, "sad"); hurt(12, `${nameOf(c.who)}是真同事，別點掉`); return; }
    if (--c.hp > 0) { re(c.e, "crack"); P.Snd.play("tick"); buzz(10); return; }
    const all = B.list.filter((q) => !q.real && !q.long && q.t === c.t); const kill = c.long ? [c] : all; kill.forEach((q, i) => setTimeout(() => { if (!B || q.dead) return; gone(q, "pop"); B.pop++; combo(true); P.Snd.play("pop", B.combo - 1); gas(7); }, i * 70)); buzz(14); if (kill.length > 1) plus(`同文 ×${kill.length}`);
  }
  function boss() {
    B.ph = "boss"; B.t = 0; B.lim = 11; const r = G.DEBATE_ROUNDS[B.w]; B.list.slice().forEach((c) => gone(c, "fade")); P.Snd.play("alert"); G.playSfxFile("glitch", { vol: .5 }); buzz(60); tip(B.w ? "" : "挑一句能回答問題的"); B.hero.pose("sit", "flat"); const d = document.createElement("div"); d.className = "boss"; d.innerHTML = `<small>${esc(r.who)}</small><b>${esc(r.claim.replace(/（同文.*$/, ""))}</b><div><u></u></div>`; $(".bt-f").append(d);
    const box = $(".pz-act"); box.innerHTML = ""; r.options.map((o, i) => [o, i]).sort(() => Math.random() - .5).forEach(([[ev, label, ok]], i) => {
      const b = document.createElement("button"); b.className = "ans ev"; b.dataset.ok = ok ? 1 : 0; b.style.animationDelay = i * .08 + "s"; b.textContent = label.replace(/^出示[^：]*：/, "").replace(/^「|」$/g, "");
      b.onclick = () => { if (B.ph !== "boss") return; if (ok) { b.classList.add("yes"); beat(d, r, ev); } else { b.disabled = true; b.classList.add("no"); hurt(14); if (B) tip(r.lose.split(/[。——]/)[0]); } }; box.append(b);
    });
  }
  function beat(d, r, ev) {
    B.ph = "beat"; B.t = 0; word(r.word); d.classList.add("dead"); $(".pz-act").innerHTML = ""; tip(""); P.Snd.play("win"); G.playSfxFile("quest", { vol: .6 }); buzz([40, 40, 80]); B.shake = .1; B.R = .3; Toy.U.uGlow.value = 1.2; P.FX.burst(SEAT[0], 1.9, SEAT[1] + .6, 70, 5); P.FX.glow(SEAT[0], 1.3, SEAT[1] + .5, 18); B.hero.pose("cheer", "happy"); B.hero.hop(1.2); if (ev && !G.trial) G.gainEvidence(ev);
    const k = team()[B.w], s = SPOT[B.w]; if (Toy.glb[k]) { const a = put(k, SEAT[0] + s[0], 0, SEAT[1] + s[1], -s[0] * .1); a.pop = .01; a.pose("cheer", "happy"); a.hop(1.2); B.mates.push(a); }
    B.w++; B.gas = 0; B.hp = Math.min(100, B.hp + 14); hpBar(); dots(); setTimeout(() => { if (!B || B.kind !== "spam") return; d.remove(); if (B.w >= WAVES.length) return spamWin(); B.hero.pose("sit", B.w > 2 ? "glad" : "normal"); B.mates.forEach((a) => a.pose("stand", "glad")); word(""); spamGo(); }, 2100);
  }
  function spamWin() {
    B.ph = "win"; B.t = 0; P.Snd.level(3); word("條文呢？"); B.hero.pose("cheer", "happy"); B.mates.forEach((a) => a.pose("cheer", "happy")); P.FX.burst(SEAT[0], 2.2, SEAT[1] + .8, 90, 6); G.voice("story-b04b-hero.mp3", "hero");
    const r = B.hp >= 70 && B.bad <= 4 ? "S" : B.hp >= 35 ? "A" : "B"; setTimeout(() => B && finish(r, "大家一起問！", [`擋下 ${B.pop} 則洗版・最高 ${B.max} 連擊`, `${B.real} 位同事的留言留了下來`], () => start("spam")), 2300);
  }
  function lose() { B.ph = "lose"; B.list.slice().forEach((c) => gone(c, "fade")); $(".bt-f").innerHTML = ""; $(".pz-act").innerHTML = ""; tip(""); P.Snd.play("lose"); P.Snd.level(0); B.hero.pose("worry", "worry"); const w = B.w; card("<h3>被洗掉了</h3><p>問題還在，只是暫時看不到。看清楚誰是同事、誰是同一句話。</p>", [[`從第 ${w + 1} 波再來`, () => { start("spam"); closeCard(); B.w = w; for (let i = 0; i < w; i++) { const k = team()[i], s = SPOT[i]; if (Toy.glb[k]) { const a = put(k, SEAT[0] + s[0], 0, SEAT[1] + s[1], -s[0] * .1); a.pose("stand", "glad"); B.mates.push(a); } } dots(); spamGo(); }, "go"], ["先離開", quit]]); }
  function spamTick(dt, t) {
    const U = Toy.U; U.uWorld.value = 0; U.uC.value.set(SEAT[0], 0, SEAT[1] + .4); U.uCool.value += (.85 - U.uCool.value) * Math.min(1, dt * 3); const base = 1.3 + B.w * .75; if (B.R != null) { B.R += dt * 8; U.uGlow.value = Math.max(0, U.uGlow.value - dt * .7); if (B.R > 14) B.R = null; } U.uR.value = B.R != null ? Math.max(base, B.R) : B.ph === "win" ? 20 : base; G.scene.background = B.sky; view();
    B.hero.update(dt, t); for (const a of B.mates) { if (a.pop) { a.pop = Math.min(1, a.pop + dt * 4); a.toy.root.scale.setScalar(1 - Math.pow(1 - a.pop, 3)); if (a.pop === 1) a.pop = 0; } a.update(dt, t); }
    if (B.ph === "fall") {
      B.sp -= dt; if (B.sp < 0) { fall(); B.sp = WAVES[B.w].sp * rnd(.8, 1.2) * (B.same && B.same.n ? .5 : 1); }
      const Y = hitY(); for (const c of B.list.slice()) { c.y += c.v * dt; c.e.style.transform = `translate(-50%,${c.y}px)`; if (c.y > Y) { if (c.real) { gone(c, "join"); B.real++; gas(15); B.hp = Math.min(100, B.hp + 3); hpBar(); P.Snd.play("truth", B.real % 3); B.hero.hop(.6); B.hero.face("glad", 1); P.FX.glow(SEAT[0], 1.6, SEAT[1] + .5, 6); } else { gone(c, "bonk"); hurt(c.long ? 16 : 9); if (!B || B.ph !== "fall") break; } } }
    } else if (B.ph === "boss") { B.lim -= dt; const u = $(".boss u"); if (u) u.style.width = Math.max(0, B.lim / 11 * 100) + "%"; if (B.lim <= 0) { B.lim = 11; hurt(12, "愣住了，他又多貼了一篇"); } }
  }

  /* ================= 夜班衝刺 ================= */
  const Z = RUN.lanes, TOTAL = RUN.leg * LEGS.length, X0 = -20;
  function runInit() {
    const W = window.WGWorld.chunks; B.chunks = Object.keys(W).map((k) => ({ g: W[k].g, m: W[k].m, c: { home: -34, office: -17, studio: 17, plaza: 34, st_a: -33.8, st_b: -13.8, st_c: 8.2, st_d: 31.8 }[k] || 0, k })); B.chunks.push({ g: Toy.room.root, c: 0, k: "cafe" }); B.chunks.forEach((c) => B.rooms.add(c.g)); if (Toy.room.out) Toy.room.out.visible = false; solo();
    Object.assign(B, { x: 0, lane: 1, z: Z[1], y: 0, vy: 0, leg: 0, spd: 0, time: RUN.time, got: 0, hits: 0, inv: 0, boost: 0, objs: [], gen: 16, sky: new T.Color("#141d45"), perfect: 0, old: [] }); B.run = runner(0); B.next = waiter(1); Toy.tint(0xd2cfe2);
    $(".pz-time i").textContent = "截止"; legs(); runCam(true); place();
    card(`<div class="who">${face("hero")}<div><h3>夜班衝刺</h3><p>夜班下班時間不一樣，委託書要一個傳一個，趕在截止前送到。</p></div></div><ul class="hw"><li><b>左右滑</b>換線，<b>往上滑</b>跳過矮的路障</li><li>沿路把散落的<b>委託書</b>撿回來</li><li>靠近下一棒時，圈圈合起來就<b>點</b></li></ul>`, [["起跑", () => { closeCard(); B.ph = "run"; B.t = 0; P.Snd.level(2); tip(LEGS[0].tip, "hand"); pad(); }, "go"]], "low");
  }
  function runner(i) { const a = put(LEGS[i].k, X0, 0, Z[1], Math.PI / 2); a.pose("stand", "normal"); const s = Toy.glb.sheet.clone(true); s.traverse((m) => { if (m.isMesh) m.material = Toy.toyMat("toy"); }); s.scale.setScalar(.8); s.position.set(.08, -.30, .06); s.rotation.set(Math.PI * .5, 0, 0); a.toy.b.foreR.add(s); a.sheet = s; return a; }
  function waiter(i) { if (i >= LEGS.length) { const a = put("an", X0 + TOTAL + 1.6, 0, Z[0], -Math.PI / 2), b = put("mei", X0 + TOTAL + 1.6, 0, Z[2], -Math.PI / 2); a.pose("cheer", "happy"); b.pose("cheer", "happy"); B.old.push(b); return a; } const a = put(LEGS[i].k, X0 + RUN.leg * i, 0, Z[1], -Math.PI / 2); a.pose("cheer", LEGS[i].k === "hao" ? "sleepy" : "glad"); return a; }
  function legs() { $(".bt-sub").innerHTML = `<div class="rl">${LEGS.map((l, i) => `<span class="${i < B.leg ? "on" : i === B.leg ? "now" : ""}">${face(l.k)}</span>`).join("<i></i>")}<i></i><span class="end">到</span></div><div class="gt">委託書 <b>${B.got}</b> 份</div>`; }
  function pad() { $(".pz-act").innerHTML = '<div class="pad"><button data-m="l" aria-label="往左">◀</button><button data-m="u">跳</button><button data-m="r" aria-label="往右">▶</button></div>'; root.querySelectorAll(".pad button").forEach((b) => b.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); move(b.dataset.m); })); }
  function move(m) { if (!B || B.kind !== "run" || B.ph !== "run") return; if (B.pass && !B.pass.done) { baton(); return; } if (m === "l") B.lane = Math.max(0, B.lane - 1); else if (m === "r") B.lane = Math.min(2, B.lane + 1); else if (B.y <= .01) { B.vy = 6.2; P.Snd.play("tick"); B.run.hop(.6); } buzz(8); }
  function obj(name, x, lane, o) { const g = Toy.glb[name].clone(true); g.traverse((m) => { if (m.isMesh) m.material = Toy.toyMat("toy"); }); g.position.set(X0 + x, o && o.y || .04, Z[lane]); if (o && o.ry) g.rotation.y = o.ry; G.scene.add(g); B.extra.add(g); const q = Object.assign({ g, name, x, lane, h: 9, r: .45 }, o); B.objs.push(q); return q; }
  /* 每一排至少留一條可以過的線，委託書就排在那條線上 */
  function gen() {
    const i = Math.min(LEGS.length - 1, B.gen / RUN.leg | 0), end = (i + 1) * RUN.leg, x = B.gen; B.gen += RUN.gap[i] * rnd(.92, 1.12); if (end - x < 9 || x - i * RUN.leg < 5) return; const free = Math.random() * 3 | 0, two = Math.random() < .3 + i * .1, hi = ["boxes", "scooter"], lo = ["cone", "barrier"];
    if (i > 1 && Math.random() < .16) { const l = free === 0 ? 1.5 : .5; const g = obj("bus", x + 20, 0, { r: 3.5, wide: 1, mv: -5, h: 9 }); g.g.position.z = l === 1.5 ? 12.38 : 11.42; g.g.scale.setScalar(.72); g.g.rotation.y = Math.PI; g.z0 = g.g.position.z; line(x, free, 6); return; }
    const jump = Math.random() < .34; [0, 1, 2].forEach((l) => { if (l === free) { if (jump) obj(pick(lo), x, l, { h: .62, r: .3 }); return; } if (two || l === (free + 1) % 3) obj(Math.random() < .55 ? pick(hi) : pick(lo), x + rnd(-.3, .3), l, {}); }); B.objs.slice(-3).forEach((o) => { if (o.name === "cone" || o.name === "barrier") { o.h = .62; o.r = .3; } if (o.name === "scooter") { o.g.rotation.y = Math.PI / 2; o.r = .7; } }); line(x, free, 5, jump);
  }
  function line(x, l, n, jump) { for (let k = 0; k < n; k++) { const u = k - (n - 1) / 2; const o = obj("sheet", x + u * 1.05, l, { sheet: 1, r: .5 }); o.g.scale.setScalar(.92); o.y0 = .55 + (jump ? Math.max(0, 1.25 - u * u * .55) : 0); o.g.position.y = o.y0; } }
  function baton() {   // 接棒：越準加速越久
    const p = B.pass, d = p.at - B.x; p.done = 1; const ok = d < 1.5; if (ok) { B.perfect++; B.boost = 2.2; B.got += 3; plus("完美接棒 +3 份"); P.Snd.play("truth", 2); word("接！"); } else { B.boost = .6; plus("接到了"); P.Snd.play("ok"); } buzz([20, 30, 40]);
  }
  function swap() {
    const L = LEGS[B.leg + 1], prev = B.run; if (!B.pass.done) { B.slow = .8; tip("下次在圈圈合起來時點一下"); } prev.run = null; prev.pose("cheer", "happy"); prev.sheet.visible = false; prev.toy.root.position.z = Z[B.lane === 0 ? 2 : 0]; B.old.push(prev); drop(B.next.toy.root); B.leg++; B.run = runner(B.leg); if (L.time) { B.time += L.time; plus("+6 秒"); } if (L.shield) B.shield = 1; else B.shield = 0; B.next = waiter(B.leg + 1); B.pass = null; $(".bt-ring")?.remove(); P.FX.burst(B.run.toy.root.position.x + X0 * 0 + 0, 1.4, B.z, 24, 4); legs(); P.Snd.level(Math.min(3, 1 + B.leg)); if (!prev.miss) tip(L.tip, "hand"); setTimeout(() => B && B.kind === "run" && tip(""), 3200);
  }
  function crash(o) { if (B.inv > 0) return; if (B.shield) { B.shield = 0; plus("志豪撐住了"); P.Snd.play("ok"); B.inv = 1; o.hit = 1; knock(o); return; } B.hits++; B.inv = 1.3; B.stun = .55; B.boost = 0; const n = Math.min(B.got, 3); B.got -= n; legs(); plus(n ? `掉了 ${n} 份` : "撞到了", true); combo(false); B.shake = .14; B.run.hop(1.2); B.run.face("shock", .8); P.Snd.play("bad"); G.playSfxFile("thud", { vol: .6 }); buzz([50, 30, 50]); P.FX.burst(X0 + B.x, 1.2, B.z, 14, 3.5); knock(o); }
  function knock(o) { if (!o.wide) { o.fly = 1; o.vx = 5; o.vy = 4; o.vr = rnd(-6, 6); } }
  function runCam(now) { const w = innerWidth > innerHeight, x = X0 + B.x; B.want.p.set(x - (w ? 4.6 : 5.3), w ? 2.9 : 3.7, 11.9 + (B.z - 11.9) * .55); B.want.l.set(x + 4.2, w ? .9 : .55, 11.9 + (B.z - 11.9) * .7); if (now) { B.cam.p.copy(B.want.p); B.cam.l.copy(B.want.l); } }
  function place() { const x = X0 + B.x; for (const c of B.chunks) { c.g.position.x = c.k === "back" ? x : Math.round((x + 16 - c.c) / RUN.tile) * RUN.tile; const d = c.g.position.x + c.c - x; c.g.visible = c.k === "back" || (d > -22 && d < 58); } }
  function streetLights() { const x = X0 + B.x, W = window.WGWorld, q = []; for (const [a, z] of W.POSTS) q.push([a + Math.round((x + 8 - a) / RUN.tile) * RUN.tile, 2.6, z, 6.4]); q.sort((a, b) => Math.abs(a[0] - x - 6) - Math.abs(b[0] - x - 6)); const S = Toy.U.uS.value; S[0].set(x + 1.5, 1.2, B.z, 6.5); for (let i = 1; i < 10; i++) S[i].set(...q[i - 1]); Toy.U.uSn.value = 10; }
  function runWin() {
    B.ph = "win"; B.t = 0; P.Snd.level(3); P.Snd.play("win"); word("準時送到！"); $(".pz-act").innerHTML = ""; tip(""); B.run.run = null; B.run.pose("cheer", "happy"); P.FX.burst(X0 + B.x + 1, 2, B.z, 100, 6); buzz([40, 40, 90]); const r = B.hits <= 2 && B.time > 5 ? "S" : B.hits <= 6 && B.time > 2 ? "A" : "B"; setTimeout(() => B && finish(r, "準時送到！", [`撿回 ${B.got} 份委託書・剩 ${B.time.toFixed(1)} 秒`, `完美接棒 ${B.perfect} 次・撞到 ${B.hits} 次`], () => start("run")), 2200);
  }
  function runLose() { B.ph = "lose"; $(".pz-act").innerHTML = ""; $(".bt-ring")?.remove(); tip(""); P.Snd.play("lose"); P.Snd.level(0); B.run.run = null; B.run.pose("worry", "worry"); card(`<h3>截止了</h3><p>差 ${Math.max(1, Math.round(TOTAL - B.x))} 公尺。少撞一點、接棒準一點，就趕得上。</p>`, [["再跑一次", () => start("run"), "go"], ["先離開", quit]]); }
  function runTick(dt, t) {
    const U = Toy.U; U.uWorld.value = 1; U.uCool.value = 0; U.uR.value = 999; U.uN.value = 0; U.uGlow.value = 0; U.uT.value.set(.30, .34, .60); U.uCut.value = 1; U.uIn.value = 0; G.scene.background = B.sky; if (Toy.room.out) Toy.room.out.visible = false;
    if (B.ph === "run") {
      const L = LEGS[B.leg]; let v = L.v * (B.boost > 0 ? 1.45 : 1) * (B.stun > 0 ? .25 : 1) * (B.slow > 0 ? .55 : 1); B.spd += (v - B.spd) * Math.min(1, dt * 6); B.x += B.spd * dt; for (const k of ["boost", "stun", "slow", "inv"]) if (B[k] > 0) B[k] -= dt;
      B.time -= dt; if (B.time < 10 && Math.ceil(B.time) !== B.beep) { B.beep = Math.ceil(B.time); P.Snd.play("tick"); } $(".pz-time u").style.transform = `scaleX(${clamp(B.time / RUN.time, 0, 1)})`; $(".pz-time b").textContent = Math.ceil(B.time); $(".pz-time").classList.toggle("low", B.time < 10);
      B.z += (Z[B.lane] - B.z) * (1 - Math.exp(-dt * 13)); B.vy -= 17 * dt; B.y = Math.max(0, B.y + B.vy * dt); if (B.y === 0 && B.vy < 0) B.vy = 0; while (B.gen < Math.min(TOTAL, B.x + 46)) gen();
      const st = Math.floor(B.x / 1.15); if (st !== B.st && B.y === 0) { B.st = st; G.playSfxFile("footstep", { vol: .22, rate: 1.15 }); }
      for (const o of B.objs.slice()) {
        if (o.mv && o.x - B.x < 34) { o.x += o.mv * dt; o.g.position.x = X0 + o.x; } if (o.fly) { o.g.position.x += o.vx * dt; o.g.position.y += o.vy * dt; o.vy -= 12 * dt; o.g.rotation.z += o.vr * dt; if (o.g.position.y < -1.5) { drop(o.g); B.objs.splice(B.objs.indexOf(o), 1); } continue; }
        const dx = o.x - B.x; if (dx < -7) { drop(o.g); B.objs.splice(B.objs.indexOf(o), 1); continue; }
        if (o.sheet) { o.g.rotation.y = t * 3 + o.x; o.g.position.y = o.y0 + Math.sin(t * 4 + o.x) * .05; if (Math.abs(dx) < .55 && Math.abs(o.g.position.z - B.z) < (L.magnet ? 1.3 : .55) && Math.abs(o.y0 - .55 - B.y) < .95) { drop(o.g); B.objs.splice(B.objs.indexOf(o), 1); B.got++; combo(true); P.Snd.play("pop", (B.got - 1) % 9); P.FX.glow(X0 + o.x, o.y0 + .4, o.g.position.z, 1); const g = $(".gt b"); if (g) g.textContent = B.got; } }
        else if (!o.hit && Math.abs(dx) < o.r + .22 && Math.abs((o.z0 != null ? o.z0 : Z[o.lane]) - B.z) < (o.wide ? 1.12 : .56) && B.y < o.h - .12) { o.hit = 1; crash(o); }
      }
      // 接棒
      const at = (B.leg + 1) * RUN.leg, d = at - B.x; if (B.leg < LEGS.length - 1) { if (d < 7.5 && !B.pass) { B.pass = { at }; B.lane = 1; const r = document.createElement("div"); r.className = "bt-ring"; r.innerHTML = "<i></i><b>接棒！</b>"; $(".bt-f").append(r); tip("圈圈合起來就點", "hand"); } if (B.pass && !B.pass.done) $(".bt-ring i").style.transform = `scale(${1 + clamp((d - .7) / 6.8, 0, 1) * 1.7})`; else if (B.pass) $(".bt-ring")?.classList.add("ok"); if (d < .5) swap(); } else if (d < .3) { runWin(); }
      if (B.ph === "run" && B.time <= 0) { B.time = 0; runLose(); }
    }
    const r = B.run, sp = B.ph === "run" ? B.spd : 0; r.toy.root.position.set(X0 + B.x, B.y, B.z); r.shadow.position.y = .06 - B.y; r.run = B.ph === "run" ? B.x * 2.75 : null; r.lean = (Z[B.lane] - B.z) * .22; r.toy.root.visible = !(B.inv > 0 && B.ph === "run" && Math.sin(t * 38) > .5); r.update(dt, t); if (B.next) B.next.update(dt, t); for (const a of B.old) { a.update(dt, t); }
    if (B.boost > 0 && Math.random() < dt * 22) P.FX.glow(X0 + B.x - .5, 1, B.z, 1); place(); streetLights(); U.uP.value.set(X0 + B.x, 1.3, B.z); runCam();
  }

  /* ---------- 每一格 ---------- */
  function update(dt, t) {
    if (!B) return; B.t += dt; P.Snd.tick(); solo(); G.camera.position.copy(B.cam.p); G.camera.lookAt(B.cam.l); G.camera.updateMatrixWorld(); (B.kind === "spam" ? spamTick : B.kind === "run" ? runTick : KIND[B.kind].tick)(dt, t); if (!B) return;
    const k = B.kind === "run" ? 1 - Math.exp(-dt * 16) : 1 - Math.exp(-dt * 4); if (B.kind === "run") { B.cam.p.x = B.want.p.x; B.cam.l.x = B.want.l.x; } B.cam.p.lerp(B.want.p, k); B.cam.l.lerp(B.want.l, k); B.shake = Math.max(0, B.shake - dt * .3); G.camera.position.copy(B.cam.p); if (B.shake && !G.settings.reduceMotion) { G.camera.position.y += (Math.random() - .5) * B.shake; G.camera.position.z += (Math.random() - .5) * B.shake; } G.camera.lookAt(B.cam.l);
  }

  window.WGBattle = {
    get active() { return !!B; }, get B() { return B; }, start, update, quit, move, add: (k, m) => { KIND[k] = m; }, LEGS, RUN, WAVES,
    init(g) {
      G = g; T = g.three; P = window.WGPlay; Toy = window.WGToy; root = document.createElement("div"); root.id = "bt"; root.innerHTML = HTML; document.getElementById("app").append(root); $(".pz-x").onclick = quit; try { best = JSON.parse(localStorage.getItem("wg-battle") || "{}"); } catch (e) {}
      for (const n of ["cone", "barrier", "boxes", "scooter", "sheet"]) Toy.setsReady.then(() => Toy.load(n)).catch(() => {});
      let sx = 0, sy = 0, on = false; const f = $(".bt-f"); f.addEventListener("pointerdown", (e) => { if (B && KIND[B.kind]) { e.preventDefault(); KIND[B.kind].press(e.clientX, e.clientY); return; } if (!B || B.kind !== "run") return; sx = e.clientX; sy = e.clientY; on = true; if (B.pass && !B.pass.done) { on = false; baton(); } });
      const mv = (e) => { if (!on) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 34 || dy < -34) { on = false; move(dy < -34 && Math.abs(dy) > Math.abs(dx) ? "u" : dx < 0 ? "l" : "r"); } }; f.addEventListener("pointermove", mv); f.addEventListener("pointerup", () => { on = false; });
      addEventListener("keydown", (e) => { if (B && KIND[B.kind] && !e.repeat && (e.key === " " || e.key === "Enter") && !$(".pz-card.on")) { e.preventDefault(); KIND[B.kind].press(); return; } const k = { ArrowLeft: "l", a: "l", ArrowRight: "r", d: "r", ArrowUp: "u", w: "u", " ": "u" }[e.key]; if (B && k) { e.preventDefault(); move(k); } });
      for (const k in KIND) KIND[k].boot(g);
      for (const [id, k] of [["btn-spam", "spam"], ["btn-run", "run"], ["btn-end", "end"]]) { const b = document.getElementById(id); if (!b) continue; Promise.all([Toy.setsReady]).then(() => { const w = setInterval(() => { if (window.WGWorld.ready && Toy.glb.sheet) { clearInterval(w); b.disabled = false; b.querySelector("em").textContent = best[k] ? "最佳 " + best[k] : "開始"; } }, 400); }); if (k === "end") { let seen = "[]"; try { seen = localStorage.getItem("spark-endings") || "[]"; } catch (e) {} b.hidden = seen === "[]" && !window.__WG_PREVIEW; }   // 走完一次才出現，不提前劇透
        b.onclick = () => { document.getElementById("mini-games").classList.remove("on"); window.WGOpen.stop(); G.enterTrial(); start(k); }; }
    }
  };
})();
