/* 微光成炬：探索世界。新場景、鏡頭挖洞、24 盞小燈。
   改小燈的位置、台詞、獎勵：改 LAMPS。角度與任務位置沿用 game.js 的座標。 */
(function () {
  "use strict";
  const CHUNKS = { home: [-34, 0], office: [-17, 0], studio: [17, 0], plaza: [34, 0], st_a: [-34, 14], st_b: [-14, 14], st_c: [8, 14], st_d: [32, 14], back: [0, 0] };
  const ZONES = { home: "員工宿舍", cafe: "員工餐廳", office: "辦公室", studio: "行動工作室", plaza: "廣場", street: "商店街" };
  // [區, x, z, 誰, 台詞, 原錄音, 獎勵]
  const LAMPS = [
    ["home", -36.3, -3.2, "hero", "我們忍的，到底換來什麼啊？", "story-b01-hero.mp3", "coffee"],
    ["home", -40.9, .9, "cm", "發文前，先想三遍。", "inner-cm-1.mp3", "egg"],
    ["home", -30.6, 6.2, "hero", "我只是問條文在哪欸。這樣也不行喔？", "story-b03-hero2.mp3", "onigiri"],
    ["cafe", -4.9, 1.0, "an", "條文到底什麼時候公布……", "inner-an-0.mp3", "tea"],
    ["cafe", 5.0, -4.5, "mei", "大家最近都吃得好快。", "inner-mei-0.mp3", "onigiri"],
    ["cafe", 5.4, 6.8, "hao", "我只是想看一眼簽了什麼。", "inner-hao-3.mp3", "coffee"],
    ["office", -23.7, 2.2, "lin", "新聞又在亂寫了。", "inner-lin-0.mp3", "egg"],
    ["office", -14.7, -6.9, "zhou", "專案節點還是要顧。", "inner-zhou-0.mp3", "coffee"],
    ["office", -19.3, 4.4, "cm", "公式攤開來講，才有辦法判斷。", "inner-cm-0.mp3", "tea"],
    ["office", -10.2, 3.6, "cm", "不要一次性，要公式透明。", "inner-cm-2.mp3", "onigiri"],
    ["studio", 17.2, -6.6, "yun", "他只是怕被丟下而已。", "inner-yun-0.mp3", "tea"],
    ["studio", 23.8, 2, "tychair", "程序先查清楚，話才說得穩。", "inner-tychair-0.mp3", "egg"],
    ["studio", 10.2, 1.2, "tychair", "一題一題回答，不要躲。", "inner-tychair-1.mp3", "coffee"],
    ["plaza", 26.7, -3.4, "wu", "慢慢走，安全第一。", "inner-wu-1.mp3", "egg"],
    ["plaza", 41.6, .8, "chair", "近日會說明，先不要急。", "inner-chair-0.mp3", "onigiri"],
    ["plaza", 36.3, -6.4, "an", "近日到底是哪一日……", "inner-an-4.mp3", "tea"],
    ["plaza", 34, 5.6, "reporter", "等一下先問條文公開時間。", "inner-reporter-0.mp3", "coffee"],
    ["street", -36.2, 16, "auntie", "先吃飽，才有力氣講話。", "inner-auntie-0.mp3", "egg"],
    ["street", -42.3, 11.8, "auntie", "豆漿要不要加蛋？", "inner-auntie-1.mp3", "onigiri"],
    ["street", -31.5, 17.5, "cf", "你有看到那篇嗎？留言超誇張。", "inner-cf-0.mp3", "tea"],
    ["street", 1.2, 15.2, "clerk", "夜班的人都這時間來買咖啡。", "inner-clerk-0.mp3", "coffee"],
    ["street", 19.6, 14.4, "clerk", "那張海報，貼歪了啦。", "inner-clerk-1.mp3", "egg"],
    ["street", 29.9, 14, "cf", "交通車快到了，用跑的。", "inner-crossing-0.mp3", "onigiri"],
    ["street", 42.4, 11.6, "cm", "我也想去，可是排班……", "inner-crossing-1.mp3", "tea"]
  ];
  // 晚上會亮的燈：路燈（半徑 5.5）和室內燈（半徑 11）
  const POSTS = [[28.3,6.9],[39.7,6.9],[30,-5.2],[38.2,-5.2],[-31.5,15.2],[-37.5,9.9],[-30.2,9.9],[-25.2,9.9],[-42.6,13.75],[-34.6,13.75],[-23,9.9],[-14.6,9.9],[-5.4,9.9],[4.2,9.9],[9.2,9.9],[17.2,9.9],[23.6,9.9],[37.2,9.9]], ROOMS = [[-37, -2], [-31, -2], [-34, 5], [-21, -3], [-13, -3], [-17, 4], [-4, -3], [4, -3], [0, 4], [13, -3], [21, -3], [17, 4], [0, 16], [-38, 15.6], [40.2, 10], [13.9, 9.4]];
  const ITEM = { coffee: "咖啡", onigiri: "御飯糰", egg: "茶葉蛋", tea: "珍奶" }, COOL = .56, NEAR = 1.35;
  let G, T, Toy, P, U, ready = false, bus, el = {}, lamps = [], waiting, ring = null, hudKey = "";
  const chunks = {}, $ = (q) => document.querySelector(q);
  const saved = () => { const f = G.state.fun || (G.state.fun = {}); return f.lamps || (f.lamps = []); };
  const names = { hero: "你", clerk: "店員小琪", auntie: "早餐店阿姨", reporter: "記者", cf: "路過的同事", cm: "路過的同事" };
  const nameOf = (k) => names[k] || (G.NPCS.find((n) => n.id === k) || {}).name || "同事";

  async function load() {
    const D = "assets/models/", tl = new T.TextureLoader();
    const one = async (k) => { const [g, t] = await Promise.all([Toy.load("w_" + k), tl.loadAsync(D + "w_" + k + "_near.webp")]); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = Toy.spark(new T.MeshBasicMaterial({ map: t, toneMapped: false }), k !== "back"); g.traverse((q) => { if (q.isMesh) q.material = m; }); chunks[k] = { g, m, full: m.userData.full }; };
    const col = fetch(D + "colliders.json").then((r) => r.json());
    await Promise.all([...Object.keys(CHUNKS).map(one), Toy.load("bus"), Toy.load("lantern")]); swap(await col);
  }
  /* 換掉舊世界：舊物件整批拿掉，碰撞改用新模型輸出的表 */
  function swap(col) {
    const figs = new Set([...G.figures.values()].map((f) => f.group)), keep = new Set([...G.keep, ...G.spotRings, ...G.guideDots, G.marker, Toy.room.root, ...Object.values(Toy.sets)]);
    for (const c of G.scene.children.slice()) { if (keep.has(c) || figs.has(c) || c.userData.wg || P.FX.owns(c) || window.WGOpen.owns(c)) continue; if (c.isLight && !(c.isPointLight && c !== G.phoneLight)) continue; G.scene.remove(c); }
    const C = G.colliders, stay = C.filter((c) => c.owner || c.toy || c === G.busCollider); C.length = 0; C.push(...stay);
    for (const c of [[-7.7, 0, .36, 16.2], [7.7, 0, .36, 16.2], [0, -8, 15.6, .5], [0, -6.6, 11.1, 1.55], [-4.4, -1.5, 1.76, 1.76], [0, -1.5, 1.76, 1.76], [4.4, -1.5, 1.76, 1.76], [-2.2, 3.4, 1.76, 1.76], [2.2, 3.4, 1.76, 1.76]]) G.addCollider(...c);
    for (const k in col) for (const c of col[k]) G.addCollider(...c); G.addCollider(0, 19.4, 92, .8); G.addCollider(-43.8, 4, .4, 32); G.addCollider(43.9, 4, .4, 32); for (const q of [-1, 1]) { G.addCollider(q * 5.25, 8, 5, .4); G.addCollider(q * 8.5, 8.1, 1.4, .3); } G.addCollider(-25.5, 8.1, 1.4, .3); G.addCollider(25.5, 8.1, 1.2, .3); G.addCollider(43, 8.1, 1.4, .3);
    for (const [k, x, z, h] of [["reporter", -3.5, 9.55, .5], ["cameraman", -4.5, 9.35, .9]]) { const f = G.figures.get(k); if (!f) continue; f.group.position.set(x, 0, z); f.baseX = x; f.baseZ = z; f.heading = f.targetHeading = h; G.addCollider(x, z, .6, .6); }
    for (const k in chunks) { chunks[k].g.userData.wg = 1; G.scene.add(chunks[k].g); }
    const bm = Toy.toyMat("toy"); bus = Toy.glb.bus; bus.traverse((m) => { if (m.isMesh) m.material = bm; }); bus.userData.wg = 1; G.scene.add(bus);
    const gm = P.FX.s[0].s.material.map;
    LAMPS.forEach(([zone, x, z], i) => {
      const o = new T.Group(), body = Toy.glb.lantern.clone(true); body.traverse((m) => { if (m.isMesh) m.material = bm; }); body.scale.setScalar(1.15); o.add(body);
      const core = new T.Mesh(new T.CylinderGeometry(.17, .17, .42, 18), new T.MeshBasicMaterial({ color: "#5d6484", toneMapped: false, transparent: true, opacity: .92 })); core.position.y = .32; o.add(core);
      const sp = new T.Sprite(new T.SpriteMaterial({ map: gm, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false, opacity: .5 })); sp.position.y = .95; sp.scale.setScalar(.3); o.add(sp);
      o.position.set(x, .06, z); o.userData.wg = 1; G.scene.add(o); lamps.push({ i, zone, x, z, o, core, sp, on: 0, lit: false });
    });
    G.renderer.shadowMap.enabled = false; G.sun.castShadow = false;                 // 影子已經烤在貼圖裡
    G.clearPathCache?.(); P.Face.more(["yun", "tychair", "chair", "zhou", "clerk", "auntie", "reporter", "cf", "cm"]); ready = true; document.body.classList.add("w-ready"); $("#w-wait")?.classList.remove("on");
  }

  function light(l, quiet) {
    l.lit = true; l.core.material.color.set("#ffe9a0"); if (quiet) { l.on = 1; return; }
    const S = saved(), d = LAMPS[l.i]; S.push(l.i); l.on = .01; ring = { x: l.x, z: l.z, r: .2 }; P.FX.glow(l.x, .9, l.z, 14); P.FX.burst(l.x, .8, l.z, 22, 4); G.unlockAudio(); G.playSfxFile("quest", { vol: .35 }); P.Snd.blip(S.length); try { navigator.vibrate && navigator.vibrate([20, 40, 30]); } catch (e) {}
    G.stopInnerVoice(); setTimeout(() => G.voice(d[5], d[3]), 450); G.state.items[d[6]] = (G.state.items[d[6]] || 0) + 1;
    const mine = lamps.filter((q) => q.zone === l.zone), n = mine.filter((q) => q.lit).length, done = n === mine.length; let bonus = ""; if (done) { G.state.fun.lampBonus = (G.state.fun.lampBonus || 0) + 100; bonus = `<strong>${ZONES[l.zone]}全亮了！動員 +100</strong>`; setTimeout(() => { P.FX.burst(G.player.pos.x, 1.8, G.player.pos.z, 80, 6); G.playSfxFile("quest", { vol: .7 }); }, 700); }
    if (S.length === LAMPS.length) bonus = "<strong>24 盞都亮了。微光，成炬。</strong>";
    show(d, `${ZONES[l.zone]} ${n}／${mine.length}`, bonus); G.save(); G.refreshHud(); hud(true);
  }
  function show(d, where, bonus) {
    const u = P.Face.url[d[3]]; el.card.innerHTML = `${u ? `<img src="${u}" alt="">` : ""}<div><small>${nameOf(d[3])}・${where}</small><b>「${d[4]}」</b><em>＋${ITEM[d[6]]}</em>${bonus}</div>`; el.card.classList.remove("on"); void el.card.offsetWidth; el.card.classList.add("on"); clearTimeout(show.t); show.t = setTimeout(() => el.card.classList.remove("on"), bonus ? 6500 : 4800);
  }
  function sync() {   // 換存檔時把燈的狀態對齊
    const S = saved(); lamps.forEach((l) => { const on = S.includes(l.i); if (on !== l.lit) { l.lit = on; l.on = on ? 1 : 0; l.core.material.color.set(on ? "#ffe9a0" : "#5d6484"); } });
  }
  const zoneAt = (x, z) => (z > 8.4 ? "street" : x < -25.5 ? "home" : x < -8.6 ? "office" : x < 8.6 ? "cafe" : x < 25.2 ? "studio" : "plaza");
  function hud(force) {
    if (!el.chip) return; const z = zoneAt(G.player.pos.x, G.player.pos.z), m = lamps.filter((l) => l.zone === z), n = m.filter((l) => l.lit).length, all = lamps.filter((l) => l.lit).length, k = z + n + all; if (k === hudKey && !force) return; hudKey = k;
    el.chip.innerHTML = `<i class="${n === m.length ? "on" : ""}"></i>${ZONES[z]} ${n}／${m.length}<u>全部 ${all}／${lamps.length}</u>`;
  }
  function hint() {
    const p = G.player.pos, l = lamps.filter((q) => !q.lit).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; if (!l) return G.toast("24 盞小燈都亮了。", 2600);
    G.toast(`最近的小燈在${ZONES[l.zone]}，大約 ${Math.round(Math.hypot(l.x - p.x, l.z - p.z))} 公尺。發著小光點的就是。`, 3600); l.wink = 4;
  }

  function update(dt, t, dayF) {
    if (!ready) { const w = G && G.playing && !G.trial && !P.active; if (w !== waiting) { waiting = w; $("#w-wait")?.classList.toggle("on", !!w); } return; }
    const busy = P.active || window.WGOpen.active || window.WGBattle.active, on = G.playing && !busy; const p = G.player.pos; el.card.classList.toggle("hide", !on || G.modalOpen);
    U.uCut.value = on ? 1 : 0; U.uWorld.value = on ? 1 : 0; if (busy) return;
    for (const k in chunks) { const c = CHUNKS[k]; chunks[k].g.visible = k === "back" || Math.abs(c[0] - G.camera.position.x) < 27; }
    if (G.bus) { bus.visible = true; bus.position.set(G.bus.position.x, 0, 11.9); bus.rotation.y = G.bus.rotation.y; }
    if (!on) return;
    if (!update.tip && !G.modalOpen && (update.w = (update.w || 0) + dt) > 9) { update.tip = 1; let s = 0; try { s = localStorage.getItem("wg-lamp-tip"); localStorage.setItem("wg-lamp-tip", "1"); } catch (e) {} if (!s) G.toast("熄掉的小燈走近就會亮，裡面藏著一個人的心聲，還有道具。", 5200); }
    if (G.state.completed && !G.spots.some((s) => s.id === "lightUp")) G.spots.push({ id: "lightUp", label: "舉起手機燈（點燈結局）", x: 34, z: 2.4, r: 2.1 });
    if (update.st !== G.state) { update.st = G.state; sync(); hud(true); }
    // 鏡頭挖洞：看向主角的視線上，擋路的東西不畫
    U.uP.value.set(p.x, 1.25, p.z); const room = p.z < 7.9 && zoneAt(p.x, p.z) !== "plaza"; U.uIn.value = room && G.camera.position.z > 7.2 ? 1 : 0;
    const d = Math.min(1, dayF * 1.7), Sx = U.uS.value; U.uT.value.set(.30 + .70 * d, .36 + .64 * d, .62 + .38 * d); if (d < .98 && (update.s = (update.s || 0) - dt) < 0) { update.s = .5; const q = [...POSTS.map(([x, z]) => [x, 2.6, z, 5.6]), ...ROOMS.map(([x, z]) => [x, 2.8, z, 9])].sort((a, b) => Math.hypot(a[0] - p.x, a[2] - p.z) - Math.hypot(b[0] - p.x, b[2] - p.z)).slice(0, 10); q.forEach((v, i) => Sx[i].set(...v)); U.uSn.value = 10; } else if (d >= .98) U.uSn.value = 0;
    // 冷暖：點亮的燈把周圍的顏色帶回來
    U.uCool.value += (COOL - U.uCool.value) * Math.min(1, dt * 2); U.uNight.value = 0; U.uR.value = -1; U.uGlow.value = 0; U.uLr.value = 9.5; let all = true;
    if (ring) { ring.r += dt * 9; U.uC.value.set(ring.x, 0, ring.z); U.uR.value = 0; U.uRing.value = ring.r; U.uGlow.value = Math.max(0, 1 - ring.r / 12); if (ring.r > 12) ring = null; }
    const L = lamps.filter((l) => l.lit).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z)); let n = 0; for (const l of L) { if (n >= 12) break; U.uL.value[n++].set(l.x, .6, l.z, l.on); } U.uN.value = n;
    const Z = {}; for (const l of lamps) Z[l.zone] = (Z[l.zone] ?? true) && l.lit; for (const k in chunks) { const z = k.startsWith("st_") ? "street" : k; if (z !== "back") { const f = chunks[k].full; f.value += ((Z[z] ? 1 : 0) - f.value) * Math.min(1, dt * 1.5); all = all && Z[z]; } } chunks.back.full.value = L.length / lamps.length; for (const m of Toy.room.mats) if (m.userData.full) m.userData.full.value += ((Z.cafe ? 1 : 0) - m.userData.full.value) * Math.min(1, dt * 1.5);
    for (const l of lamps) { const q = Math.hypot(l.x - p.x, l.z - p.z); l.o.visible = q < 26; if (l.lit) { l.on = Math.min(1, l.on + dt * 1.6); l.sp.position.y = .34; l.sp.scale.setScalar(1.5 + Math.sin(t * 4 + l.i) * .08); l.sp.material.opacity = .85; } else { l.wink = Math.max(0, (l.wink || 0) - dt); const w = l.wink ? 1.8 : 1; l.sp.position.y = .85 + Math.sin(t * 2.4 + l.i) * .14; l.sp.position.x = Math.cos(t * 1.7 + l.i) * .12; l.sp.scale.setScalar((.34 + Math.sin(t * 5 + l.i) * .07) * w * (q < 12 ? 1.25 : 1)); l.sp.material.opacity = .95; if (q < NEAR && !G.modalOpen) light(l); } }
    P.FX.update(0, t); if ((update.h = (update.h || 0) - dt) < 0) { update.h = .4; hud(); }
  }

  window.WGWorld = {
    get ready() { return ready; }, POSTS, LAMPS, lamps, update, hint, chunks, zoneAt, light,
    init(g) {
      G = g; T = g.three; Toy = window.WGToy; P = window.WGPlay; U = Toy.U; const app = document.getElementById("app");
      const c = el.card = document.createElement("div"); c.id = "w-card"; app.append(c); const w = document.createElement("div"); w.id = "w-wait"; w.innerHTML = "<i></i><b>街上的人正在就位…</b>"; app.append(w);
      const chip = el.chip = document.createElement("button"); chip.id = "wg-lamp"; chip.onclick = hint; document.getElementById("wg-team").after(chip);
      Toy.setsReady.then(load).catch((e) => { console.warn("新場景載入失敗，沿用舊場景", e); ready = false; waiting = null; $("#w-wait")?.remove(); });
    },
    map(ctx, xy) { for (const l of lamps) { const [x, y] = xy(l.x, l.z); ctx.beginPath(); ctx.arc(x, y, l.lit ? 5 : 4, 0, 7); ctx.fillStyle = l.lit ? "#ffd45c" : "rgba(200,208,235,.65)"; ctx.fill(); ctx.strokeStyle = "#43283a"; ctx.lineWidth = 1.5; ctx.stroke(); } }
  };
})();
