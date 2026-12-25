/* 微光成炬：開場演出與首頁背景。
   點亮小光 → 工作室 → 辦公室 → 餐廳 → 夜晚廣場（燈一盞一盞亮、標題落下）→ 停在首頁。
   改字幕和節奏：改 SHOTS 與 CROWD。 */
(function () {
  "use strict";
  const SHOTS = [   // set 場景, d 秒數, cam/look 鏡頭起訖, cap 字幕, who 出場的人
    { set: "studio", d: 2.3, cam: [[-.7, 1.75, 5.0], [-1.0, 1.65, 4.2]], look: [[-1.2, 1.15, 1.2], [-1.2, 1.2, 1.2]], cap: "有些聲音，很小", dark: .955, who: [["zhe", -1.2, 1.2, 0, "hold", "worry", 1]] },
    { set: "office", d: 2.1, cam: [[-2.0, 1.75, 4.7], [-1.6, 1.68, 4.2]], look: [[-1.2, 1.15, 1.2], [-1.2, 1.2, 1.2]], cap: "一忙，就沒人聽見", dark: .95, who: [["lin", -1.2, 1.2, 0, "hold", "worry", 1]] },
    { set: "cafe", d: 2.3, cam: [[-.7, 2.35, 7.3], [-1.1, 2.2, 6.7]], look: [[-2.15, 1.0, 3], [-2.15, 1.05, 2.8]], cap: "直到有人坐下來，好好聽", dark: .90, who: [["an", -2.2, 1.78, 0, "hold", "glad", 1], ["hero", -2.2, 5.02, Math.PI, "hold", "glad", 1], ["hao", 2.2, 1.78, 0, "sit", "normal", 1]] }
  ];
  const CROWD = [["hero", -1.2, 1.7], ["an", -2.12, 1.15], ["hao", -.28, 1.15], ["mei", -2.62, .1], ["zhe", -1.67, -.05], ["wu", -.73, -.05], ["lin", .22, .1]];
  const NIGHT = "#363f60";
  let G, T, P, Toy, st = "off", t0 = 0, now = 0, shot = -1, room = null, actors = [], hid = new Set(), letters = [], logo, cam, want, dropN = 0, popN = 0, ui = true, ready = false, sky;
  const $ = (q) => document.querySelector(q), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (k) => k * k * (3 - 2 * k), out = (k) => 1 - Math.pow(1 - clamp(k, 0, 1), 3), V = (a) => new T.Vector3(...a);
  const wide = () => innerWidth > innerHeight;

  /* 手機燈：機身＋光暈 */
  let glowTex;
  function lamp(toy) {
    const g = new T.Group(), body = new T.Mesh(new T.BoxGeometry(.105, .19, .03), new T.MeshBasicMaterial({ color: "#2b2430", toneMapped: false })), led = new T.Mesh(new T.CircleGeometry(.03, 16), new T.MeshBasicMaterial({ color: "#fffbe0", toneMapped: false }));
    led.position.set(0, .05, .017); const sp = new T.Sprite(new T.SpriteMaterial({ map: glowTex, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); sp.position.set(0, .05, .06); sp.scale.setScalar(.001);
    g.add(body, led, sp); g.position.set(.07, -.25, .05); g.rotation.x = Math.PI; toy.b.foreR.add(g); return { g, sp, on: 0, to: 0 };
  }
  function actor(name, x, z, ry, pose, face, sit) {
    const toy = Toy.make(name); toy.root.position.set(x, 0, z); toy.root.rotation.y = ry; const sh = new T.Mesh(new T.CircleGeometry(.42, 24), new T.MeshBasicMaterial({ color: 0x0a0a20, transparent: true, opacity: .34, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .06; toy.root.add(sh);
    G.scene.add(toy.root); const a = new P.Actor(toy, !!sit); a.pose(pose, face); a.lamp = lamp(toy); a.lamp.g.visible = false; actors.push(a); return a;
  }
  /* 廣場夜景：星星、路燈 */
  const POST = [[-3.9, 1.9], [1.5, 2.7], [-3.9, -4], [1.5, -4.6]]; let nightG = null, posts = [];
  function nightSky() {
    nightG = new T.Group(); const N = 120, a = new Float32Array(N * 3); for (let i = 0; i < N; i++) { a[i * 3] = -30 + Math.random() * 60; a[i * 3 + 1] = 4.5 + Math.pow(Math.random(), .8) * 15; a[i * 3 + 2] = -17; }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(a, 3)); const s = new T.Points(g, new T.PointsMaterial({ map: glowTex, color: "#dfe6ff", size: .42, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); nightG.add(s);
    posts = POST.map(([x, z]) => { const p = new T.Sprite(new T.SpriteMaterial({ map: glowTex, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); p.position.set(x, 2.88, z); nightG.add(p); return { p, on: 0 }; }); nightG.visible = false; G.scene.add(nightG);
  }
  function clear() { for (const a of actors) { G.scene.remove(a.toy.root); a.toy.root.traverse((o) => o.skeleton && o.skeleton.dispose()); } actors = []; if (room && room !== Toy.room.root) room.visible = false; room = null; }
  function roomOf(k) { return k === "cafe" ? Toy.room.root : Toy.sets[k]; }
  function solo() { const ok = new Set(actors.map((a) => a.toy.root)); for (const c of G.scene.children) if (c.visible && !c.isLight && c !== room && c !== logo && c !== nightG && !ok.has(c) && !P.FX.owns(c)) { c.visible = false; hid.add(c); } if (room) room.visible = true; }

  function light(a, k) { a.lamp.g.visible = true; a.lamp.to = k == null ? 1 : k; }
  const lp = () => new T.Vector3();
  function lights(dt, t) {
    const L = Toy.U.uL.value; let n = 0;
    for (const a of actors) { const l = a.lamp; l.on += (l.to - l.on) * (1 - Math.exp(-dt * 7)); l.sp.scale.setScalar(Math.max(.001, l.on * (.62 + Math.sin(t * 5 + a.ph) * .04))); if (l.on > .02 && n < 7) { const p = lp(); l.g.getWorldPosition(p); L[n++].set(p.x, p.y, p.z + .15, l.on); } }
    nightG.visible = room === Toy.sets.plaza; if (nightG.visible) posts.forEach((q, i) => { q.on += ((popN > i + 2 ? 1 : 0) - q.on) * (1 - Math.exp(-dt * 5)); q.p.scale.setScalar(Math.max(.001, q.on * 1.7)); if (q.on > .02) L[n++].set(q.p.position.x, q.p.position.y - .3, q.p.position.z, q.on * .75); });
    Toy.U.uN.value = n;
  }

  /* ---------- 開場 ---------- */
  function setShot(i) {
    shot = i; clear(); const s = SHOTS[i]; room = roomOf(s.set); for (const w of s.who) actor(...w); t0 = now; caption(s.cap); Toy.tint(0xe4dcdc); P.Snd.level(i); setTimeout(() => { if (st === "film" && shot === i) { light(actors[0], .8); P.Snd.play("truth", i); P.FX.glow(s.who[0][1], 1.4, s.who[0][2] + .4, 3); } }, 520);
    if (i === 2) setTimeout(() => { if (st === "film" && shot === 2) { light(actors[1], .9); P.Snd.play("truth", 3); } }, 1150); fade();
  }
  function caption(x) { const c = $("#op-cap"); c.textContent = x || ""; c.classList.remove("go"); void c.offsetWidth; if (x) c.classList.add("go"); }
  function fade() { const f = $("#op-fade"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); }
  function crowd(all) {
    clear(); room = roomOf("plaza"); popN = 0; dropN = 0; Toy.tint(0xe9e0da); CROWD.forEach(([n, x, z], i) => { const a = actor(n, x, z, (-1.2 - x) * .16, i ? "stand" : "lamp", "glad", 0); a.pop = all || !i ? 1 : 0; a.toy.root.scale.setScalar(a.pop || .001); if (all) { a.pose("lamp", "glad"); light(a); popN = CROWD.length; } });
    letters.forEach((l) => { l.k = all ? 1 : 0; l.vis = !!all; l.o.visible = !!all; });
  }
  function film() { st = "film"; ui = false; $("#title-main").classList.add("hidden"); $("#op-skip").classList.add("on"); P.Snd.start(); setShot(0); }
  function finale() { st = "finale"; t0 = now; caption(""); crowd(false); light(actors[0]); P.Snd.play("truth", 0); cam.p.set(-1.2, 1.7, 5.0); cam.l.set(-1.2, 1.5, 1.7); fade(); }
  function toTitle() {
    if (st === "title") return; const from = st; st = "title"; t0 = now; caption(""); $("#op-skip").classList.remove("on"); $("#opening").classList.add("hidden"); if (from !== "finale" || popN < CROWD.length || dropN < 5) { crowd(true); layout(); cam.p.copy(want.p); cam.l.copy(want.l); }
    showUI(); try { localStorage.setItem("wg-seen-open", "1"); } catch (e) {}
  }
  function showUI() { ui = true; const m = $("#title-main"); m.classList.remove("hidden"); m.classList.remove("rise"); void m.offsetWidth; m.classList.add("rise"); layout(); }

  /* 首頁構圖：標題在上、人群在中、按鈕在下；橫式則按鈕在右 */
  function layout() {
    const w = wide(), asp = innerWidth / innerHeight, m = $("#title-main"), H = innerHeight, tan = Math.tan(34 * Math.PI / 180); let a = w ? .97 : .66; if (!w && !m.classList.contains("hidden")) a = clamp(m.getBoundingClientRect().top / H, .42, .8); layout.a = a;
    const feet = a - .03, D = w ? 5.6 : 6.1, cy = w ? 2.0 : 2.5, zf = CROWD[0][2], ang = Math.atan(cy / D) - Math.atan((feet - .5) * 2 * tan), fx = window.WGOpen.fx || (w ? .34 : .5), yaw = Math.atan((.5 - fx) * 2 * tan * asp);
    want.p.set(-1.2, cy, zf + D); want.l.set(-1.2 + Math.tan(yaw) * 5, cy - Math.tan(ang) * 5, zf + D - 5);
    // 立體字掛在鏡頭前面
    const Z = 5, vh = 2 * Z * tan, vw = vh * asp, rows = w || a < .5 ? 1 : 2, top = w ? .06 : clamp(64 / H, .05, .1), room2 = w ? .30 : a * .40, sz = Math.min(room2 * vh / rows / 1.02, (w ? vw * .60 : vw * .92) / (rows === 1 ? 4.5 : 2.35));
    letters.forEach((l, i) => { if (i > 3) return; const c = rows === 1 ? i : i % 2, r = rows === 1 ? 0 : i >> 1, n = rows === 1 ? 4 : 2; l.x = (fx - .5) * vw + (c - (n - 1) / 2) * sz * 1.1 + (rows === 2 ? (r ? .10 : -.10) * sz : 0); l.y = (.5 - top) * vh - sz * (.52 + r * 1.02); l.s = sz; l.rz = [.06, -.04, .03, -.05][i]; });
    const q = letters[3]; Object.assign(letters[4], { x: q.x + sz * .62, y: q.y + sz * .52, s: sz * .8, rz: -.12 }); letters.z = -Z;
  }
  function drop(dt, t) {
    letters.forEach((l, i) => { if (!l.vis) return; l.v += ((1 - l.k) * 210 - l.v * 13) * dt; l.k += l.v * dt; const k = l.k; l.o.visible = true; l.o.position.set(l.x, l.y + (1 - k) * 2.2 + Math.sin(t * 1.4 + i) * .012, letters.z); l.o.scale.setScalar(l.s * (i === 4 ? 1 + Math.sin(t * 7) * .05 : 1)); l.o.rotation.set((1 - k) * .8, Math.sin(t * .7 + i * .8) * .07, l.rz + (i === 4 ? Math.sin(t * 5) * .07 : 0)); });
  }

  /* ---------- 每一格 ---------- */
  let skew = 0;
  function update(dt, t) {
    if (window.WGOpen.pause) { skew += dt; dt = 0; } t -= skew; now = t; if (st === "off" || !G) return; if (P.active) { U0(); logo.visible = false; nightG.visible = false; actors.forEach((a) => { a.toy.root.visible = false; }); return; }
    logo.visible = true; actors.forEach((a) => { a.toy.root.visible = true; });
    const U = Toy.U, e = t - t0; U.uLr.value = 3.6; solo(); if (P.Snd.on) P.Snd.tick(); P.FX.update(dt, t); G.scene.background = sky;
    if (st === "wait" || st === "film") {
      const s = SHOTS[Math.max(0, shot)], k = ease(clamp(e / s.d, 0, 1)); cam.p.copy(V(s.cam[0])).lerp(V(s.cam[1]), k); cam.l.copy(V(s.look[0])).lerp(V(s.look[1]), k); U.uNight.value = s.dark; U.uR.value = -1; U.uCool.value = 1;
      if (st === "film" && e > s.d) shot < SHOTS.length - 1 ? setShot(shot + 1) : finale();
    } else {
      U.uC.value.set(-1.2, 0, 1.2); U.uCool.value = 1;
      if (st === "finale") {
        while (popN < CROWD.length && e > .55 + popN * .24) { const a = actors[popN]; if (popN) { a.pop = .01; a.born = 1; a.hop(1.2); } a.pose("lamp", "happy"); light(a); P.Snd.play("pop", popN + 1); P.Snd.level(Math.min(3, 1 + (popN >> 1))); P.FX.glow(CROWD[popN][1], 1.8, CROWD[popN][2] + .3, 3); popN++; }
        const at = [2.25, 2.42, 2.59, 2.78, 3.2]; while (dropN < 5 && e > at[dropN]) { const l = letters[dropN]; l.vis = true; l.k = 0; l.v = 0; if (dropN < 4) { G.playSfxFile("thud", { vol: .5, rate: .9 + dropN * .1 }); shake = .06; } if (dropN === 3) { P.Snd.play("win"); P.FX.burst(-1.2, 2.2, 1.8, 90, 5.5); U.uR.value = .3; U.uGlow.value = .7; ring = 1; } dropN++; }
        layout(); const k = 1 - Math.exp(-dt * (e < 1.9 ? 1.1 : 2.6)); cam.p.lerp(want.p, k); cam.l.lerp(want.l, k); if (e > 4.1) toTitle();
      } else { layout(); const k = 1 - Math.exp(-dt * 3); const sw = G.settings.reduceMotion ? 0 : Math.sin(t * .22) * .28; cam.p.lerp(lp().copy(want.p).add(new T.Vector3(sw, 0, 0)), k); cam.l.lerp(want.l, k); if (Math.random() < dt * 1.1) P.FX.glow(-1.2 + (Math.random() - .5) * 3, .9, 1.4, 1); }
      if (ring) { U.uR.value += dt * 7; U.uGlow.value = Math.max(0, U.uGlow.value - dt * .55); if (U.uR.value > 16) ring = 0; } else U.uR.value = -1;
      // 廣場整體跟著燈的數量變亮
      U.uNight.value = .99 - .055 * popN / CROWD.length;
    }
    for (const a of actors) { if (a.born) { a.pop = Math.min(1, a.pop + dt * 5); const b = out(a.pop); a.toy.root.scale.setScalar(b * (1 + .16 * Math.sin(b * Math.PI))); } a.update(dt, t); }
    lights(dt, t); drop(dt, t); shake = Math.max(0, shake - dt * .3); G.camera.position.copy(cam.p); if (shake && !G.settings.reduceMotion) G.camera.position.y += (Math.random() - .5) * shake; G.camera.lookAt(cam.l); G.camera.updateMatrixWorld(); logo.position.copy(G.camera.position); logo.quaternion.copy(G.camera.quaternion);
  }
  let shake = 0, ring = 0;
  function U0() { const U = Toy.U; U.uN.value = 0; U.uNight.value = 0; }

  function stop(keepSound) {
    if (st === "off") return; st = "off"; clear(); hid.forEach((o) => { o.visible = true; }); hid.clear(); logo.visible = false; nightG.visible = false; const U = Toy.U; U0(); U.uCool.value = 0; U.uR.value = 999; U.uGlow.value = 0; Toy.tint(); if (!keepSound) P.Snd.stop(); $("#op-cap").classList.remove("go"); $("#title-screen").classList.remove("live");
  }
  function title() {   // 回到首頁（或給選人畫面當背景）
    if (!ready || st === "film" || st === "finale" || st === "wait") return; if (st === "off") { $("#title-screen").classList.add("live"); st = "title"; crowd(true); layout(); cam.p.copy(want.p); cam.l.copy(want.l); t0 = now; if (G.settings.sound && P.Snd.ctx) { P.Snd.start(); P.Snd.level(1); } }
  }

  async function boot(g) {
    G = g; T = g.three; P = window.WGPlay; Toy = window.WGToy; sky = new T.Color(NIGHT); cam = { p: lp(), l: lp() }; want = { p: lp(), l: lp() };
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,252,230,1)"); r.addColorStop(.12, "rgba(255,238,170,.95)"); r.addColorStop(.35, "rgba(255,200,100,.35)"); r.addColorStop(1, "rgba(255,170,60,0)"); x.fillStyle = r; x.fillRect(0, 0, 128, 128); glowTex = new T.CanvasTexture(c);
    $("#title-main").classList.add("hidden");
    try {
      await Promise.all([Toy.ready, Toy.roomReady, Toy.setsReady]); const m = await Toy.load("title"); logo = new T.Group(); G.scene.add(logo);
      const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .45, color: 0xf2ece6, fog: false, toneMapped: false, depthTest: true }); mat.color.setRGB(.9, .88, .86); mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * .5;"); }; ["c0", "c1", "c2", "c3", "flame"].forEach((n) => { const o = m.getObjectByName(n), w = new T.Group(); o.position.set(0, 0, 0); o.traverse((q) => { if (q.isMesh) { q.material = mat; q.renderOrder = 5; } }); w.add(o); w.visible = false; logo.add(w); letters.push({ o: w, k: 0, v: 0, vis: false, x: 0, y: 0, s: 1, rz: 0 }); });
      if (!Toy.sets.plaza || !Toy.sets.studio || !Toy.sets.office || !Toy.room.root) throw new Error("場景沒有載入完整");
      nightSky(); ready = true; faces();
    } catch (e) { console.warn("開場改用簡單版", e); $("#opening").classList.add("hidden"); $("#title-main").classList.remove("hidden"); return; }
    if (window.__openingSkipped) { st = "off"; $("#opening").classList.add("hidden"); $("#title-main").classList.remove("hidden"); title(); return; }
    $("#title-screen").classList.add("live"); $("#opening").classList.add("ready"); $("#op-load").textContent = ""; $("#op-go").onclick = go; $("#op-light").onclick = go;
  }
  function go() {
    if (st !== "off") return; G.unlockAudio(); $("#opening").classList.add("lit"); let seen = false; try { seen = !!localStorage.getItem("wg-seen-open"); } catch (e) {}
    st = "wait"; if (G.settings.reduceMotion) { toTitle(); return; }
    P.Snd.start(); P.Snd.play("truth", 0); room = roomOf("studio"); setTimeout(() => { $("#opening").classList.add("hidden"); if (st !== "wait") return; if (seen) { st = "film"; $("#title-main").classList.add("hidden"); $("#op-skip").classList.add("on"); finale(); } else film(); }, 620);
  }
  function faces() { for (const [id, k] of [["#route-a-img", "hero"], ["#route-c-img", "heroN"]]) { const i = $(id); if (i && P.Face.url[k]) i.src = P.Face.url[k]; } }

  // 載入進度：先算程式檔，再算模型
  window.WGOpen = {
    owns: (c) => c === logo || c === nightG || actors.some((a) => a.toy.root === c), boot, update, stop, title, layout, get active() { return st !== "off" && !(P && P.active); }, get state() { return st; }, skip: () => { if (st === "film" || st === "finale" || st === "wait") toTitle(); }, get ready() { return ready; }, pause: false, info: () => ({ e: now - t0, shot })
  };
  const sk = document.getElementById("op-skip"); if (sk) sk.onclick = () => window.WGOpen.skip();
})();
