(function () {
  const T = THREE, M = Models, $ = s => document.querySelector(s), TAU = Math.PI * 2;
  const TEST = /[?&]test=1/.test(location.search);
  const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
  const pick = a => a[Math.random() * a.length | 0], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  const angDamp = (a, b, k, dt) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * (1 - Math.exp(-k * dt)); };

  const START_TIME = 90, BONUS = 12, BONUS_SMALL = 5, PENALTY = 5, ASKS = 3;
  const { ROUNDS, CARDS, RARE, STUCK, FLEE, STAGES, INVITES, ENDS, MATES, SAY } = DATA;
  const kind = () => (ROUNDS[round] || {}).k;
  /* ---------- 存檔：圖鑑、結局、同事、各場景最佳 ---------- */
  const Store = { cards: {}, ends: {}, mates: {}, best: {}, stage: 0 };
  try { Object.assign(Store, JSON.parse(localStorage.getItem('findChairman.save') || '{}')); const o = +localStorage.getItem('findChairman.best2'); if (o && !Store.best.plaza) Store.best.plaza = o; } catch (e) {}
  const save = () => { try { localStorage.setItem('findChairman.save', JSON.stringify(Store)); } catch (e) {} };
  let fresh = [];
  const rarity = t => CARDS.l.includes(t) ? 'l' : CARDS.r.includes(t) ? 'r' : 'n';
  function collect(t) { if (!Store.cards[t]) fresh.push(t); Store.cards[t] = (Store.cards[t] || 0) + 1; save(); }

  /* ---------- 渲染 ---------- */
  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas: $('#c'), antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { $('#loading').innerHTML = '<b>這台裝置的瀏覽器開不了 3D 畫面</b><span>請改用 Safari 或 Chrome 開啟</span>'; return; }
  let pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.NeutralToneMapping || T.NoToneMapping; renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 1, 200);
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; scene.environmentIntensity = .42;
  function setSky(col) { const c = document.createElement('canvas'); c.width = 4; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512); [0, .5, .8, 1].forEach((q, i) => g.addColorStop(q, col[i])); x.fillStyle = g; x.fillRect(0, 0, 4, 512); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (scene.background) scene.background.dispose(); scene.background = t; }
  const hemi = new T.HemisphereLight('#dff4ff', '#f0b98c', 1.15); scene.add(hemi);
  const sun = new T.DirectionalLight('#fff0d2', 2.7); sun.position.set(9, 17, 10); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -11.5, right: 11.5, top: 11.5, bottom: -11.5, near: 2, far: 42 }); sun.shadow.normalBias = .035; sun.shadow.bias = -.0004; sun.shadow.radius = 3; scene.add(sun);

  /* ---------- 協尋照 ---------- */
  let faceURL = '';
  function portrait() {
    const s = new T.Scene(); s.background = new T.Color('#ffd76a'); s.environment = scene.environment; s.environmentIntensity = .5; s.add(new T.HemisphereLight('#fff', '#ffcf9a', 1.6)); const l = new T.DirectionalLight('#fff', 2.4); l.position.set(3, 5, 6); s.add(l);
    const b = M.boss(); b.rotation.y = -.22; s.add(b); const c = new T.PerspectiveCamera(26, 1, .1, 20); c.position.set(0, 1.5, 3.55); c.lookAt(0, 1.33, 0);
    renderer.setPixelRatio(1); renderer.setSize(320, 320, false); renderer.render(s, c); faceURL = renderer.domElement.toDataURL('image/png'); document.querySelectorAll('.face').forEach(i => { i.src = faceURL; });
  }

  /* ---------- 世界與人物（換場景時整組重建） ---------- */
  let world, stage = STAGES[0], stageG = null, centerP = null;
  const hits = [], CYL = new T.CylinderGeometry(1, 1, 1, 10), PM = new T.MeshBasicMaterial();
  function proxy(parent, r, h, y, ref, sz) { const m = new T.Mesh(CYL, PM); m.visible = false; m.scale.set(r, h, sz || r); m.position.y = y; m.userData.ref = ref; parent.add(m); hits.push(m); return m; }
  const BOXSPOT = [[3.3, 5.2], [-5, -4.6], [-.45, 5.8]], POTSPOT = [[-6, 2.6], [6.25, 2.2], [1.35, 6.05]], BEARSPOT = [[-1.9, -4.25], [4.4, 3.95], [-2.4, 5.25], [2.9, -4.4], [-4.35, 1.35]];
  const RESERVE = [...BOXSPOT, ...POTSPOT, ...BEARSPOT];
  const crowd = [], clones = [], readers = [], bears = [], decoys = [];
  const TOPS = ['#5b8def', '#ffb347', '#66bb9a', '#f27d72', '#a98be0', '#fff1d8', '#ffd45c', '#58b4cf', '#f59ab5', '#8c9bb5'], HAIRC = ['#3a2a26', '#54352a', '#28232e', '#7a4a2c', '#8f8a94'];
  function dress(o, i) { if (world.C.hood) return Object.assign({}, o, { hair: 'hood', skirt: 0, vest: null, apron: null, badge: null, tie: null, collar: 0 }); if (world.C.party && i % 3 === 0 && o.hair !== 'silver') return Object.assign({}, o, { hair: 'party', hairC: o.hairC }); return o; }
  function look(i) {
    const hair = ['short', 'bob', 'pony', 'bun', 'spiky', 'curly', 'bald', 'cap', 'helmet', 'hood', 'short', 'bob'][i % 12], girl = ['bob', 'pony', 'bun'].includes(hair);
    return { hair, hairC: hair === 'bald' ? '#8f8a94' : HAIRC[(i * 7) % 5], skin: M.SKIN[(i * 3) % 5], top: TOPS[(i * 7 + (i / 10 | 0)) % 10], pants: ['#39405c', '#6b5647', '#4c6472', '#54496b'][i % 4], fat: [1, .94, 1.14, 1.02][(i * 5) % 4],
      badge: i % 3 !== 2 && hair !== 'hood' ? ['#3f7de0', '#ef5a4c', '#36a37b'][i % 3] : null, glasses: i % 5 === 1 ? '#3b3345' : null, vest: hair === 'helmet' ? '#ff8a3c' : null, skirt: girl && i % 2, item: [null, 'bento', 'boba', null, 'phone', 'cup', 'paper'][(i * 3) % 7], mouth: i % 6 === 4 ? 'o' : null, apron: i % 13 === 7 ? '#fff4e0' : null };
  }
  function addMate(o, i, x, z, more) {
    const g = M.person(dress(o, i)); g.position.set(x, .05, z); g.scale.setScalar(more && more.clone ? 1 : rnd(.95, 1.06)); g.rotation.y = rnd(-.9, .9); stageG.add(g);
    const p = Object.assign({ kind: 'mate', g, u: g.userData, ry: g.rotation.y, ph: rnd(TAU), t: 9, point: 0, asked: -1, wrong: -1, pitch: rnd(190, 430), y: .8, h: 1.7, home: [x, z], uc: pick(['#ff6f59', '#ffc93c', '#57b6c9', '#ff8fa3', '#a98be0', '#66bb7a']) }, more); proxy(g, .4, 1.7, .85, p); crowd.push(p); return p;
  }
  const LOOK2 = [ // 分身：每個都只差一兩點
    { tie: '#3f7de0', glasses: '#3b3345' }, { tie: '#e8372f' }, { shades: 1, tie: '#36a37b' }, { tie: '#e8372f', glasses: '#d9a21b' }, { shades: 1 }, { tie: '#e8372f', glasses: '#3b3345' }, { shades: 1, tie: '#ffb347' }, { tie: '#8a5bd0' }];
  function addClone(i, x, z) {
    const o = LOOK2[i], p = addMate({ hair: 'silver', hairC: M.BOSS.hair, top: M.BOSS.shirt, pants: M.BOSS.pants, skin: M.SKIN[(i * 2 + 1) % 5], fat: [1, 1.08, 1.03][i % 3], shoes: '#3a3440', collar: 1, tie: o.tie, glasses: o.glasses, brow: .15 }, 1, x, z, { clone: 1, pitch: rnd(140, 200), h: 1.8 });
    const k = new M.Kit(); if (world.C.hood && o.tie) { k.ball(.045, o.tie, 0, .87 - .93, .19, { a: 8, b: 6 }); k.box(.095, .3, .028, o.tie, 0, .7 - .93, .25, { rx: -.2, r: .012 }); } if (o.shades) M.shades(k, .345, world.C.hood ? .37 : .345); if (k.g.length) p.u.head.add(k.mesh(null, false)); clones.push(p);
  }
  function eyesOf() { const e = new T.Group(); for (const s of [-1, 1]) { const k = new M.Kit(); k.ball(.055, '#ffffff', 0, 0, 0, { s: [1, 1, .4] }); k.ball(.026, '#2b2430', .01, 0, .018, { s: [1, 1, .5] }); const m = k.mesh(M.GLOSS, false); m.position.set(s * .11, .63, .415); e.add(m); } return e; }
  function fill() {
    let i = 0, tries = 0; const pts = [], N1 = LOOK2.length, N2 = N1 + 2, N3 = N2 + MATES.length, TOTAL = N3 + 26;
    while (i < TOTAL && tries++ < 9000) {
      const x = rnd(-6.8, 6.8), z = rnd(-5.3, 6.8); if (Math.hypot(x, z) < 4.3 || !world.free(x, z, .36)) continue; if (RESERVE.some(r => Math.hypot(x - r[0], z - r[1]) < .88)) continue;
      const gap = i < N3 ? 1.55 : .82; if (pts.some(q => Math.hypot(x - q[0], z - q[1]) < (tries < 6500 ? gap : .8))) continue; pts.push([x, z]);
      if (i < N1) addClone(i, x, z);
      else if (i < N2) { const p = addMate(Object.assign(look(i), { item: null }), i, x, z, { reader: 1 }), n = M.newspaper(false); n.position.set(0, 1.25, .54); p.g.add(n); p.u.rx = p.u.lx = -1.45; readers.push(p); }
      else if (i < N3) { const m = MATES[i - N2], p = addMate(Object.assign({ skin: M.SKIN[(i * 3) % 5] }, m.look), 1, x, z, { story: m, line: 0 }); p.mark = M.talkMark(); p.g.add(p.mark); }
      else { const q = i - N3, nap = q % 9 === 4, o = look(i); if (nap) Object.assign(o, { sleepy: 1, item: null }); addMate(o, i, x, z, { nap, lazy: 0, liar: q === 2 || q === 11 }); }
      i++;
    }
    for (let j = 0; j < 6; j++) { const a = j / 6 * TAU; addMate(look(47 + j), 47 + j, 0, 0, { walk: { a, r: j % 2 ? 2.72 : 3.38, v: (j % 2 ? 1 : -1) * rnd(.16, .24) } }); }
  }
  function loadStage(n) {
    stage = STAGES[n]; Store.stage = n; save(); clearBubs();
    if (stageG) { scene.remove(stageG); stageG.traverse(o => { if (o.isMesh && o.geometry !== CYL) { o.geometry.dispose(); if (o.material.map) { o.material.map.dispose(); o.material.dispose(); } } }); }
    for (const a of [hits, crowd, clones, readers, bears, decoys]) a.length = 0;
    stageG = new T.Group(); scene.add(stageG); world = World.build(stageG, stage.id); const C = world.C;
    setSky(C.sky); sun.color.set(C.sun); sun.intensity = C.sunI; hemi.color.set(C.hemi[0]); hemi.groundColor.set(C.hemi[1]); hemi.intensity = C.hemi[2];
    world.props.forEach(p => { p.kind = 'prop'; p.t = 9; p.y0 = p.g.position.y; proxy(p.g, p.r, p.h, p.y, p); });
    centerP = null; world.fixed.forEach(([type, x, y, z, r, h, sz]) => { const g = new T.Group(); g.position.set(x, 0, z); stageG.add(g); const p = { kind: 'prop', type, g, r, h, y, t: 9, y0: 0, still: true }; proxy(g, r, h, y, p, sz); if (!centerP && type === C.center) centerP = p; else if (type === C.center) hits[hits.length - 1].userData.ref = centerP; });
    fill();
    for (let i = 0; i < 4; i++) { const g = M.bear(false); g.scale.setScalar(.98); stageG.add(g); const b = { kind: 'bear', g, u: g.userData, t: 9, ph: 0, h: 2, y: 1, wrong: -1, uc: '#fff4e0' }; proxy(g, .52, 1.9, .95, b); bears.push(b); }
    // 假紙箱、假盆栽（裡面躲的是別的同事）
    for (let i = 0; i < 4; i++) { const box = i < 2, g = new T.Group(), b = box ? M.carton(true) : M.plant(i), k = new M.Kit(); b.position.y = .13; M.plainShoes(k, box ? .17 : .13); if (box) { g.add(eyesOf()); k.ball(.16, ['#54352a', '#28232e'][i], 0, .97, 0); } else { k.ball(.15, ['#54352a', '#ffd23f'][i - 2], 0, 1.5, .05, { s: [1.5, .8, 1.4] }); k.ball(.04, '#2b2430', -.1, 1.12, .37); k.ball(.04, '#2b2430', .1, 1.12, .37); } g.add(b, k.mesh()); g.visible = false; stageG.add(g); const d = { kind: 'decoy', type: box ? 'box' : 'pot', g, t: 9, h: box ? 1.15 : 1.7, y: box ? .5 : .8, ph: i * 2, wrong: -1 }; proxy(g, .5, d.h, d.h / 2, d); decoys.push(d); }
    hits.push(boss.px); setBody(C.hood ? 1 : 0);
  }

  // 理事長＋全套偽裝
  const boss = { kind: 'boss', g: new T.Group(), t: 9, h: 1.9, y: .9, mode: 'plain', runA: 0, runV: 1, stun: 0, hp: 3, hideT: 0 };
  scene.add(boss.g); const bodies = [M.boss(), M.boss(true)]; boss.g.add(...bodies); function setBody(i) { boss.body = bodies[i]; boss.u = boss.body.userData; bodies[1 - i].visible = false; wear(boss.mode); } boss.body = bodies[0]; boss.u = boss.body.userData; boss.px = proxy(boss.g, .58, 1.9, .95, boss);
  boss.paper = M.newspaper(); boss.paper.position.set(0, 1.27, .56); boss.g.add(boss.paper);
  function shoeMesh(sp) { const k = new M.Kit(); M.bossShoes(k, sp); return k.mesh(M.GLOSS); }
  boss.box = new T.Group(); { const c = M.carton(true); c.position.y = .13; boss.box.add(c, shoeMesh(.17)); boss.eyes = eyesOf(); const k = new M.Kit(); M.tuft(k, .98, .02, .85); boss.boxHair = k.mesh(M.GLOSS); boss.box.add(boss.eyes, boss.boxHair); }
  boss.pot = new T.Group(); { const p = M.plant(0); p.position.y = .12; const k = new M.Kit(); M.tuft(k, 1.47, .06, .85); M.shades(k, 1.12, .36, .11, .85); boss.pot.add(p, k.mesh(M.GLOSS), shoeMesh(.13)); }
  boss.bear = M.bear(true); boss.g.add(boss.box, boss.pot, boss.bear);
  function wear(m) { boss.mode = m; boss.body.visible = m === 'plain' || m === 'paper'; boss.paper.visible = m === 'paper'; boss.box.visible = m === 'box'; boss.pot.visible = m === 'pot'; boss.bear.visible = m === 'bear'; }

  const kitty = M.cat(); kitty.visible = false; scene.add(kitty); let kittyT = 9, kittyP = null;

  /* ---------- 活動與結局道具 ---------- */
  const UMB = new T.InstancedMesh(M.umbrellaGeo(), M.MAT, 60); UMB.frustumCulled = false; UMB.visible = false; scene.add(UMB);
  const rainG = new T.BufferGeometry(); { const a = []; for (let i = 0; i < 420; i++) { const x = rnd(-9, 9), y = rnd(0, 11), z = rnd(-8, 9); a.push(x, y, z, x + .05, y + .5, z); } rainG.setAttribute('position', new T.Float32BufferAttribute(a, 3)); }
  const rain = [0, 1].map(() => { const m = new T.LineSegments(rainG, new T.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .75 })); m.visible = false; m.frustumCulled = false; scene.add(m); return m; });
  const fin = { balloon: M.balloon(), pile: M.pile(), podium: M.podium() }; for (const q of Object.values(fin)) { q.visible = false; scene.add(q); }

  /* ---------- 粒子 ---------- */
  const PN = 220, parts = [], pmesh = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: .8, emissive: '#fff', emissiveIntensity: .06 }), PN); pmesh.frustumCulled = false; scene.add(pmesh);
  for (let i = 0; i < PN; i++) { parts.push({ life: 0, max: 1, p: new T.Vector3(), v: new T.Vector3(), s: 0 }); pmesh.setMatrixAt(i, new T.Matrix4().makeScale(0, 0, 0)); pmesh.setColorAt(i, new T.Color('#fff')); }
  let pi = 0;
  function burst(x, y, z, n, o) { for (let i = 0; i < n; i++) { const p = parts[pi], a = rnd(TAU), e = rnd(.2, 1); p.p.set(x + rnd(-.15, .15), y + rnd(-.15, .15), z + rnd(-.15, .15)); p.v.set(Math.cos(a) * o.v * e, rnd(o.up * .4, o.up), Math.sin(a) * o.v * e); p.g = o.g; p.max = p.life = rnd(o.life * .6, o.life); p.s = rnd(o.s * .6, o.s); p.smoke = o.smoke; p.flat = o.flat; p.r = rnd(TAU); pmesh.setColorAt(pi, new T.Color(pick(o.c))); pi = (pi + 1) % PN; } pmesh.instanceColor.needsUpdate = true; }
  const smoke = (x, z, n = 16) => burst(x, .6, z, n, { v: 2.2, up: 1.6, g: 0, life: .75, s: .36, c: ['#ffffff', '#fff1dc', '#ffe3ea'], smoke: 1 });
  const CONF = ['#ff6f59', '#ffc93c', '#57b6c9', '#ff8fa3', '#83cf7c', '#a98be0'];
  const confetti = (x, y, z, n = 40) => burst(x, y, z, n, { v: 3, up: 7, g: 9, life: 1.9, s: .1, c: CONF, flat: 1 });
  const arrows = []; { const g = new T.Shape(); g.moveTo(-.2, -.12); g.lineTo(0, .16); g.lineTo(.2, -.12); g.lineTo(0, -.02); const geo = new T.ShapeGeometry(g); for (let i = 0; i < 6; i++) { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: '#ff4f6d', transparent: true, opacity: 0, depthWrite: false })); m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.scale.setScalar(1.35); scene.add(m); arrows.push(m); } } let arrowT = 9;

  /* ---------- 泡泡對話 ---------- */
  const bubs = [], bw = $('#bubbles'), v3 = new T.Vector3();
  function say(ref, txt, dur = 1.9, cls = '') { if (ref.story) txt = ref.story.n + '：' + txt; const old = bubs.find(b => b.ref === ref); if (old) { old.el.remove(); bubs.splice(bubs.indexOf(old), 1); } while (bubs.length > 3) bubs.shift().el.remove(); const el = document.createElement('div'); el.className = 'bub ' + cls; el.innerHTML = '<i></i>'; el.firstChild.textContent = txt; bw.appendChild(el); bubs.push({ ref, el, t: dur }); }
  function clearBubs() { while (bubs.length) bubs.pop().el.remove(); }

  /* ---------- 鏡頭 ---------- */
  const view = { az: .28, pol: .92, dist: 46, tx: 0, ty: .9, tz: .2, vaz: 0 }, cur = { az: .9, pol: 1.1, dist: 60, tx: 0, ty: 1, tz: 0 }; let shake = 0, W = 1, H = 1, fit = 46;
  function resize() { W = innerWidth; H = innerHeight; renderer.setPixelRatio(pr); renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); const hw = Math.tan(14 * Math.PI / 180) * cam.aspect; fit = clamp(7.1 / hw, 30, 58); if (st === 'play' || st === 'run') view.dist = Math.min(view.dist, fit); }
  function camera(dt, k = 7) {
    for (const q of ['pol', 'dist', 'tx', 'ty', 'tz', 'az']) cur[q] = damp(cur[q], view[q], k, dt);
    const s = Math.sin(cur.pol), sx = shake ? rnd(-shake, shake) : 0; shake = Math.max(0, shake - dt * .7);
    cam.position.set(cur.tx + Math.sin(cur.az) * s * cur.dist + sx, cur.ty + Math.cos(cur.pol) * cur.dist + sx, cur.tz + Math.cos(cur.az) * s * cur.dist); cam.lookAt(cur.tx + sx * .5, cur.ty, cur.tz);
  }

  /* ---------- 流程 ---------- */
  let askLeft = ASKS, dg = null, st = 'title', stT = 0, time = START_TIME, used = 0, round = 0, asks = 0, now = 0, idleT = 0, lastTick = 0, spots, bearOrder, jumpV = null, saved = null;
  const show = (id, on) => $(id).classList.toggle('on', on);
  function setState(s) { st = s; stT = 0; document.body.dataset.st = s; }
  function toTitle() { stopEvent(); for (const q of Object.values(fin)) q.visible = false; kitty.visible = false; combo(0); setState('title'); crowd.forEach(c => { c.cheer = 0; }); boss.knock = 0; wear('plain'); boss.g.visible = true; boss.g.position.set(0, .05, 4.75); boss.g.rotation.set(0, .1, 0); boss.g.scale.setScalar(1); boss.body.rotation.set(0, 0, 0); boss.body.position.y = 0; placeBears(false); Object.assign(view, { az: .1, pol: 1.3, dist: 12.5, tx: 0, ty: 1.42, tz: 4.75 }); show('#title', true); show('#hud', false); show('#end', false); }
  // 標題與特寫時，把擋在鏡頭和主角中間的人先藏起來
  function clearSight(on) { const p = boss.g.position; for (const c of [...crowd, ...bears, ...decoys.filter(d => d.set)]) { if (!on) { c.g.visible = true; continue; } const dx = c.g.position.x - p.x, dz = c.g.position.z - p.z, f = dx * Math.sin(view.az) + dz * Math.cos(view.az), s = Math.abs(dx * Math.cos(view.az) - dz * Math.sin(view.az)); c.g.visible = !(f > -.75 && s < 1 + Math.max(0, f) * .16); } for (const q of world.props) { const dx = q.g.position.x - p.x, dz = q.g.position.z - p.z, f = dx * Math.sin(view.az) + dz * Math.cos(view.az), s = Math.abs(dx * Math.cos(view.az) - dz * Math.sin(view.az)); q.g.visible = !on || !(f > .1 && s < 1.1); } }
  function placeBears(fake) { bearOrder = bearOrder || [0, 1, 2, 3, 4].sort(() => Math.random() - .5); bears.forEach((b, i) => { const s = BEARSPOT[bearOrder[i]]; b.g.position.set(s[0], .05, s[1]); b.g.rotation.y = rnd(-.3, .3); }); }
  function begin() {
    if (st !== 'title' && st !== 'end' && st !== 'lose') return; Sound.start(); Sound.fast(false); Sound.duck(false); bearOrder = null; placeBears(); time = START_TIME; used = 0; round = 0; asks = 0; solved = 0; fresh = []; catOut = false; maxCombo = 0; gifts = 0; evOrder = ['rain', 'dark', 'sale', pick(['rain', 'dark', 'sale'])].sort(() => Math.random() - .5); crowd.forEach(p => { p.line = 0; p.lazy = 0; p.awake = false; p.lied = false; }); $('#dodge').classList.remove('on'); clearBubs(); show('#title', false); show('#end', false); crowd.forEach(p => { p.asked = -1; p.cheer = 0; p.g.position.set(p.home[0], .05, p.home[1]); });
    spots = {}; for (const [ty, L] of [['box', BOXSPOT], ['pot', POTSPOT]]) { const o = L.slice().sort(() => Math.random() - .5); spots[ty] = o[0]; decoys.filter(d => d.type === ty).forEach((d, i) => { d.g.position.set(o[i + 1][0], .05, o[i + 1][1]); d.g.rotation.y = rnd(-.4, .4); d.set = 1; d.g.visible = true; }); } clones.forEach(c => { c.runner = 0; c.g.position.set(c.home[0], .05, c.home[1]); }); [...crowd, ...bears, ...decoys].forEach(c => { c.wrong = -1; }); if (st !== 'title') toTitle(); show('#title', false); setState('intro'); boss.u.armL.rotation.x = 0; say(boss, '……被看到了！', 1.1, 'boss'); Sound.play('pop'); updHud();
  }
  function hop(p, k = 1) { p.t = 0; p.k = k; }
  function jumpAway(cb, blast) { Sound.play(blast ? 'blast' : 'whoosh'); if (blast) { shake = .25; confetti(boss.g.position.x, 1.4, boss.g.position.z, 40); } smoke(boss.g.position.x, boss.g.position.z, 20); jumpV = { y: 0, cb, blast, dir: rnd() < .5 ? -1 : 1 }; setState('jump'); }
  function hide() {
    boss.g.visible = true; boss.g.scale.setScalar(1); boss.body.rotation.set(0, 0, 0); boss.body.position.y = 0; boss.hideT = 0; boss.sneeze = 22; boss.t = 9; let p; const r = kind(); boss.runner = 0;
    if (r === 'paper' || r === 'clone') { for (let i = 0; i < 4000; i++) { const x = rnd(-6.2, 6.2), z = rnd(-4.8, 6.4); if (Math.hypot(x, z) < 4.3 || !world.free(x, z, .5) || BEARSPOT.some(b => Math.hypot(x - b[0], z - b[1]) < 1.1)) continue; const d = crowd.filter(c => !c.walk).map(c => Math.hypot(x - c.g.position.x, z - c.g.position.z)).sort((a, b) => a - b); if (d[0] < .76 || d[1] > 2) continue; p = [x, z]; break; } p = p || BEARSPOT[bearOrder[4]]; wear(r === 'paper' ? 'paper' : 'plain'); }
    else if (r === 'box') { p = spots.box; wear('box'); } else if (r === 'pot') { p = spots.pot; wear('pot'); } else if (r === 'bear') { p = BEARSPOT[bearOrder[4]]; wear('bear'); } else { wear('plain'); boss.hp = 3; boss.stun = 0; boss.runA = rnd(TAU); boss.runV = rnd() < .5 ? -1 : 1; boss.turn = 2.5; clones.slice(0, 4).forEach((c, i) => { c.runner = 1; c.runA = boss.runA + (i + 1) * TAU / 5; c.runV = i % 2 ? 1 : -1; c.turn = rnd(.8, 2.4); c.stun = 0; c.lane = i % 2 ? 2.68 : 3.4; }); p = [Math.sin(boss.runA) * 3, Math.cos(boss.runA) * 3]; Sound.fast(true); }
    boss.g.position.set(p[0], .05, p[1]); boss.home = p.slice(); boss.g.rotation.set(0, rnd(-.35, .35), 0); boss.px.scale.set(r === 'run' ? .62 : .56, 1.9, r === 'run' ? .62 : .56);
    askLeft = ASKS; planEvents(); crowd.forEach(c => { c.asked = -1; }); clearSight(false); resetView(); setState('play'); updHud(); banner(r === 'run' ? '最後一關' : `第 ${round + 1} 次躲藏`, ROUNDS[round].clue);
  }
  function resetView() { Object.assign(view, { pol: .92, dist: fit, tx: 0, ty: .9, tz: .2, vaz: 0 }); view.az = clamp(saved ? saved.az : .28, -1.5, 1.5); saved = null; }
  function banner(a, b) { const e = $('#banner'); e.innerHTML = '<b></b><span></span>'; e.firstChild.textContent = a; e.lastChild.textContent = b; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); $('#clue').textContent = b; }
  function updHud() { $('#dots').innerHTML = ROUNDS.map((_, i) => `<i class="${i < round ? 'ok' : i === round ? 'cur' : ''}"></i>`).join(''); $('#asks').innerHTML = kind() === 'run' ? '' : '問路 ' + Array.from({ length: ASKS }, (_, i) => `<i class="${i < askLeft ? 'on' : ''}"></i>`).join(''); }
  function caught() { stopEvent(); crowd.forEach(c => { if (c.lied === round) say(c, pick(SAY.lied), 1.6, 'soft'); });
    saved = { az: view.az }; const p = boss.g.position; Sound.play('gotcha'); Sound.duck(true); navigator.vibrate && navigator.vibrate([30, 40, 60]); clearBubs(); confetti(p.x, 1.6, p.z, 46); shake = .16; stamp('抓到了！'); setState('catch'); dg = null; smoke(p.x, p.z, 14); wear('plain'); boss.body.position.y = 0; boss.knock = 0;
    Object.assign(view, { dist: 12.5, pol: 1.16, tx: p.x, ty: 1.25, tz: p.z }); view.az = clamp(cur.az, -.95, .95); clearSight(true); crowd.forEach(c => { if (c.g.position.distanceTo(p) < 3.6) { c.face = Math.atan2(p.x - c.g.position.x, p.z - c.g.position.z); hop(c, .8); } });
  }
  function addTime(v) { time = clamp(time + v, 0, 99); const e = $('#plus'); e.textContent = (v > 0 ? '+' : '−') + Math.abs(v); e.classList.toggle('bad', v < 0); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }
  /* 追問：他丟出一堆藉口，玩家要一句一句點掉，最後點破一句大絕招。第一題會等玩家點下第一句才開始倒數 */
  const DSLOT = [[26, 44], [74, 50], [27, 70], [73, 76], [50, 60]];
  function openDodge() {
    const n = clamp(2 + round, 3, 5), box = $('#dodge'), max = 4 + n * .32; dg = { left: n, t: max, max, done: 0, wait: round === 0, idle: 0, gold: 0 };
    box.innerHTML = '<div class="q"><i>追問</i><span></span><em></em></div><div class="how"><b>點掉他的藉口！</b><u></u></div><div class="hand"><svg viewBox="0 0 48 60"><path d="M17 33V9a5 5 0 0 1 10 0v17l12 3c4 1 6 4 5 8l-3 14c-1 4-4 6-8 6H22c-3 0-5-1-7-4L5 39c-2-4 3-8 7-5z"/></svg></div>'; box.querySelector('.q span').textContent = ROUNDS[round].q; box.classList.add('on');
    const pool = (r, m) => { const a = CARDS[r].slice().sort(() => Math.random() - .5); return a.slice(0, m); };
    const nr = round === 0 ? 0 : (rnd() < .3 ? 1 : 0) + (round > 2 && rnd() < .25 ? 1 : 0), words = [...pool('r', nr), ...pool('n', n - nr)].sort(() => Math.random() - .5);
    dg.gold0 = rnd() < .6 ? ROUNDS[round].gold : pool('l', 1)[0]; dg.n = 0; dg.last = -9; dg.perfect = true;
    DSLOT.slice(0, n).forEach((p, i) => bubble(words[i], p, i * .1, rarity(words[i]) === 'r' ? 2 : 1)); left(); Sound.talk(150, 9);
  }
  /* 連擊：越快點，音越高、他被打得越慘 */
  const GAP = 1.15;
  function hitCombo() { const ok = stT - dg.last < GAP; if (dg.n && !ok) { dg.perfect = false; dg.n = 0; } dg.n++; dg.last = stT; maxCombo = Math.max(maxCombo, dg.n); combo(dg.n); Sound.combo(dg.n); boss.knock = Math.min(1.5, .5 + dg.n * .11); boss.kdir = rnd() < .5 ? -1 : 1; shake = .04 + dg.n * .012; const p = boss.g.position; burst(p.x, 1.4, p.z, 3 + dg.n, { v: 2.4, up: 3, g: 6, life: .6, s: .09, c: ['#ffc93c', '#ffffff', '#ff6f59'], flat: 1 }); }
  function combo(n) { const e = $('#combo'); if (n < 2) { e.className = ''; return; } e.innerHTML = `<b>${n}</b> 連擊！`; e.className = ''; void e.offsetWidth; e.className = 'go c' + Math.min(4, n >> 1); }
  function left() { const u = $('#dodge u'); if (u) u.textContent = dg.gold ? '大絕招！連點三下' : `還有 ${dg.left} 句`; }
  function badge(x, n) { x.className = n > 1 || x.className ? 'num' : ''; x.textContent = x.className ? '×' + n : ''; } // 要點不只一下的，標出還剩幾下
  function crack(b) { b.classList.remove('crack'); void b.offsetWidth; b.classList.add('crack'); b.style.setProperty('--r', rnd(-14, 14) + 'deg'); }
  function bubble(t, p, delay, hp) {
    const b = document.createElement('button'), x = document.createElement('s'); const rr = rarity(t); b.className = 'dg' + (rr === 'l' ? ' gold' : rr === 'r' ? ' rare' : ''); b.textContent = t; badge(x, hp); b.appendChild(x); b.style.left = p[0] + '%'; b.style.top = `max(${p[1]}%, calc(var(--t) + 325px))`; b.style.animationDelay = delay + 's'; b.style.setProperty('--r', rnd(-6, 6) + 'deg');
    b.addEventListener('pointerdown', e => {
      e.preventDefault(); if (hp <= 0 || !dg || dg.done) return; hp--; dg.wait = false; dg.idle = 0; $('#dodge .hand').classList.remove('on'); navigator.vibrate && navigator.vibrate(15); Sound.play('swat'); hitCombo();
      if (hp > 0) { badge(x, hp); crack(b); return; }
      b.classList.add('hit'); collect(t); if (dg.gold) return closeDodge(true); if (--dg.left <= 0) { dg.gold = 1; Sound.play('pop'); Sound.talk(150, 9); bubble(dg.gold0, [50, 58], .12, 3); } left();
    }); $('#dodge').appendChild(b);
  }
  function dodgeTick(dt) { // 沒動作就伸手指出來要點哪裡
    if (dg.wait) dg.t = dg.max; else dg.t -= dt; dg.idle += dt; if (dg.done) return;
    const e = $('#dodge em'); if (e) e.style.transform = `scaleX(${clamp(dg.t / dg.max, 0, 1)})`;
    const h = $('#dodge .hand'), b = $('#dodge .dg:not(.hit)'); if (h && b && dg.idle > (round === 0 ? .5 : 1.3)) { h.style.left = b.offsetLeft + b.offsetWidth * .22 + 'px'; h.style.top = b.offsetTop + 8 + 'px'; h.classList.add('on'); }
  }
  function closeDodge(ok) { dg.done = 1; dg.t = 1.15; $('#dodge').classList.remove('on'); combo(0); if (ok) { solved++; const pf = dg.perfect && dg.n > 4; dg.blast = pf; addTime(BONUS + (pf ? 3 : 0)); stamp(pf ? '完美連擊！' : '問倒他了！'); Sound.play('ding'); say(boss, pick(STUCK), 1.2, 'boss'); } else { addTime(BONUS_SMALL); stamp('被他閃掉！'); Sound.play('slip'); say(boss, pick(FLEE), 1.2, 'boss'); Sound.talk(170, 6); } }
  function wrong(p, t) { hop(p, 1); say(p, t, 1.5); Sound.play('buzz'); if (p.wrong === round) return; p.wrong = round; addTime(-PENALTY); used += PENALTY; shake = .07; }
  function stamp(t) { const e = $('#stamp'); e.textContent = t; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }
  let solved = 0, catOut = false, maxCombo = 0, gifts = 0, evOrder = [];
  const RANK = [[50, '人肉雷達', '他還沒躲好你就到了'], [80, '追問達人', '他閃到沒話講了'], [115, '午休神探', '便當還是熱的'], [1e9, '堅持不懈獎', '便當涼了，人有找到']];
  let result, endId = 'speak';
  const snap = document.createElement('canvas'); let snapped = false;
  function win() { setState('win'); wear('plain'); show('#hud', false); snapped = false; Sound.duck(false); Sound.fast(false); Sound.play('win'); const r = RANK.find(q => used <= q[0]); result = { t: used, rank: r[1], sub: r[2], asks }; const best = Store.best[stage.id]; result.rec = !best || used < best; if (result.rec) Store.best[stage.id] = +used.toFixed(1); endId = catOut && solved >= 2 && solved < 5 ? 'cat' : solved >= 5 ? 'speak' : solved >= 3 ? 'balloon' : solved >= 1 ? 'pile' : 'slide'; if (!Store.ends[endId]) fresh.push('結局「' + ENDS[endId][0] + '」'); Store.ends[endId] = (Store.ends[endId] || 0) + 1; save(); const p = boss.g.position; smoke(p.x, p.z, 14); p.set(0, .05, 4.75); smoke(0, 4.75, 18); confetti(0, 1.5, 4.75, 50); Object.assign(view, { dist: Math.min(fit * .42, 19), pol: 1.15, tx: 0, ty: .9, tz: 4.75, az: -.18 }); clearSight(true); boss.g.rotation.y = 0; crowd.forEach(c => { c.cheer = 1; }); stopEvent(); crowd.forEach(c => { if (!c.walk) c.g.position.set(c.home[0], .05, c.home[1]); c.runner = 0; }); clearSight(true); say(boss, ENDS[endId][2], 4.2, 'boss'); Sound.talk(150, 9); }
  function finale() { // 五種結局動畫
    const g = boss.g, t = stT, b = boss.body;
    if (endId === 'speak') { fin.podium.visible = true; fin.podium.position.set(0, .05, 5.45); g.position.z = 4.75; }
    if (endId === 'balloon') { const y = t < 1.1 ? 0 : Math.pow(t - 1.1, 2) * .62; fin.balloon.visible = true; fin.balloon.position.set(Math.sin(t * 1.4) * .1 * Math.min(1, y), .05 + y, 4.75); fin.balloon.rotation.z = Math.sin(t * 1.7) * .03; g.position.y = .2 + y; view.ty = 1.9 + Math.min(4, y * .55); view.dist = Math.min(fit * .62, 27); }
    if (endId === 'pile') { const k = clamp((t - .7) / .5, 0, 1); fin.pile.visible = k > 0; fin.pile.position.set(0, .05 + (1 - k) * 2.5, 4.85); fin.pile.scale.setScalar(.9 + k * .35); if (t > .5 && t < 2.8 && rnd() < .5) burst(rnd(-1, 1), 5, 4.8 + rnd(-.6, .6), 1, { v: .8, up: .1, g: 7, life: 1.3, s: .24, c: ['#ffffff', '#fff4e0'], flat: 1 }); b.position.y = -.12; }
    if (endId === 'slide') { const k = Math.max(0, t - 1.2); g.position.x = k * 2.1; g.rotation.y = -Math.PI / 2; b.rotation.x = .16; b.position.y = Math.abs(Math.sin(t * 7)) * .04; }
    if (endId === 'cat') { kitty.visible = true; kitty.position.set(.95, .05 + (t < .5 ? Math.sin(t * 6.3) * .8 : 0), 5.15); kitty.rotation.y = -.5 + Math.sin(t * 3) * .15; kitty.scale.setScalar(1.55); if (t > 1.5 && !kitty.said) { kitty.said = 1; Sound.play('meow'); } g.rotation.y = .75; b.rotation.x = .3 * clamp((t - 1.6) * 2, 0, 1); }
  }
  function endCard(ok) {
    clearBubs(); $('#end').classList.toggle('lost', !ok); $('#e-title').textContent = ok ? ENDS[endId][0] : '午休結束！'; $('#e-sub').textContent = ok ? ENDS[endId][1] : '他又說「會後再說明」'; $('#e-time').textContent = ok ? result.t.toFixed(1) + ' 秒' : `抓到 ${round}／6 次`; $('#e-info').innerHTML = `<span>${ok ? result.rank : '他的招數你都知道了'}</span><span>問倒 ${solved}／5 題</span><span>最高 ${maxCombo} 連擊</span>` + (ok ? `<span>${result.rec ? '本場景新紀錄！' : '最佳 ' + Store.best[stage.id] + ' 秒'}</span>` : ''); $('#e-new').textContent = fresh.length ? `新收集：${fresh.slice(0, 2).map(t => t.length > 11 ? t.slice(0, 10) + '…' : t).join('、')}${fresh.length > 2 ? ` 等 ${fresh.length} 個` : ''}` : ''; $('#btn-share').style.display = ok ? '' : 'none'; signReset(ok); show('#hud', false); show('#end', true); if (ok) cert();
  }
  const cc = document.createElement('canvas'); let certBlob = null;
  function cert() {
    cc.width = 1080; cc.height = 1350; const x = cc.getContext('2d'), F = s => `900 ${s}px ChairFont,"PingFang TC","Noto Sans TC",sans-serif`;
    x.fillStyle = '#ff6f59'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#fff4e0'; x.beginPath(); x.roundRect(40, 40, 1000, 1270, 48); x.fill();
    const s = snap, q = Math.min(s.width / 920, s.height / 700), sw = 920 * q, sh = 700 * q; x.save(); x.beginPath(); x.roundRect(80, 210, 920, 700, 32); x.clip(); x.drawImage(s, (s.width - sw) / 2, clamp(s.height * .47 - sh / 2, 0, s.height - sh), sw, sh, 80, 210, 920, 700); x.restore();
    x.textAlign = 'center'; x.fillStyle = '#3b2a3a'; x.font = F(84); x.fillText('理事長去哪了？', 540, 158); x.fillStyle = '#d8326b'; x.font = F(120); x.fillText(ENDS[endId][0], 540, 1050, 900); x.fillStyle = '#3b2a3a'; x.font = F(56); x.fillText(`${stage.name}・${result.t.toFixed(1)} 秒`, 540, 1140); x.font = F(42); x.fillText(`問倒 ${solved}／5 題　最高 ${maxCombo} 連擊`, 540, 1200); x.fillStyle = '#9a7f78'; x.font = F(36); x.fillText('人物與公司皆為虛構', 540, 1268);
    certBlob = null; cc.toBlob(b => { certBlob = b; }, 'image/png');
  }
  async function share() {
    if (!certBlob) return; const url = location.href.split(/[?#]/)[0], text = `我用 ${result.t.toFixed(1)} 秒抓到理事長 6 次，你要多久？`, f = new File([certBlob], 'find-chairman.png', { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], text: text + ' ' + url }); } catch (e) { if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(certBlob); a.download = 'find-chairman.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  /* ---------- 突發事件 ---------- */
  let ev = null, plan = [];
  function planEvents() {
    plan = []; if (round === 0) return; const run = kind() === 'run', a = rnd(2.6, 4), b = rnd(10, 12.5);
    if (run) plan.push([rnd(4, 6), 'invite']); else if (round % 2) plan.push([a, evOrder[round - 1]], [b, 'invite']); else plan.push([a, 'invite'], [b - 2, evOrder[round - 1]]);
  }
  function startEvent(k) {
    if (k === 'invite') return invite(); ev = { k, t: k === 'sale' ? 6.5 : 7.5 }; const e = $('#event'); e.textContent = k === 'rain' ? stage.rain : k === 'dark' ? '停電了！手指就是手電筒' : stage.sale; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go');
    if (k === 'rain') { UMB.visible = true; rain.forEach(r => { r.visible = true; }); Sound.play('rain'); [...crowd, ...bears].forEach((c, i) => UMB.setColorAt(i, new T.Color(c.uc))); UMB.instanceColor.needsUpdate = true; }
    if (k === 'dark') { $('#dark').classList.add('on'); Sound.play('off'); torch(W / 2, H * .5); }
    if (k === 'sale') { Sound.play('bell'); crowd.forEach((c, i) => { if (c.walk || c.runner) return; const a = i * 2.4, r = 1.9 + (i % 5) * .42; c.go = [-3.2 + Math.sin(a) * r * .7, -1.3 + Math.cos(a) * r]; if (Math.hypot(c.go[0], c.go[1]) < 1.8) c.go[0] -= 1; }); }
  }
  function stopEvent() { if (ev) { if (ev.k === 'dark') Sound.play('tick'); ev = null; } plan = []; UMB.visible = false; rain.forEach(r => { r.visible = false; }); $('#dark').classList.remove('on'); $('#invites').innerHTML = ''; crowd.forEach(c => { c.go = null; }); }
  function torch(x, y) { const d = $('#dark'); d.style.setProperty('--x', x + 'px'); d.style.setProperty('--y', y + 'px'); }
  function eventTick(dt) {
    if (plan.length && stT > plan[0][0]) { const p = plan.shift(); startEvent(p[1]); }
    if (!ev) return; ev.t -= dt; if (ev.t <= 0) { const keep = plan; stopEventSoft(); plan = keep; }
  }
  function stopEventSoft() { const box = $('#invites'), keep = [...box.children]; stopEvent(); keep.forEach(k => box.appendChild(k)); }
  // 會議通知：他丟出來擋畫面，要用手指滑掉
  function invite() {
    const box = $('#invites'), n = round > 3 ? 3 : 2, L = INVITES.slice().sort(() => Math.random() - .5); Sound.play('mail');
    for (let i = 0; i < n; i++) { const c = inviteCard(L[i]); c.style.setProperty('--r', (i - 1) * 5 + rnd(-2, 2) + 'deg'); c.style.animationDelay = i * .12 + 's'; c.style.top = 33 + i * 3 + '%'; box.appendChild(c); }
  }
  function fling(c, dx, dy) { const f = 900 / Math.hypot(dx, dy); c.style.transition = 'transform .35s ease-in,opacity .35s'; c.style.transform = `translate(calc(-50% + ${dx * f}px),${dy * f}px) rotate(${dx > 0 ? 50 : -50}deg)`; c.style.opacity = 0; c.style.pointerEvents = 'none'; Sound.play('swat'); setTimeout(() => c.remove(), 340); }
  function inviteCard(L, gone) {
    const c = document.createElement('div'); c.className = 'inv'; c.innerHTML = '<i>會議通知</i><b></b><span></span><u>用手指滑掉 →</u>'; c.children[1].textContent = L[0]; c.children[2].textContent = '時間：' + L[1];
    let x0 = 0, y0 = 0, on = false; const end = e => { if (!on) return; on = false; const dx = e.clientX - x0, dy = e.clientY - y0; if (Math.hypot(dx, dy) > 46) { fling(c, dx, dy); if (gone) gone(); } else { c.style.transition = 'transform .2s'; c.style.transform = ''; } };
    c.addEventListener('pointerdown', e => { e.preventDefault(); on = true; x0 = e.clientX; y0 = e.clientY; c.style.animation = 'none'; c.style.transition = 'none'; try { c.setPointerCapture(e.pointerId); } catch (_) {} });
    c.addEventListener('pointermove', e => { if (on) c.style.transform = `translate(calc(-50% + ${e.clientX - x0}px),${e.clientY - y0}px) rotate(${(e.clientX - x0) * .06}deg)`; }); c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end); return c;
  }

  /* ---------- 點擊 ---------- */
  const ray = new T.Raycaster(), nd = new T.Vector2();
  function tap(px, py) {
    if (st !== 'play') return; nd.set(px / W * 2 - 1, 1 - py / H * 2); ray.setFromCamera(nd, cam); const h = ray.intersectObjects(hits, false); let ref = h.length ? h[0].object.userData.ref : null;
    ring(px, py);
    if (!ref || ref.type === 'wall' || (ref.kind === 'mate' && !ref.clone && kind() === 'run')) { // 手指較粗：附近的目標也算
      const rn = kind() === 'run'; let bd = rn ? 38 : 24; const list = rn ? [boss, ...clones.filter(c => c.runner)] : [boss, ...crowd, ...bears, ...decoys]; for (const q of list) { v3.copy(q.g.position); v3.y += q.y; v3.project(cam); const d = Math.hypot((v3.x + 1) / 2 * W - px, (1 - v3.y) / 2 * H - py); if (d < bd) { bd = d; ref = q; } } }
    if (!ref || ref.type === 'wall') { Sound.play('tap'); return; }
    idleT = 0; $('#tip').classList.remove('on');
    if (ref === boss) return hitBoss();
    if (ref.clone && (kind() === 'clone' || ref.runner)) { if (ref.runner && ref.stun <= 0) ref.stun = .9; return wrong(ref, pick(SAY.wrong)); }
    if (ref.reader && kind() === 'paper') return wrong(ref, pick(SAY.wpaper));
    if (ref.kind === 'decoy') { const t = pick(SAY['w' + ref.type]); if (kind() === ref.type) return wrong(ref, t); hop(ref, 1); say(ref, t); Sound.play('boing'); return; }
    if (ref.story && kind() !== 'run') return tell(ref);
    if (ref.kind === 'mate') return ask(ref);
    if (ref.kind === 'bear') { if (kind() === 'bear') return wrong(ref, pick(SAY.bear)); hop(ref, 1); say(ref, pick(SAY.bear)); Sound.play('boing'); return; }
    hop(ref, 1); const p = ref.g.position; const S = { pot: 'rustle', box: 'thud', vend: 'clank', wc: 'knock', board: 'rustle', moto: 'horn', tree: 'rustle', cart: 'pop', shower: 'whoosh', tool: 'beep', robot: 'beep', wafer: 'ding', cooker: 'thud', fridge: 'thud', tray: 'clank', car: 'horn', guard: 'knock', pay: 'beep', speaker: 'drum', gift: 'rustle', drum: 'drum', lotto: 'clank' }; Sound.play(S[ref.type] || 'pop');
    if (ref.cat && kittyT > 3) { kittyT = 0; kittyP = p; catOut = true; Sound.play('meow'); say(ref, '喵。（請關門）'); } else say(ref, pick(SAY[ref.type]));
    if (ref.type === 'tree') burst(p.x, 3, p.z, 16, { v: 2, up: 1.4, g: 4, life: 1.3, s: .13, c: ['#6cc174', '#83cf7c', '#ff7a59'], flat: 1 }); if (ref.type === 'pot') burst(p.x, 1, p.z, 9, { v: 1.6, up: 2.4, g: 6, life: .9, s: .1, c: ['#6cc174', '#4d9f5e'], flat: 1 }); if (ref.type === 'vend') burst(p.x, .5, p.z + .5, 3, { v: .8, up: 3, g: 9, life: 1, s: .13, c: ['#ffc93c', '#ff8fa3'] }); if (ref.type === 'box') burst(p.x, .8, p.z, 7, { v: 1.4, up: 2.6, g: 7, life: .8, s: .08, c: ['#fff', '#efcf9b'] });
  }
  function tell(p) { // 有名字的同事：三句話，最後給獎勵
    hop(p, 1); Sound.play('boing'); const L = p.story.l, i = Math.min(p.line, 2); if (p.line > 2) { const t = pick(SAY.again); say(p, t); Sound.talk(p.pitch, t.length); return; }
    say(p, L[i], 2.4); Sound.talk(p.pitch, L[i].length); p.line++; if (p.line === 3) { if (!Store.mates[p.story.n]) { Store.mates[p.story.n] = 1; save(); fresh.push('同事 ' + p.story.n); } Sound.play('ding'); if (p.story.g === 'time') addTime(5); else pointAt(p, 0); }
  }
  function pointAt(p, off) {
    const b = boss.g.position, g = p.g.position; p.face = Math.atan2(b.x - g.x, b.z - g.z) + off; p.point = 2.2;
    arrowT = 0; arrows.forEach((m, i) => { m.position.set(g.x + Math.sin(p.face) * (.8 + i * .42), .09, g.z + Math.cos(p.face) * (.8 + i * .42)); m.rotation.y = p.face + Math.PI; });
  }
  function ask(p) {
    hop(p, 1); Sound.play('boing'); const b = boss.g.position, g = p.g.position, d = Math.hypot(b.x - g.x, b.z - g.z);
    if (kind() === 'run') { say(p, pick(SAY.run), 1.2); Sound.talk(p.pitch * 1.3, 4); return; }
    if (p.nap && !p.awake) { if (++p.lazy < 2) { say(p, pick(SAY.nap)); return; } p.awake = true; say(p, pick(SAY.wake)); Sound.talk(p.pitch * 1.4, 6); pointAt(p, 0); p.asked = round; return; }
    if (p.asked === round) { const t = pick(SAY.again); say(p, t); Sound.talk(p.pitch, t.length); return; }
    if (askLeft <= 0) { const t = pick(SAY.full); say(p, t); Sound.talk(p.pitch, t.length); return; }
    askLeft--; updHud(); p.asked = round; asks++; const t = pick(p.liar ? SAY.lie : d < 2.3 ? SAY.near : d < 7 ? SAY.mid : SAY.far); say(p, t); Sound.talk(p.pitch, t.length); if (p.liar) p.lied = round; pointAt(p, p.liar ? Math.PI + rnd(-.5, .5) : d < 2.3 ? 0 : rnd(-.3, .3));
  }
  function hitBoss() {
    if (kind() !== 'run') { return caught(); } if (boss.stun > 0) return; boss.hp--; const p = boss.g.position; shake = .12; navigator.vibrate && navigator.vibrate(35); confetti(p.x, 1.4, p.z, 18); stamp(['抓到了！', '再一下！', '第一下！'][boss.hp]);
    crowd.forEach(c => { if (c.g.position.distanceTo(p) < 4) hop(c, .9); });
    if (boss.hp <= 0) { round = ROUNDS.length; updHud(); Sound.play('gotcha'); return win(); } Sound.play('slip'); boss.stun = .95; say(boss, pick(SAY.slip), 1.1, 'boss');
  }
  function ring(x, y) { const e = document.createElement('div'); e.className = 'ring'; e.style.left = x + 'px'; e.style.top = y + 'px'; bw.appendChild(e); setTimeout(() => e.remove(), 420); }

  /* ---------- 手勢 ---------- */
  const ptr = new Map(); let moved = 0, pinch = 0, mid = null, multi = false; const cv = $('#c');
  function panBy(dx, dy) { const s = cur.dist * .00062 * (800 / H) * 1.0, c = Math.cos(cur.az), n = Math.sin(cur.az); view.tx = clamp(view.tx - (dx * c + dy * n) * s, -6, 6); view.tz = clamp(view.tz - (-dx * n + dy * c) * s, -6, 6); }
  cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ev && ev.k === 'dark') torch(e.clientX, e.clientY - 30); if (ptr.size === 1) { moved = 0; multi = false; view.vaz = 0; } else { multi = true; pinch = 0; } });
  cv.addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (st !== 'play') return; if (ev && ev.k === 'dark') torch(e.clientX, e.clientY - 30); moved += Math.abs(dx) + Math.abs(dy);
    if (ptr.size === 1) { if (moved > 9 && !multi) { view.az = clamp(view.az - dx * .0062, -1.62, 1.62); view.vaz = -dx * .0062; view.pol = clamp(view.pol - dy * .004, .5, 1.28); $('#tip').classList.remove('on'); } }
    else { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (pinch) { view.dist = clamp(view.dist * pinch / d, 15, fit); panBy((m[0] - mid[0]) * 1.6, (m[1] - mid[1]) * 1.6); } pinch = d; mid = m; }
  });
  const up = e => { if (!ptr.delete(e.pointerId)) return; if (e.type === 'pointerup' && !multi && moved <= 9) tap(e.clientX, e.clientY); if (ptr.size < 2) pinch = 0; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); if (st === 'play') view.dist = clamp(view.dist * (1 + e.deltaY * .001), 15, fit); }, { passive: false });
  for (const ev of ['gesturestart', 'touchmove']) document.addEventListener(ev, e => { if (e.target === cv || ev === 'gesturestart') e.preventDefault(); }, { passive: false });

  /* ---------- 每幀 ---------- */
  function squash(o, t, k) { // 果凍彈跳
    if (t > .75) return 0; const j = Math.max(0, Math.sin(Math.min(1, t / .38) * Math.PI)) * .55 * k, q = Math.sin(t * 26) * Math.exp(-t * 6) * .2 * k; o.scale.set(o.userData.s * (1 - q * .6), o.userData.s * (1 + q), o.userData.s * (1 - q * .6)); return j;
  }
  function animate(dt) {
    now += dt; world.clouds.forEach((c, i) => { c.position.x = c.userData.x + Math.sin(now * .12 + i * 2) * 1.2; });
    const cp = centerP, tw = cp.t; cp.t += dt; if (world.spin) { const v = dt * (tw < 1.2 ? 9 : .7); if (world.C.spinX) world.spin.rotation.x += v; else world.spin.rotateY(v); } if (world.C.center === 'cooker') world.crown.position.y = tw < .9 ? Math.abs(Math.sin(tw * 11)) * .5 * (1 - tw) : Math.abs(Math.sin(now * 5)) * .025; world.crown.rotation.z = Math.sin(now * .9) * .012 + (tw < 1 ? Math.sin(tw * 24) * Math.exp(-tw * 4) * .09 : 0);
    for (const p of crowd) {
      const g = p.g, u = p.u; if (!g.userData.s) g.userData.s = g.scale.x; p.t += dt; let y = squash(g, p.t, p.k || 1); if (p.t > .75) g.scale.setScalar(g.userData.s);
      const b = Math.sin(now * 2.4 + p.ph); let ar = u.rx, al = u.lx, zr = .22, zl = -.22;
      if (p.walk) { const w = p.walk, run = round >= ROUNDS.length - 1 && (st === 'play' || st === 'win'); w.cr = damp(w.cr || w.r, run ? 4.02 : w.r, 4, dt); const sp = run ? 0 : w.v; w.a += sp * dt; g.position.x = Math.sin(w.a) * w.cr; g.position.z = Math.cos(w.a) * w.cr; if (!run) { p.ry = w.a + (w.v > 0 ? Math.PI / 2 : -Math.PI / 2); y += Math.abs(Math.sin(now * 6 + p.ph)) * .06; if (!u.rx) ar = Math.sin(now * 6 + p.ph) * .6; if (!u.lx) al = -Math.sin(now * 6 + p.ph) * .6; g.rotation.z = Math.sin(now * 6 + p.ph) * .035; } else g.rotation.z = 0; }
      if (kind() === 'run' && st === 'play' && !p.runner) p.face = Math.atan2(boss.g.position.x - g.position.x, boss.g.position.z - g.position.z);
      if (p.point > 0) { p.point -= dt; ar = -1.55 + Math.sin(now * 14) * .06; if (p.point <= 0) p.face = undefined; } else if (st === 'play' && kind() !== 'run' && !(p.point > 0)) p.face = undefined;
      if (p.mark) { p.mark.visible = st === 'play' && p.line < 3 && kind() !== 'run'; p.mark.position.y = 2.08 + Math.sin(now * 4 + p.ph) * .06; p.mark.rotation.y = cur.az - g.rotation.y; }
      if (!p.walk && !p.runner && (p.go || p.moving)) { // 搶便當：跑過去再跑回來
        const q = p.go || p.home, dx = q[0] - g.position.x, dz = q[1] - g.position.z, d = Math.hypot(dx, dz), v = 5.2 * dt; if (d > .06) { p.moving = 1; const k = Math.min(1, v / d); g.position.x += dx * k; g.position.z += dz * k; p.face = Math.atan2(dx, dz); y += Math.abs(Math.sin(now * 15 + p.ph)) * .16; ar = -2.4; al = -2.4; } else if (p.go) { p.face = Math.atan2(-5.4 - g.position.x, -1.4 - g.position.z); y += Math.abs(Math.sin(now * 9 + p.ph)) * .12; ar = -2.6 + b * .3; } else p.moving = 0;
      }
      if (p.runner && st === 'play') { // 分身一起跑
        if (p.stun > 0) { p.stun -= dt; g.rotation.x = -.5 * Math.sin((p.stun / .9) * Math.PI); al = ar = -2.9; } else { p.turn -= dt; if (p.turn < 0) { p.turn = rnd(1.1, 2.8); p.runV *= -1; } p.runA += p.runV * (.98 + (3 - boss.hp) * .24) * dt; p.ry = p.runA + (p.runV > 0 ? Math.PI / 2 : -Math.PI / 2); g.rotation.x = 0; y += Math.abs(Math.sin(now * 17 + p.ph)) * .17; ar = -2.8 + Math.sin(now * 17 + p.ph) * .4; al = -2.8 - Math.sin(now * 17 + p.ph) * .4; }
        g.position.x = Math.sin(p.runA) * p.lane; g.position.z = Math.cos(p.runA) * p.lane; p.face = undefined;
      } else if (p.clone) g.rotation.x = 0;
      if (p.cheer) { p.face = Math.atan2(boss.g.position.x - g.position.x, boss.g.position.z - g.position.z); y += Math.abs(Math.sin(now * 7 + p.ph)) * .34; ar = -2.8 + b * .2; al = -2.8 - b * .2; }
      g.rotation.y = angDamp(g.rotation.y, p.face === undefined ? p.ry : p.face, 9, dt); g.position.y = .05 + y; u.body.scale.y = 1 + b * .014; u.head.position.y = .93 + b * .012; u.head.rotation.z = Math.sin(now * .7 + p.ph * 3) * .07; u.head.rotation.y = p.face === undefined ? Math.sin(now * .43 + p.ph * 5) * .4 : 0; const nz = p.nap && !p.awake && !p.go && !p.cheer; u.head.rotation.x = nz ? .34 + Math.sin(now * 1.6 + p.ph) * .08 : 0; if (nz) u.head.rotation.y = 0;
      u.armR.rotation.x = damp(u.armR.rotation.x, ar, 12, dt); u.armL.rotation.x = damp(u.armL.rotation.x, al, 12, dt); u.armR.rotation.z = zr; u.armL.rotation.z = zl;
    }
    const dance = (g, u, ph, sp = 5) => { const s = Math.sin(now * sp + ph); g.rotation.z = s * .1; g.position.y = .05 + Math.abs(Math.cos(now * sp + ph)) * .1; u.armL.rotation.z = -.9 - s * .7; u.armR.rotation.z = .9 - s * .7; u.head.rotation.z = -s * .12; };
    for (const b of bears) { b.g.userData.s = .98; b.t += dt; dance(b.g, b.u, 0); const y = squash(b.g, b.t, 1); if (b.t > .75) b.g.scale.setScalar(.98); b.g.position.y += y; }
    for (const d of decoys) { d.t += dt; const g = d.g, T0 = (now + d.ph) % 5.5, mv = T0 > 2.6 && T0 < 4, q = mv ? Math.abs(Math.sin((T0 - 2.6) * 11.2)) : 0; g.userData.s = 1; const y = squash(g, d.t, 1); if (d.t > .75) g.scale.setScalar(1); g.position.y = .05 + y + q * .11; g.rotation.z = mv ? Math.sin((T0 - 2.6) * 11.2) * .08 : 0; }
    for (const p of world.props) { if (p.t > 2) continue; p.t += dt; const g = p.g; if (!g.userData.s) g.userData.s = g.scale.x; const y = squash(g, p.t, .7); if (p.t > .75) g.scale.setScalar(g.userData.s); g.position.y = p.y0 + (p.type === 'wc' || p.type === 'board' || p.type === 'vend' ? 0 : y * .7); g.rotation.z = p.t < .9 ? Math.sin(p.t * 34) * Math.exp(-p.t * 5) * .09 : 0; }
    kittyT += dt; if (kittyT < 2.2 && kittyP) { kitty.visible = true; const t = kittyT / 2.2, a = Math.min(1, t * 1.25); kitty.position.set(kittyP.x + a * 1.1, kittyP.y + .5 + Math.sin(a * Math.PI) * 1.3 - a * .5, kittyP.z + a * .9); kitty.rotation.y = 1 + (t > .8 ? now * 6 : 0); kitty.scale.setScalar(t > .9 ? (1 - t) * 10 : Math.min(1, t * 8)); } else kitty.visible = false;
    if (UMB.visible) { const q = new T.Quaternion(), m = new T.Matrix4(), sc = new T.Vector3(1, 1, 1), v = new T.Vector3(), L = [...crowd, ...bears]; UMB.count = L.length; L.forEach((c, i) => { const g = c.g.position; v.set(g.x + .1, g.y + (c.kind === 'bear' ? 1.75 : 1.5), g.z); q.setFromEuler(new T.Euler(Math.sin(now * 2 + i) * .1, i, .08)); sc.setScalar(c.g.visible ? 1.12 : 0); UMB.setMatrixAt(i, m.compose(v, q, sc)); }); UMB.instanceMatrix.needsUpdate = true; rain.forEach((r, i) => { r.position.y = ((-now * 13 + i * 11) % 22 + 22) % 22 - 11; }); }
    bossAnim(dt, dance);
    if (st === 'win') finale(dt);
    const q = new T.Quaternion(), m = new T.Matrix4(), e = new T.Euler(), s = new T.Vector3(); for (let i = 0; i < PN; i++) { const p = parts[i]; if (p.life <= 0) { if (p.on) { p.on = 0; pmesh.setMatrixAt(i, m.makeScale(0, 0, 0)); } continue; } p.on = 1; p.life -= dt; const k = clamp(p.life / p.max, 0, 1); p.v.y -= p.g * dt; if (p.smoke) p.v.multiplyScalar(Math.exp(-dt * 3.2)); p.p.addScaledVector(p.v, dt); if (p.p.y < .08 && !p.smoke) { p.p.y = .08; p.v.multiplyScalar(.3); } const z = p.smoke ? p.s * Math.sin(Math.min(1, (1 - k) * 2.2 + .25) * Math.PI / 2) * Math.min(1, k * 2) : p.s * Math.min(1, k * 4); s.set(z, z, p.flat ? z * .25 : z); m.compose(p.p, q.setFromEuler(e.set(p.r + now * (p.flat ? 7 : 0), p.r, now * (p.flat ? 5 : 0))), s); pmesh.setMatrixAt(i, m); } pmesh.instanceMatrix.needsUpdate = true;
    arrowT += dt; arrows.forEach((a, i) => { const t = arrowT - i * .07; a.material.opacity = t < 0 || t > 1.9 ? 0 : Math.min(1, t * 8) * Math.min(1, (1.9 - t) * 2) * (.65 + .35 * Math.sin(now * 10 - i)); });
  }
  function bossAnim(dt, dance) {
    const g = boss.g, u = boss.u, hidden = st === 'play' && kind() !== 'run'; boss.hideT += dt; let ax = 0, bx = 0;
    boss.paper.position.y = 1.27; boss.box.position.y = boss.pot.position.y = 0; boss.box.rotation.z = boss.pot.rotation.z = 0; boss.body.position.x = 0;
    if (st === 'title') { const s = Math.sin(now * 5); boss.body.position.y = Math.abs(s) * .1; g.rotation.z = Math.sin(now * 2.5) * .07; u.head.rotation.z = -Math.sin(now * 2.5) * .12; ax = -2.7 + Math.sin(now * 10) * .25; u.armL.rotation.z = -.9; }
    else if (st !== 'play' || kind() !== 'run') g.rotation.z = 0;
    if (hidden) {
      const T0 = boss.hideT % 5.5;
      if (boss.mode === 'paper') { ax = bx = -1.45; const pk = T0 > 3.6 && T0 < 4.7 ? Math.sin((T0 - 3.6) / 1.1 * Math.PI) : 0; boss.paper.position.y = 1.27 - Math.min(1, pk * 1.6) * .3; u.head.rotation.y = pk ? Math.sin(now * 9) * .35 : 0; boss.body.position.x = 0; }
      if (boss.mode === 'box' || boss.mode === 'pot') { const o = boss[boss.mode], mv = T0 > 2.6 && T0 < 4.2; if (mv) { const q = Math.abs(Math.sin((T0 - 2.6) * 11.8)); o.position.y = q * .12; o.rotation.z = Math.sin((T0 - 2.6) * 11.8) * .09; const a = boss.hideT / 5.5 | 0; g.position.x = damp(g.position.x, boss.home[0] + Math.sin(a * 2.2) * .28, 2, dt); g.position.z = damp(g.position.z, boss.home[1] + Math.cos(a * 2.2) * .28, 2, dt); }
        boss.eyes.position.x = Math.sin(now * 1.7) * .05; boss.eyes.scale.y = Math.sin(now * 2.1) > .97 ? .1 : 1; }
      if (boss.mode === 'bear') { dance(boss.bear, boss.bear.userData, .5, 4.6); boss.bear.position.y -= .05; }
      if (boss.mode === 'plain') { const b = Math.sin(now * 2.4); u.head.rotation.y = Math.sin(now * .43) * .5; u.head.rotation.z = Math.sin(now * .7) * .07; u.body.scale.y = 1 + b * .014; }
      boss.sneeze -= dt; if (boss.sneeze < 0) { boss.sneeze = 15; Sound.play('sneeze'); say(boss, '哈……哈啾！', 1.7, 'boss'); boss.t = 0; burst(g.position.x, 1.5, g.position.z, 8, { v: 1.4, up: 2, g: 3, life: .8, s: .12, c: ['#fff'], smoke: 1 }); }
      boss.t += dt; g.userData.s = 1; squash(g, boss.t, .9); if (boss.t > .75) g.scale.setScalar(1);
    }
    if (st === 'play' && kind() === 'run') {
      if (boss.stun > 0) { boss.stun -= dt; const k = 1 - boss.stun / .95; boss.body.rotation.y = k * TAU * 2; boss.body.rotation.x = -Math.sin(k * Math.PI) * .9; boss.body.position.y = Math.sin(k * Math.PI) * .5; ax = bx = -2.9; if (boss.stun <= 0) { boss.runV *= -1; boss.body.rotation.set(0, 0, 0); smoke(g.position.x, g.position.z, 7); } }
      else { boss.turn -= dt; if (boss.turn < 0) { boss.turn = rnd(1.2, 2.8); boss.runV *= -1; smoke(g.position.x, g.position.z, 5); } const v = 1.05 + (3 - boss.hp) * .24; boss.runA += boss.runV * v * dt; g.position.set(Math.sin(boss.runA) * 3.02, .05, Math.cos(boss.runA) * 3.02); g.rotation.y = angDamp(g.rotation.y, boss.runA + (boss.runV > 0 ? Math.PI / 2 : -Math.PI / 2), 14, dt); boss.body.rotation.x = .24; boss.body.rotation.z = Math.sin(now * 17) * .13; boss.body.position.y = Math.abs(Math.sin(now * 17)) * .17; ax = -2.8 + Math.sin(now * 17) * .4; bx = -2.8 - Math.sin(now * 17) * .4; if (rnd() < dt * 11) burst(g.position.x, .15, g.position.z, 1, { v: .5, up: .6, g: 0, life: .5, s: .2, c: ['#fff', '#ffe9cf'], smoke: 1 }); }
    }
    if (st === 'catch') { g.rotation.y = angDamp(g.rotation.y, cur.az, 12, dt); const s = Math.exp(-stT * 3); boss.body.position.y = Math.abs(Math.sin(stT * 12)) * .45 * s; ax = stT < .8 ? -2.9 : -1.5 + Math.sin(now * 13) * .35; bx = stT < .8 ? -2.9 : -1.5 - Math.sin(now * 13) * .35; u.head.rotation.z = Math.sin(now * 20) * .12 * s; const kn = boss.knock = Math.max(0, (boss.knock || 0) - dt * 2.6); boss.body.rotation.x = -kn * .55; boss.body.rotation.z = kn * .4 * (boss.kdir || 1); boss.body.position.y += Math.sin(Math.min(1, kn) * Math.PI) * .22; if (kn > .1) ax = bx = -2.6; }
    if (st === 'win') { g.rotation.y = angDamp(g.rotation.y, cur.az, 9, dt); boss.body.rotation.set(0, 0, 0); boss.body.position.y = 0; ax = bx = endId === 'speak' ? -.9 + Math.sin(now * 6) * .5 : endId === 'cat' ? -.6 : -2.7; u.head.rotation.x = endId === 'speak' ? 0 : .22; g.position.y = .05; g.position.x = 0; u.head.rotation.z = Math.sin(now * 3) * .1; } else u.head.rotation.x = 0;
    if (st === 'jump' && jumpV) { jumpV.y += dt; const t = jumpV.y; if (t < .22) { g.scale.set(1.18, .7, 1.18); } else { const k = (t - .22) / .75; g.scale.set(.9, 1.2, .9); g.position.y = .05 + k * 15; g.position.x += jumpV.dir * dt * (jumpV.blast ? 9 : 3); boss.body.rotation.y = k * 14; if (jumpV.blast) { boss.body.rotation.x = k * 19; g.position.z -= dt * 12; } if (rnd() < .8) burst(g.position.x, g.position.y, g.position.z, 1, { v: .3, up: .2, g: 0, life: .6, s: .3, c: ['#fff', '#ffe3ea'], smoke: 1 }); if (k >= 1) { const cb = jumpV.cb; if (jumpV.blast) { const e = $('#star'); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); Sound.play('ting'); } jumpV = null; g.visible = false; boss.body.rotation.set(0, 0, 0); cb(); } } ax = bx = -3; }
    u.armR.rotation.x = damp(u.armR.rotation.x, ax, 16, dt); u.armL.rotation.x = damp(u.armL.rotation.x, bx, 16, dt); if (st !== 'title') { u.armR.rotation.z = .25; u.armL.rotation.z = -.25; }
  }
  let bubTalkT = 3;
  function logic(dt) {
    stT += dt;
    if (st === 'title') { clearSight(true); view.az = .1 + Math.sin(now * .35) * .25; boss.g.rotation.y = view.az * .8; }
    if (st === 'intro' && stT > 1.1) jumpAway(() => { show('#hud', true); Sound.play('poof'); hide(); if (round === 0) $('#tip').classList.add('on'); });
    if (st === 'play') {
      time -= dt; used += dt; idleT += dt; const s = Math.max(0, time); $('#time').textContent = Math.ceil(s); $('#timer').classList.toggle('hot', s <= 15); $('#bar').style.transform = `scaleX(${clamp(s / START_TIME, 0, 1)})`; if (s <= 10 && Math.ceil(s) !== lastTick) { lastTick = Math.ceil(s); Sound.play('tick'); }
      if (!ptr.size) { view.vaz *= Math.exp(-dt * 4.5); view.az = clamp(view.az + view.vaz * dt * 45, -1.62, 1.62); }
      bubTalkT -= dt; if (bubTalkT < 0 && kind() !== 'run') { bubTalkT = rnd(3.5, 6); const c = pick(crowd); if (bubs.length < 2 && !c.story && !(c.nap && !c.awake) && !bubs.some(b => b.ref === c)) say(c, pick(SAY.idle), 2.2, 'soft'); }
      eventTick(dt); if (time <= 0) { stopEvent(); Sound.play('lose'); Sound.fast(false); setState('lose'); endCard(false); }
    }
    if (st === 'catch') {
      if (!dg && stT > 1) openDodge();
      if (dg) { dodgeTick(dt); if (dg.t <= 0) { if (!dg.done) closeDodge(false); else { const bl = dg.blast; dg = null; Sound.duck(false); clearBubs(); round++; updHud(); jumpAway(() => { Sound.play('thud'); hide(); }, bl); } } }
    }
    if (st === 'jump' && jumpV && jumpV.y > .3) { view.ty = damp(view.ty, 4, 3, dt); }
    if (st === 'win') { view.az += dt * .07; if (stT > 2.05 && !snapped) { snapped = true; renderer.shadowMap.needsUpdate = true; frame3D(); snap.width = renderer.domElement.width; snap.height = renderer.domElement.height; snap.getContext('2d').drawImage(renderer.domElement, 0, 0); } if (rnd() < dt * 3) confetti(boss.g.position.x + rnd(-3, 3), 2, boss.g.position.z + rnd(-3, 3), 9); if (stT > 4.4) { setState('end'); endCard(true); } }
  }
  function bubbles(dt) { for (let i = bubs.length - 1; i >= 0; i--) { const b = bubs[i]; b.t -= dt; if (b.t <= 0) { b.el.remove(); bubs.splice(i, 1); continue; } v3.copy(b.ref.g.position); v3.y += (b.ref.h || 1.7) * (b.ref === boss && boss.mode === 'box' ? .62 : 1) + .18; v3.project(cam); const hw = b.el.offsetWidth / 2 + 8, x = (v3.x + 1) / 2 * W, y = (1 - v3.y) / 2 * H, cx = clamp(x, hw, W - hw); b.el.style.transform = `translate(${cx.toFixed(1)}px,${Math.max(st === 'play' ? 150 : 70, y).toFixed(1)}px)`; b.el.style.setProperty('--tail', clamp(x - cx, -hw + 26, hw - 26).toFixed(0) + 'px'); } }
  function frame3D() { renderer.render(scene, cam); }
  function step(dt) { logic(dt); animate(dt); camera(dt, st === 'catch' || st === 'win' ? 5 : st === 'play' && stT > .8 ? 14 : 4); bubbles(dt); }

  /* ---------- 圖鑑、選場景 ---------- */
  let tab = 'cards';
  function openBook() {
    const all = [...CARDS.l.map(t => ['l', t]), ...CARDS.r.map(t => ['r', t]), ...CARDS.n.map(t => ['n', t])], own = all.filter(c => Store.cards[c[1]]).length, E = Object.keys(ENDS), eo = E.filter(k => Store.ends[k]).length, mo = MATES.filter(m => Store.mates[m.n]).length;
    $('#tabs').innerHTML = [['cards', `金句 ${own}/${all.length}`], ['ends', `結局 ${eo}/${E.length}`], ['mates', `同事 ${mo}/${MATES.length}`]].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('');
    const g = $('#grid'); g.className = tab; g.innerHTML = ''; const add = (cls, a, b, c) => { const d = document.createElement('div'); d.className = 'cd ' + cls; for (const [q, t] of [['i', a], ['b', b], ['span', c]]) if (t) { const e = document.createElement(q); e.textContent = t; d.appendChild(e); } g.appendChild(d); };
    if (tab === 'cards') all.forEach(([r, t]) => { const n = Store.cards[t]; add(n ? r : r + ' no', RARE[r], n ? t : '？？？', n > 1 ? '×' + n : ''); });
    if (tab === 'ends') E.forEach(k => { const o = Store.ends[k]; add(o ? 'l' : 'no', o ? '×' + o : '未解鎖', o ? ENDS[k][0] : '？？？', o ? ENDS[k][1] : k === 'cat' ? '提示：有個紙箱裡不是文件' : '提示：跟你問倒幾題有關'); });
    if (tab === 'mates') MATES.forEach(m => { const o = Store.mates[m.n]; add(o ? 'r' : 'no', o ? '聽完了' : '未聽完', o ? m.n : '？？？', o ? m.l.join('／') : '提示：頭上有黃色泡泡'); });
    show('#book', true);
  }
  $('#tabs').addEventListener('click', e => { const t = e.target.dataset.t; if (t) { tab = t; Sound.init(); Sound.play('tap'); openBook(); $('#grid').scrollTop = 0; } });
  document.querySelectorAll('.btn-book').forEach(b => { b.onclick = openBook; }); $('#btn-close').onclick = () => show('#book', false);
  const pickUI = () => { $('#stage-n').textContent = stage.name; const b = Store.best[stage.id]; $('#stage-b').textContent = b ? `最佳 ${b} 秒` : `${STAGES.indexOf(stage) + 1}／${STAGES.length}　還沒通關`; };
  function turn(d) { Sound.init(); Sound.play('pop'); const n = (STAGES.indexOf(stage) + d + STAGES.length) % STAGES.length; $('#wipe').classList.add('on'); setTimeout(() => { loadStage(n); if (st === 'title') toTitle(); pickUI(); requestAnimationFrame(() => $('#wipe').classList.remove('on')); }, TEST ? 0 : 200); }
  $('#st-l').onclick = () => turn(-1); $('#st-r').onclick = () => turn(1); $('#btn-home').onclick = () => { clearBubs(); toTitle(); pickUI(); };

  /* ---------- 排行榜 ---------- */
  let rkStage = 'plaza', rkReq = 0;
  const SHORT = { plaza: '中庭', clean: '無塵室', canteen: '餐廳', parking: '停車場', party: '尾牙' };
  function drawBoard(d) {
    const g = $('#rk-list'); g.innerHTML = ''; const row = (r, me) => { const e = document.createElement('div'); e.className = 'rk' + (me ? ' me' : '') + (r.pos < 4 ? ' t' + r.pos : ''); for (const [q, t] of [['i', r.pos], ['b', r.nick], ['span', '問倒 ' + r.solved + ' 題'], ['u', (+r.seconds).toFixed(1) + ' 秒']]) { const n = document.createElement(q); n.textContent = t; e.appendChild(n); } g.appendChild(e); return e; };
    if (!d.top.length) return note('還沒有人登錄，快去搶第一名！'); let mine = null; d.top.forEach(r => { const e = row(r, r.me); if (r.me) mine = e; }); if (d.me && !mine) { const h = document.createElement('p'); h.textContent = '⋯'; g.appendChild(h); mine = row(d.me, true); }
    $('#rk-foot').textContent = d.me ? `你是第 ${d.me.pos} 名，共 ${d.total} 人` : `共 ${d.total} 人登錄`; $('#rk-del').style.display = d.me ? '' : 'none'; if (mine) mine.scrollIntoView({ block: 'center' });
  }
  function note(t) { $('#rk-list').innerHTML = '<p></p>'; $('#rk-list p').textContent = t; $('#rk-foot').textContent = ''; $('#rk-del').style.display = 'none'; }
  async function openBoard(id, data) {
    rkStage = id; $('#rk-tabs').innerHTML = STAGES.map(q => `<button data-s="${q.id}" class="${q.id === id ? 'on' : ''}">${SHORT[q.id]}</button>`).join(''); show('#board', true); const req = ++rkReq; if (data) return drawBoard(data);
    note('讀取中…'); try { const d = await Rank.top(id); if (req === rkReq) drawBoard(d); } catch (e) { if (req === rkReq) note(e.message); }
  }
  $('#rk-tabs').addEventListener('click', e => { const t = e.target.dataset.s; if (t) { Sound.init(); Sound.play('tap'); openBoard(t); } });
  document.querySelectorAll('.btn-rank').forEach(b => { b.onclick = () => openBoard(stage.id); }); $('#rk-close').onclick = () => show('#board', false);
  let delArm = 0; $('#rk-del').onclick = async () => { const b = $('#rk-del'); if (Date.now() - delArm > 4000) { delArm = Date.now(); b.textContent = '確定刪除所有場景？再按一次'; setTimeout(() => { b.textContent = '刪除我的紀錄'; }, 4000); return; } delArm = 0; b.textContent = '刪除我的紀錄'; try { await Rank.remove(); $('#nick').value = ''; openBoard(rkStage); } catch (e) { note(e.message); } };
  const signMsg = (t, bad) => { const e = $('#sign-msg'); e.textContent = t; e.classList.toggle('bad', !!bad); };
  function signReset(ok) { $('#sign').style.display = ok ? '' : 'none'; $('#sign').classList.remove('done'); $('#nick').value = Rank.nick; $('#btn-sign').disabled = false; $('#btn-sign').textContent = '登錄'; signMsg(`登錄「${stage.name}」排行，請用暱稱，不要用真名`); }
  async function sign(e) {
    e.preventDefault(); if ($('#sign').classList.contains('done')) return openBoard(stage.id); const n = $('#nick').value.trim(), b = $('#btn-sign'), id = stage.id; if (!n) { signMsg('先取一個暱稱', 1); $('#nick').focus(); return; } $('#nick').blur(); b.disabled = true; b.textContent = '…'; signMsg('登錄中…');
    try { const d = await Rank.submit(id, n, { t: result.t, solved, combo: maxCombo }); $('#sign').classList.add('done'); b.disabled = false; b.textContent = '看排行'; signMsg(`登錄成功！目前第 ${d.me ? d.me.pos : '—'} 名`); Sound.play('ding'); setTimeout(() => { if (st === 'end' && stage.id === id) openBoard(id, d); }, 500); } catch (x) { b.disabled = false; b.textContent = '登錄'; signMsg(x.message, 1); Sound.play('buzz'); }
  }
  $('#sign').addEventListener('submit', sign);

  /* ---------- 開場教學：先示範一次，再換玩家試一次 ---------- */
  let tutRun = 0;
  function tutorial(after) {
    const run = ++tutRun, area = $('#tut-area'), hand = $('#tut .hand'), alive = () => run === tutRun, wait = ms => new Promise((r, no) => setTimeout(() => alive() ? r() : no('stop'), ms));
    const head = (n, a, b) => { $('#tut-n').textContent = n + '／3'; $('#tut-h').textContent = a; $('#tut-s').textContent = b; };
    const mode = you => { const e = $('#tut-mode'); e.textContent = you ? '換你試試！' : '看示範'; e.classList.toggle('you', you); }, clear = () => { area.innerHTML = ''; hand.classList.remove('on', 'press'); };
    const at = (x, y, ms) => { hand.style.transition = `left ${ms}ms ease-in-out,top ${ms}ms ease-in-out,opacity .2s`; hand.style.left = x + 'px'; hand.style.top = y + 'px'; };
    const SET1 = [['會後再說明', 27, 26, 1], ['這題很好', 74, 48, 1], ['我在開會', 32, 74, 1]], SET2 = [['懂的都懂', 34, 20, 2], ['我不是在躲，我是在佈局', 50, 64, 3]];
    const put = (set, cb) => set.map(([t, x, y, hp], i) => { const b = document.createElement('button'), q = document.createElement('s'); b.className = 'dg' + (hp === 3 ? ' gold' : hp === 2 ? ' rare' : ''); b.textContent = t; badge(q, hp); b.appendChild(q); b.style.left = x + '%'; b.style.top = y + '%'; b.style.setProperty('--r', [-5, 4, -3][i] + 'deg'); b.style.animationDelay = i * .1 + 's'; b.hp = hp; if (cb) b.addEventListener('pointerdown', e => { e.preventDefault(); if (b.hp > 0 && knock(b) === 0) cb(); }); else b.style.pointerEvents = 'none'; area.appendChild(b); return b; });
    let beat = 0; const knock = b => { b.hp--; if (b.hp > 0) { badge(b.lastChild, b.hp); crack(b); Sound.play('swat'); Sound.combo(++beat); hurt(); } else pop(b, ++beat); return b.hp; };
    const hurt = () => { const f = $('#tut-face'); f.classList.remove('ouch'); void f.offsetWidth; f.classList.add('ouch'); };
    const practice = async set => { clear(); mode(true); beat = 0; let left = set.length; await new Promise(r => put(set, () => { if (--left <= 0) r(); })); if (!alive()) throw 'stop'; $('#tut-mode').textContent = '漂亮！'; Sound.play('ding'); await wait(750); };
    const demo = async set => { beat = 0; const B = put(set); await wait(500); hand.classList.add('on'); for (const b of B) { at(b.offsetLeft - 8, b.offsetTop + (b.hp === 3 ? 22 : 4), 420); await wait(480); while (b.hp > 0) { hand.classList.add('press'); await wait(110); knock(b); await wait(120); hand.classList.remove('press'); await wait(b.hp > 0 ? 190 : 20); } } await wait(450); };
    const pop = (b, n) => { b.classList.add('hit'); Sound.play('swat'); Sound.combo(n); hurt(); };
    const done = () => { if (!alive()) return; tutRun++; clear(); Store.tut = 2; save(); show('#tut', false); if (after) after(); };
    $('#tut-skip').onclick = done; clear(); show('#tut', true);
    (async () => {
      head(1, '他的藉口，點破它！', '抓到他之後，看到有 ✕ 的句子就點'); mode(false); $('#tut-face').style.display = ''; at(W * .5, 260, 0); await wait(300);
await demo(SET1); await practice(SET1);
      clear(); head(2, '藍色 2 下，黃色 3 下！', '看右上角的數字，連點到它破掉'); mode(false); await wait(400); await demo(SET2); await practice(SET2);
      clear(); head(3, '會議通知，滑掉它！', '他會丟通知擋住畫面，用手指往旁邊甩'); mode(false); $('#tut-face').style.display = 'none'; Sound.play('mail');
      const c = inviteCard(INVITES[0]); c.style.top = '8%'; c.style.setProperty('--r', '-3deg'); c.style.pointerEvents = 'none'; area.appendChild(c); at(area.offsetWidth * .3, 190, 0); await wait(700); hand.classList.add('on'); await wait(350); hand.classList.add('press'); await wait(200);
      c.style.animation = 'none'; c.style.transition = 'transform .45s ease-in-out'; void c.offsetWidth; c.style.transform = 'translate(calc(-50% + 110px),6px) rotate(8deg)'; at(area.offsetWidth * .3 + 110, 196, 450); await wait(430); fling(c, 120, 10); at(area.offsetWidth * .3 + 190, 200, 200); await wait(220); hand.classList.remove('press', 'on'); await wait(600);
      clear(); mode(true); Sound.play('mail'); await new Promise(r => { const d = inviteCard(INVITES[4], r); d.style.top = '8%'; d.style.setProperty('--r', '3deg'); area.appendChild(d); }); if (!alive()) return; $('#tut-mode').textContent = '學會了！開始找人'; Sound.play('ding'); await wait(850); done();
    })().catch(() => {});
  }
  $('#btn-how').onclick = () => { Sound.start(); tutorial(); };

  /* ---------- 開場 ---------- */
  let paused = false; const pause = v => { if (v && st !== 'play' && st !== 'catch' && st !== 'jump') return; paused = v; show('#pause', v); v ? Sound.pause() : Sound.resume(); };
  const sb = $('#btn-snd'), sndIcon = () => { sb.classList.toggle('off', Sound.muted); sb.setAttribute('aria-label', Sound.muted ? '開啟聲音' : '關閉聲音'); }; sndIcon();
  sb.onclick = () => { Sound.toggle(); sndIcon(); }; $('#btn-start').onclick = () => { Sound.start(); if (Store.tut >= 2) begin(); else tutorial(begin); }; $('#btn-again').onclick = begin; $('#btn-share').onclick = share; $('#btn-pause').onclick = () => pause(true); $('#btn-resume').onclick = () => pause(false);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(true); Sound.pause(); } else if (!paused) Sound.resume(); });
  addEventListener('resize', resize);
  portrait(); loadStage(clamp(Store.stage | 0, 0, STAGES.length - 1)); toTitle(); pickUI(); Object.assign(cur, view, { az: -.5 }); resize();
  if (!TEST) { renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; }
  let odd = false, last = 0, slow = 0, frames = 0, tier = 0;
  function loop(t) { requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (paused || document.hidden) return; const dt = Math.min(.05, Math.max(0, raw)); step(dt); renderer.shadowMap.needsUpdate = (odd = !odd); frame3D(); if (raw < .2) { slow += raw; if (++frames === 70) { const a = slow / 70; if (a > .026 && tier < 3) { tier++; if (tier === 1) pr = Math.min(pr, 1.5); if (tier === 2) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } pr = Math.min(pr, 1.2); } if (tier === 3) pr = 1; resize(); } frames = 0; slow = 0; } } }
  const ready = () => { $('#loading').classList.add('gone'); if (TEST) window.__g = { step, frame3D, boss, view, cur, turn, startEvent, Store, get dg() { return dg; }, get ev() { return ev; }, finish(n, c) { round = ROUNDS.length; solved = n; catOut = !!c; clones.forEach(q => { q.runner = 0; }); win(); }, tell, stage: () => stage.id, crowd, clones, bears, decoys, readers, tap, cam, get world() { return world; }, renderer, get st() { return st; }, get round() { return round; }, get time() { return time; }, set time(v) { time = v; }, begin, pos(q) { v3.copy(q.g.position); v3.y += q.y; v3.project(cam); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H]; } }; else requestAnimationFrame(loop); };
  frame3D(); ready();
})();
