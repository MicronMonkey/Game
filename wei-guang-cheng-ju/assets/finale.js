/* 微光成炬：點燈結局。跟著音樂點亮同事的手機燈，最後大家的燈排成一支火炬。
   改節奏改 CHART（一小節 16 格），改字幕改 LINES、ENDS。 */
(function () {
  "use strict";
  const STEP = 60 / 94 / 4, BARS = 16;
  // 四段、每段四小節：數字是一小節裡第幾格要點
  const CHART = [[[0], [8], [0], [0, 8]], [[0, 8], [0, 8], [0, 8, 12], [0, 8]], [[0, 4, 8], [0, 8, 12], [0, 4, 8, 12], [0, 8]], [[0, 4, 8, 12], [0, 6, 8, 12], [0, 4, 8, 12], [0, 4, 8, 10, 12]]];
  const LINES = ["一個人的光，很小", "有人回應了", "一個接一個", "再一起一次"], ALONE = ["一個人的光，很小", "可是還亮著"];
  const ENDS = {
    torch: { t: "微光成炬", a: "一盞一盞，排成了火炬。", b: "成會不再只是口號，是真的有機會開成的會。明天，大家一起去。" },
    spark: { t: "星火", a: "人還不夠多，但燈亮著。", b: "有人簽了委託，有人第一次開口問。再去找幾位同事，火就起來了。" },
    lightsout: { t: "熄燈", a: "今晚的廣場，有點安靜。", b: "燈還在你手上。回去聽聽大家怕什麼，下一次就不會只有你。" }
  };
  const PLACE = [[-1.2, 1.7], [-2.12, 1.15], [-.28, 1.15], [-2.62, .1], [.22, .1], [-1.67, -.05], [-.73, -.05]];
  let G, T, P, Toy, H, glow;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (k) => k * k * (3 - 2 * k), rnd = (a, b) => a + Math.random() * (b - a), V = (x, y, z) => new T.Vector3(x, y, z), wide = () => innerWidth > innerHeight;

  /* 音樂時鐘：有聲音就跟著音樂，沒聲音用自己的時間 */
  const now = (B) => (P.Snd.on && P.Snd.ctx && P.Snd.ctx.state === "running" ? P.Snd.ctx.currentTime - (P.Snd.ctx.outputLatency || 0) : B.t);
  function sync(B) { if (P.Snd.on && P.Snd.ctx) { const s = P.Snd.step, wait = (64 - s % 64) % 64; B.zero = P.Snd.next + (wait < 20 ? wait + 64 : wait) * STEP; if ((B.zero - P.Snd.ctx.currentTime) > 6.5) { P.Snd.step = 48; P.Snd.next = P.Snd.ctx.currentTime + .1; B.zero = P.Snd.next + 16 * STEP; } } else B.zero = B.t + 2.6; }

  /* 火炬形狀：上面火焰、下面握把，回傳地上的點 */
  function torch(n) {
    const o = []; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    // 火焰：中間鼓、往上收尖、左右各一撮小火舌；底下是托盤和握把，中間留一條縫
    const flame = (x, y, cx, h, w, bend) => { const k = y / h; if (k <= 0 || k >= 1) return false; const r = k < .3 ? .72 + .28 * Math.sin(k / .3 * Math.PI / 2) : Math.pow(1 - (k - .3) / .7, 1.12); return Math.abs(x - cx - bend * k * k * Math.sin(k * 2.6)) < w * r; };
    const inside = (x, y) => (y > .8 ? flame(x, y - .8, 0, 7.4, 1.75, 1.1) || flame(x, y - .8, -1.95, 4.3, .75, -.9) || flame(x, y - .8, 2.0, 3.5, .72, .8) : y > -.35 && y < .25 ? Math.abs(x) < 2.35 : y <= -.35 && y > -6.4 ? Math.abs(x) < 1.0 + y * .07 : false);
    while (o.length < n) { const x = r() * 9 - 4.5, y = r() * 15 - 6.6; if (!inside(x, y)) continue; if (o.some((q) => (q[0] - x) ** 2 + (q[1] - y) ** 2 < .042)) { if (r() < .985) continue; } o.push([x, y]); } return o;
  }
  function crowd(B) {
    const n = B.nMax = 720, pts = torch(n).map(([x, y]) => ({ x: -1.2 + x * 1.18, z: -.4 - y * 1.12, y })); pts.forEach((q) => { q.front = q.y < 0; q.d = Math.hypot(q.x + 1.2, q.z - 1) + rnd(0, 1.5); });
    // 先亮近的，握把（擋在鏡頭前的）留到最後
    pts.sort((a, b) => (a.front - b.front) || a.d - b.d); B.pts = pts; const pos = new Float32Array(n * 3), col = new Float32Array(n * 3); pts.forEach((q, i) => { pos.set([q.x, 1.95 + rnd(-.12, .25), q.z], i * 3); q.on = 0; q.ph = rnd(0, 6.28); });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setAttribute("color", new T.BufferAttribute(col, 3)); B.pm = new T.PointsMaterial({ map: glow, size: .62, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, fog: false }); B.lights = new T.Points(g, B.pm); B.lights.frustumCulled = false; G.scene.add(B.lights); B.extra.add(B.lights);
    // 後面的人：簡單的小公仔，避開主角群
    const spot = pts.filter((q) => q.z < -1.1 || Math.abs(q.x + 1.2) > 2.6).slice(0, 230), body = new T.CapsuleGeometry(.24, .5, 4, 10), head = new T.SphereGeometry(.34, 14, 10), mk = (geo) => { const m = new T.InstancedMesh(geo, B.cm = B.cm || Toy.spark(new T.MeshBasicMaterial({ toneMapped: false })), spot.length); m.frustumCulled = false; G.scene.add(m); B.extra.add(m); return m; };
    B.bod = mk(body); B.hed = mk(head); const C = ["#5b8def", "#ffb347", "#66bb9a", "#f27d72", "#a98be0", "#fff1d8", "#58b4cf", "#f59ab5"], S = ["#7a4a34", "#4d4058", "#a8603f", "#3a3440", "#8f8a94"]; B.ppl = spot.map((q, i) => { q.body = i; B.bod.setColorAt(i, new T.Color(C[i % 8])); B.hed.setColorAt(i, new T.Color(S[i * 3 % 5])); return { q, k: 0 }; }); B.o = new T.Object3D(); B.o.scale.setScalar(0); B.o.updateMatrix(); spot.forEach((_, i) => { B.bod.setMatrixAt(i, B.o.matrix); B.hed.setMatrixAt(i, B.o.matrix); });
  }
  function phone(a) {
    const g = new T.Group(), m = new T.Mesh(new T.BoxGeometry(.105, .19, .03), new T.MeshBasicMaterial({ color: "#2b2430", toneMapped: false })), sp = new T.Sprite(new T.SpriteMaterial({ map: glow, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); sp.position.set(0, .05, .06); sp.scale.setScalar(.001); g.add(m, sp); g.position.set(.07, -.25, .05); g.rotation.x = Math.PI; a.toy.b.foreR.add(g); a.lamp = { g, sp, on: 0, to: 0 };
  }

  function init(h) {
    H = h; const B = H.B; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,252,230,1)"); r.addColorStop(.16, "rgba(255,226,150,.9)"); r.addColorStop(.45, "rgba(255,180,80,.25)"); r.addColorStop(1, "rgba(255,160,50,0)"); x.fillStyle = r; x.fillRect(0, 0, 64, 64); glow = glow || new T.CanvasTexture(c);
    B.clock = () => now(B); B.info = G.endingInfo(); B.end = ENDS[B.info.id]; B.few = B.info.id === "lightsout"; B.rooms.add(Toy.sets.plaza); H.solo(); Toy.tint(0xe9e0da); Object.assign(B, { hit: 0, great: 0, miss: 0, cnt: 0, show: 0, notes: [], sky: new T.Color("#363f60"), sec: -1, hold: 0, rise: 0, night: .98 });
    const mates = B.info.ids.filter((k) => Toy.glb[k]); B.act = ["hero", ...mates].slice(0, 7).map((k, i) => { const [px, pz] = PLACE[i], a = H.put(k, px, 0, pz, (-1.2 - px) * .16); a.pose("stand", i ? "glad" : "normal"); a.pop = i ? 0 : 1; a.toy.root.visible = !i; phone(a); return a; });
    crowd(B); sky(B); view(B, true); P.Snd.level(0);
    H.sub(`<div class="fin-n"><b>0</b><span>人一起</span><div><u></u><i></i></div></div>`); H.time("今晚", 1, "");
    H.card(`<div class="fin-c"><small>1／9，夜晚</small><h3>明天就是 1／10</h3><p>${B.few ? "你一個人來到廣場，手上只有一盞燈。" : `你說服過的 ${mates.length} 位同事，說好今晚都來。`}</p><p class="hwp">圈圈合起來的時候<b>點那個人</b>，幫他把燈點亮。</p></div>`, [["舉起手機燈", () => { H.closeCard(); B.ph = "come"; B.t = 0; H.caption(B.few ? "還沒有人來" : "先亮第一盞"); }, "go"]], "low");
  }
  function sky(B) {
    const N = 150, a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set([rnd(-34, 34), 4.5 + Math.pow(Math.random(), .8) * 16, -17], i * 3); const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(a, 3)); const s = new T.Points(g, new T.PointsMaterial({ map: glow, color: "#dfe6ff", size: .42, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); G.scene.add(s); B.extra.add(s);
    B.posts = [[-3.9, 1.9], [1.5, 2.7], [-3.9, -4], [1.5, -4.6]].map(([x, z]) => { const p = new T.Sprite(new T.SpriteMaterial({ map: glow, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); p.position.set(x, 2.88, z); p.scale.setScalar(1.5); G.scene.add(p); B.extra.add(p); return p; });
  }
  function view(B, first) {
    const w = wide(), k = ease(B.rise); const n0 = B.act.length > 3 ? 1 : .82, p0 = V(-1.2, 2.45, 1.7 + (w ? 5.4 : 6.6) * n0), l0 = V(-1.2, w ? 1.5 : 1.75, -.6), p1 = w ? V(-1.2, 14.5, 5.2) : V(-1.2, 18, 6.4), l1 = w ? V(-1.2, 0, -1.9) : V(-1.2, 0, -.9);
    B.want.p.copy(p0).lerp(p1, k); B.want.l.copy(l0).lerp(l1, k); if (first) { B.cam.p.copy(B.want.p); B.cam.l.copy(B.want.l); }
  }

  /* ---- 節奏 ---- */
  function chart(B) {
    const bars = B.few ? 8 : BARS; let turn = 0, last = -1; const N = B.act.length; for (let b = 0; b < bars; b++) { const s = b >> 2, open = Math.min(N, s === 0 ? 2 : s === 1 ? 4 : N); for (const q of CHART[s][b % 4]) { let i = turn++ % open; if (i === last && open > 1) i = turn++ % open; last = i; B.notes.push({ s: b * 16 + q, i, sec: s }); } } B.lastStep = bars * 16; B.total = B.notes.length;
  }
  const noteTime = (B, n) => B.zero + n.s * STEP;
  function head(a) { const p = V(0, 0, 0); a.toy.b.head.getWorldPosition(p); p.y += .38; p.project(G.camera); return [(p.x * .5 + .5) * innerWidth, (-p.y * .5 + .5) * innerHeight]; }
  function press(x, y) {
    const B = H.B; if (!B || B.kind !== "end") return; if (B.ph !== "play") return; const t = now(B); let best = null, bd = 1e9; for (const n of B.notes) { if (n.done || !n.e) continue; const d = Math.abs(noteTime(B, n) - t); if (d > .30) continue; const [hx, hy] = head(B.act[n.i]), r = x == null ? 0 : Math.hypot(hx - x, hy - y); const s = d * 260 + (r > 105 ? 60 + r * .3 : r * .2); if (s < bd) { bd = s; best = n; } }
    if (!best) return; const d = Math.abs(noteTime(B, best) - t); if (d < .19) lightUp(B, best, d < .085); else if (noteTime(B, best) > t) { best.e.classList.remove("early"); void best.e.offsetWidth; best.e.classList.add("early"); }
  }
  function end(n, c) { n.done = 1; const e = n.e; if (!e) return; e.classList.add(c); setTimeout(() => e.remove(), 380); }
  function lightUp(B, n, great) {
    end(n, great ? "great" : "ok"); B.hit++; if (great) B.great++; H.combo(true); const a = B.act[n.i]; a.lamp.to = Math.min(1, .55 + (a.n = (a.n || 0) + 1) * .12); a.pose("lamp", "happy"); a.hop(.8); P.FX.glow(a.toy.root.position.x + .3, 1.95, a.toy.root.position.z + .2, great ? 4 : 2); P.Snd.play(great ? "truth" : "pop", great ? B.hit % 3 : B.combo); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} grow(B);
  }
  function grow(B) { const r = B.few ? 0 : .72 * B.hit / B.total; B.cnt = Math.max(B.cnt, r * Math.min(1, B.info.mob / B.info.goal)); }

  function tick(dt, t) {
    const B = H.B, U = Toy.U; U.uWorld.value = 0; U.uC.value.set(-1.2, 0, 1.2); U.uCool.value = 1; U.uLr.value = 3.6; U.uGlow.value = Math.max(0, U.uGlow.value - dt * .5); U.uNight.value = B.night; if (B.ring) { B.ring += dt * 9; U.uR.value = B.ring; if (B.ring > 26) B.ring = 0; } else U.uR.value = -1; G.scene.background = B.sky; view(B);
    // 到場
    if (B.ph === "come") { B.act.forEach((a, i) => { if (i && !a.born && B.t > .8 + i * .28) { a.born = 1; a.pop = .01; a.hop(1.2); a.pose("cheer", "happy"); setTimeout(() => H.B === B && a.pose("stand", "glad"), 900); P.Snd.play("pop", i + 1); } }); const lead = B.few ? 1.6 : 1.4 + B.act.length * .28; if (!B.v && B.t > .5) { B.v = 1; if (!B.few) G.voice("story-b04b-hero.mp3", "hero", () => H.B === B && B.info.ids.includes("an") && G.voice("story-b04b-an2.mp3", "an")); } if (B.t > lead + (B.few ? 0 : 1.6)) { B.ph = "play"; chart(B); sync(B); H.caption(""); } }
    else if (B.ph === "play") {
      const n0 = now(B), st = (n0 - B.zero) / STEP, sec = clamp(Math.floor(st / 64), -1, 3); if (sec !== B.sec) { B.sec = sec; if (sec >= 0) { P.Snd.level(Math.min(3, sec + 1)); H.caption((B.few ? ALONE : LINES)[sec]); } }
      for (const n of B.notes) { if (n.done) continue; const d = noteTime(B, n) - n0; if (d > 1.35) break; if (!n.e) { const e = n.e = document.createElement("div"); e.className = "bt-n"; e.innerHTML = "<i></i><b></b>"; H.field.append(e); } const [x, y] = head(B.act[n.i]); n.e.style.transform = `translate(${x}px,${y}px)`; n.e.firstChild.style.transform = `scale(${1 + clamp(d / 1.35, 0, 1) * 1.9})`; n.e.style.opacity = clamp((1.35 - d) * 4, 0, 1); if (d < -.2) { end(n, "miss"); B.miss++; H.combo(false); const a = B.act[n.i]; a.lamp.to *= .6; a.face("worry", .8); } }
      H.time("今晚", 1 - clamp(st / B.lastStep, 0, 1), ""); if (st > B.lastStep + 3) { B.ph = "hold"; B.t = 0; H.caption(B.few ? "把它舉高一點" : "最後，一起舉高"); B.act.forEach((a) => { a.pose("lamp", "happy"); a.lamp.to = 1; }); H.act(`<button class="mic fin-b"><b>按住</b><span>${B.few ? "舉高" : "一起舉高"}</span></button>`); const b = H.q(".fin-b"), up = () => { B.down = false; b.classList.remove("on"); }; b.addEventListener("pointerdown", (e) => { e.preventDefault(); B.down = true; b.classList.add("on"); try { b.setPointerCapture(e.pointerId); } catch (x) {} }); b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up); b.addEventListener("contextmenu", (e) => e.preventDefault()); }
    } else if (B.ph === "hold") {
      B.hold = clamp(B.hold + (B.down ? dt / 4.6 : -dt * .12), 0, 1); B.rise += ((B.few ? B.hold * .16 : B.hold) - B.rise) * Math.min(1, dt * 3.5); const cap = B.few ? 0 : Math.min(1, B.info.mob / B.info.goal); B.cnt = Math.max(B.cnt, (.30 + .70 * B.hold) * cap); if (B.down && Math.random() < dt * 14) P.Snd.play("charge", B.hold); if (B.hold >= 1) { B.ph = "burst"; B.t = 0; B.down = false; H.act(""); B.cnt = cap; B.ring = .5; U.uGlow.value = 1.3; H.shake(.1); P.Snd.play("win"); G.playSfxFile("quest", { vol: .7 }); H.word(B.end.t); try { navigator.vibrate && navigator.vibrate([50, 40, 120]); } catch (e) {} if (!B.few) { for (let i = 0; i < 3; i++) setTimeout(() => H.B === B && P.FX.burst(-1.2 + rnd(-3, 3), 4 + i, -2 + rnd(-3, 3), 55, 7), i * 260); lanterns(B); } B.act.forEach((a) => a.hop(1.4)); } }
    else if (B.ph === "burst") { B.rise += ((B.few ? .1 : 1) - B.rise) * Math.min(1, dt * 2); if (B.t > 2.4 && !B.c1) { B.c1 = 1; H.caption(B.end.a, 1); } if (B.t > 6.4) { B.ph = "done"; H.caption(""); result(B); } }
    // 人和燈
    B.night += ((.985 - .16 * B.cnt) - B.night) * Math.min(1, dt); const want = B.cnt * B.nMax, front = B.ph === "hold" || B.ph === "burst" || B.ph === "done"; B.pm.depthTest = B.rise < .25; B.pm.size = .62 + B.rise * .22; const C = B.lights.geometry.attributes.color, back = B.pts.findIndex((q) => q.front); let lit = 0;
    B.pts.forEach((q, i) => { const on = i < want && (!q.front || front && B.rise > .12) ? 1 : 0; q.on += (on - q.on) * Math.min(1, dt * (on ? 3.2 : 4)); if (on) lit++; const v = q.on * (.78 + .22 * Math.sin(t * 2.6 + q.ph)), h = q.front ? .12 : clamp(q.y / 7.6, 0, 1), z = B.rise, a = 1 - z * .30; C.setXYZ(i, v * a, v * a * (.90 - (.12 + h * .62) * z), v * a * (.70 - (.42 + h * .26) * z)); }); C.needsUpdate = true;
    let ch = false; B.ppl.forEach((p, i) => { const k = p.q.on > .1 ? 1 : 0; if (Math.abs(p.k - k) < .002 && p.k === k) return; p.k += (k - p.k) * Math.min(1, dt * 6); if (Math.abs(p.k - k) < .01) p.k = k; ch = true; const o = B.o, s = p.k * (1 + .18 * Math.sin(p.k * Math.PI)); o.position.set(p.q.x, .62 * s, p.q.z); o.scale.setScalar(s || .0001); o.updateMatrix(); B.bod.setMatrixAt(i, o.matrix); o.position.y = 1.28 * s; o.updateMatrix(); B.hed.setMatrixAt(i, o.matrix); }); if (ch) { B.bod.instanceMatrix.needsUpdate = B.hed.instanceMatrix.needsUpdate = true; }
    const ppl = B.few ? B.act.length : Math.round(B.info.mob * clamp(B.cnt / Math.min(1, B.info.mob / B.info.goal), 0, 1)); B.show += (ppl - B.show) * Math.min(1, dt * 3); const nb = H.q(".fin-n b"); if (nb && B.ph !== "intro") { const v = Math.round(B.show); if (v !== B.nb) { B.nb = v; nb.textContent = v.toLocaleString(); H.q(".fin-n u").style.width = clamp(v / B.info.goal, 0, 1) * 100 + "%"; } }
    const L = U.uL.value; let n = 0; for (const a of B.act) { if (a.pop > 0) { a.toy.root.visible = true; if (a.pop < 1) { a.pop = Math.min(1, a.pop + dt * 4); } const s = 1 - Math.pow(1 - a.pop, 3); a.toy.root.scale.setScalar(s * (1 + .16 * Math.sin(s * Math.PI))); } a.update(dt, t); const l = a.lamp; l.on += (l.to - l.on) * (1 - Math.exp(-dt * 8)); l.sp.scale.setScalar(Math.max(.001, l.on * (.72 + .05 * Math.sin(t * 5 + a.ph)))); if (l.on > .02) { const p = V(0, 0, 0); l.g.getWorldPosition(p); L[n++].set(p.x, p.y, p.z + .15, l.on); } } for (const p of B.posts) L[n++].set(p.position.x, 2.5, p.position.z, .55); U.uN.value = Math.min(12, n);
    if (B.sl) for (const s of B.sl) { s.v = Math.min(1.5, s.v + dt * .5); s.o.position.y += s.v * dt; s.o.position.x += Math.sin(t * .8 + s.ph) * .25 * dt; s.o.rotation.y += dt * .4; }
  }
  /* 探索時點亮的小燈，變成天燈 */
  function lanterns(B) { B.sl = []; const n = B.info.lamps, SKY = new T.LatheGeometry([[.36, -.55], [.50, .05], [.46, .42], [.26, .62], [0, .68]].map((q) => new T.Vector2(...q)), 16), cl = []; { const y = SKY.attributes.position; for (let i = 0; i < y.count; i++) { const k = clamp((y.getY(i) + .55) / 1.2, 0, 1); cl.push(1, .93 - k * .48, .62 - k * .5); } SKY.setAttribute("color", new T.Float32BufferAttribute(cl, 3)); } const SKYM = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: T.DoubleSide, fog: false }); for (let i = 0; i < n; i++) { const o = new T.Group(), c = new T.Mesh(SKY, SKYM); o.add(c); const s = new T.Sprite(new T.SpriteMaterial({ map: glow, color: "#ffb45c", blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); s.scale.setScalar(3.4); s.position.y = -.1; o.add(s); const a = i * 2.4, r = 5.6 + (i % 4) * 1.5; o.position.set(-1.2 + Math.cos(a) * r, -1.5 - rnd(0, 4), -2 + Math.sin(a) * r * 1.1); G.scene.add(o); B.extra.add(o); B.sl.push({ o, v: .7, ph: a }); } }

  function result(B) {
    const I = B.info, face = (k) => (P.Face.url[k] ? `<img src="${P.Face.url[k]}" alt="">` : ""), acc = B.total ? Math.round(B.hit / B.total * 100) : 0, go = I.id !== "torch";
    H.card(`<div class="fin-r"><small>結局</small><h3>${B.end.t}</h3><p>${B.end.b}</p>${I.ids.length ? `<div class="six">${["hero", ...I.ids].slice(0, 7).map(face).join("")}</div>` : ""}<dl><div><dt>一起的人</dt><dd>${I.mob.toLocaleString()}</dd></div><div><dt>點亮的燈</dt><dd>${I.lamps}／24</dd></div><div><dt>點燈命中</dt><dd>${acc}%</dd></div></dl><p class="tt">稱號　<b>${I.title[0].replace(/^\S+\s/, "")}</b></p>${I.days > 0 ? `<p class="rd">現實裡，離 1／10 還有 ${I.days} 天</p>` : ""}</div>`,
      G.trial ? [["回標題", H.quit, "go"], ["再點一次燈", () => H.start("end")]] : [[go ? "回去找更多同事" : "繼續走走", H.quit, "go"], ["看完整回顧", () => { H.quit(); G.openSummary(); }], ["再點一次燈", () => H.start("end")]], "res");
  }

  window.WGBattle.add("end", { init, tick, press, boot(g) { G = g; T = g.three; P = window.WGPlay; Toy = window.WGToy; } });
})();
