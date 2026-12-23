/* 場景：大廠午休中庭（微縮模型） */
(function () {
  const T = THREE, M = Models, { Kit, plant, carton } = Models;

  function signTexture(lines, w, h, bg, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const l of lines) { x.fillStyle = l.c || '#fff'; x.font = `900 ${l.s}px ChairFont, "PingFang TC", "Noto Sans TC", sans-serif`; x.fillText(l.t, l.x === undefined ? w / 2 : l.x, l.y, w - 20); }
    if (draw) draw(x);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function sign(tex, w, h, x, y, z, ry = 0, glow = 0) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tex, roughness: .6, emissive: glow ? '#ffffff' : '#000', emissiveMap: glow ? tex : null, emissiveIntensity: glow }));
    m.position.set(x, y, z); m.rotation.y = ry; return m;
  }

  function build(scene, id = 'plaza') {
    const props = [], obstacles = [], fixed = [], clouds = [], root = new T.Group(); scene.add(root);
    let k, crown = new T.Group(), spin = null, poles = [];
    const C = { sky: ['#6fcbe0', '#b7e6e4', '#ffe9c9', '#ffd3ae'], sun: '#fff0d2', sunI: 2.7, hemi: ['#dff4ff', '#f0b98c', 1.15], center: 'tree', hood: false, party: false, dust: '#ffffff' };
    // 可以點的道具
    function prop(type, kit, x, z, ry, h, r, o = {}) { const g = new T.Group(); g.add(kit.isGroup ? kit : kit.mesh()); g.position.set(x, .05, z); g.rotation.y = ry; root.add(g); props.push(Object.assign({ type, g, h, r, y: h / 2 }, o)); if (!o.free) obstacles.push([x, z, o.or || r + .25]); return g; }

    function deck(c) { // 地台、地磚、步道
      k = new Kit();
      k.box(17.4, .5, 17.4, c.top, 0, -.28, 0, { r: .24, seg: 4 }); k.box(17.1, .7, 17.1, c.mid, 0, -.8, 0, { r: .2, seg: 3 }); k.box(16.6, .5, 16.6, c.low, 0, -1.3, 0, { r: .24, seg: 3 });
      for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) { if ((i < 1 || i > 12) && (j < 1 || j > 12)) continue; k.cube(1.02, .1, 1.02, c.pat === 'check' ? c.tiles[(i + j) % 2] : c.tiles[(i * 7 + j * 3 + ((i * j) % 3)) % c.tiles.length], (i - 6.5) * 1.07, 0, (j - 6.5) * 1.07); }
      k.add(new T.RingGeometry(2.35, 3.75, 60), c.ring, 0, .056, 0, { rx: -Math.PI / 2 }); k.add(new T.RingGeometry(2.3, 2.38, 60), c.line, 0, .06, 0, { rx: -Math.PI / 2 }); k.add(new T.RingGeometry(3.72, 3.8, 60), c.line, 0, .06, 0, { rx: -Math.PI / 2 });
      if (c.grass) for (let i = 0; i < 90; i++) {
        const s = i % 4, u = ((i * 0.6180339) % 1) * 16.4 - 8.2, e = 8.05 + ((i * 7) % 5) * .07, [x, z] = s === 0 ? [u, e] : s === 1 ? [e, u] : s === 2 ? [-e, u] : [u, -e];
        if (i % 3) k.ball(.13 + (i % 5) * .025, i % 2 ? '#62b86f' : '#79c96f', x, .02, z, { a: 7, b: 5, s: [1, .8, 1] }); else { k.cyl(.012, .012, .18, '#4fa564', x, .08, z, { a: 4 }); k.ball(.06, ['#ff8fa3', '#ffd23f', '#ffffff'][i % 9 / 3 | 0], x, .19, z, { a: 7, b: 5, s: [1, .6, 1] }); }
      }
      if (c.edge) for (let i = 0; i < 34; i++) for (const s of [-1, 1]) { k.cube(.5, .03, .2, i % 2 ? c.edge[0] : c.edge[1], (i - 16.5) * .5, -.02, s * 8.1); k.cube(.2, .03, .5, i % 2 ? c.edge[0] : c.edge[1], s * 8.1, -.02, (i - 16.5) * .5); }
      root.add(k.mesh());
    }
    function hq() {
    // 廠辦大樓
    k = new Kit();
    k.box(14.6, 4.7, 1.5, '#fdf3e3', 0, 2.35, -7.45, { r: .12, ao: .16, aoh: 1.2 });
    k.box(15, .32, 1.9, '#ef7d57', 0, 4.8, -7.4, { r: .1 });
    k.box(14.7, .5, 1.58, '#f3c9a2', 0, .25, -7.45, { r: .06 });
    k.box(14.7, .16, 1.62, '#ef7d57', 0, 2.55, -7.45, { r: .05 });
    for (let f = 0; f < 2; f++) for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 1.55; if (f === 0 && (Math.abs(x) < 2 || Math.abs(x - 3.1) < .2 || Math.abs(x - 4.65) < .2)) continue;
      const y = f ? 3.55 : 1.42, lit = (i * 5 + f * 3) % 4;
      k.box(1.12, 1.2, .1, '#ffffff', x, y, -6.68, { r: .05 }); k.box(.95, 1.03, .06, lit ? '#8fd3ea' : '#ffe08a', x, y, -6.63, { r: .03 });
      k.box(.05, 1.03, .05, '#ffffff', x, y, -6.6, { r: .01 }); k.box(1.24, .1, .24, '#ffd9b5', x, y - .64, -6.6, { r: .03 });
      if ((i + f) % 3 === 1) for (let q = -2; q <= 2; q++) { k.ball(.1, '#5cb56b', x + q * .2, y - .53, -6.52, { a: 7, b: 5 }); k.ball(.05, q % 2 ? '#ff8fa3' : '#ffd23f', x + q * .2, y - .44, -6.47, { a: 6, b: 5 }); }
      if (lit === 0) { k.box(.34, .34, .05, '#6d7894', x + .2, y - .25, -6.62, { r: .02 }); k.ball(.13, '#4a3942', x - .2, y - .2, -6.62, { a: 8, b: 6, s: [1, 1, .4] }); }
    }
    // 大門
    k.box(3, 2.2, .16, '#ef7d57', 0, 1.1, -6.68, { r: .06 }); for (const s of [-1, 1]) { k.box(1.28, 1.95, .1, '#a6e0ee', s * .67, 1, -6.6, { r: .04 }); k.cap(.03, .5, '#fff7ea', s * .15, 1, -6.52, { a: 7 }); }
    k.box(3.6, .16, 1.1, '#ffffff', 0, 2.38, -6.3, { r: .06 }); for (const s of [-1, 1]) k.cyl(.06, .06, 2.35, '#fff7ea', s * 1.68, 1.17, -5.86, { a: 10 });
    // 屋頂水塔、管線
    k.cyl(.6, .6, 1, '#b8c6d6', -4.8, 5.4, -7.5); k.add(new T.ConeGeometry(.68, .35, 18), '#93a6bb', -4.8, 6.05, -7.5);
    k.box(1.7, .7, .9, '#cfd9e4', 3.6, 5.25, -7.5, { r: .08 }); k.cyl(.3, .3, .1, '#7f90a6', 3.2, 5.65, -7.5); k.cyl(.3, .3, .1, '#7f90a6', 4, 5.65, -7.5);
    k.cyl(.17, .2, 1.8, '#f3c9a2', 5.9, 5.7, -7.5); k.cyl(.23, .23, .2, '#ef7d57', 5.9, 6.5, -7.5);
    root.add(k.mesh());
    root.add(sign(signTexture([{ t: '沒光科技公司', s: 112, y: 78, c: '#fff7ea' }], 1100, 150, '#d8574a'), 6.4, .87, -.55, 5.55, -6.5));
    { const b = new Kit(); b.box(6.7, 1.12, .16, '#fff7ea', -.55, 5.55, -6.62, { r: .07 }); for (const x of [-2.9, 1.8]) b.cyl(.06, .06, .6, '#7f90a6', x, 5, -6.75, { a: 8 }); root.add(b.mesh()); }
    root.add(sign(signTexture([{ t: '正門', s: 60, y: 42, c: '#d8574a' }], 256, 80, '#ffffff'), 1, .3, 0, 2.38, -5.74));

      fixed.push(['wall', 0, 2.3, -7.45, 7.3, 4.6, .8]);
    }
    function tree() {
    // 中央大樹＋圓椅
    k = new Kit();
    k.cyl(1.35, 1.42, .42, '#fff4e0', 0, .22, 0, { a: 36, ao: .2, aoh: .3 }); k.cyl(1.2, 1.2, .06, '#7a4e35', 0, .44, 0, { a: 30 });
    k.tor(1.33, .09, '#e79a5f', 0, .46, 0, { rx: Math.PI / 2, a: 40 });
    k.cyl(.2, .34, 1.7, '#a9704a', 0, 1.2, 0, { a: 12 }); k.cyl(.09, .13, .9, '#a9704a', .32, 2, .1, { rz: -.7, a: 8 }); k.cyl(.09, .13, .9, '#a9704a', -.32, 1.95, 0, { rz: .75, a: 8 });
    root.add(k.mesh()); obstacles.push([0, 0, 1.6]);
    k = new Kit(); const lf = ['#6cc174', '#58ad66', '#83cf7c', '#4d9f5e'];
    for (let i = 0; i < 26; i++) { const a = i * 2.4, h = i / 26, r = 1.22 * Math.sqrt(1 - Math.pow(h * 1.5 - .5, 2) * .85); k.ball(.58 - h * .12, lf[i % 4], Math.cos(a) * r, 2.35 + h * 1.35, Math.sin(a) * r, { a: 11, b: 8, s: [1, .88, 1] }); }
    k.ball(1.1, '#58ad66', 0, 2.9, 0); for (let i = 0; i < 9; i++) { const a = i * 2.1; k.ball(.09, '#ff7a59', Math.cos(a) * 1.68, 2.45 + (i % 4) * .32, Math.sin(a) * 1.6, { a: 8, b: 6 }); }
    crown = k.mesh(); root.add(crown); fixed.push(['tree', 0, 3, 0, 1.55, 2.3], ['tree', 0, .9, 0, .5, 1.8]);

    }
    function cart(label) {
    // 餐車（左）
    k = new Kit(); const cx = -5.4, cz = -1.4;
    k.box(1.5, 1, 2.7, '#4bb3b8', cx, .5, cz, { r: .1, ao: .2, aoh: .5 }); k.box(1.75, .1, 2.95, '#fff4e0', cx, 1.04, cz, { r: .04 });
    for (const s of [-1, 1]) for (const e of [-1, 1]) k.cyl(.045, .045, 1.7, '#fff7ea', cx + s * .68, 1.3, cz + e * 1.3, { a: 8 });
    for (let i = 0; i < 8; i++) k.box(2.1, .1, .385, i % 2 ? '#ffffff' : '#ff6f59', cx + .08, 2.25, cz - 1.35 + i * .386, { rz: -.16, r: .03 });
    for (let i = 0; i < 8; i++) k.ball(.19, i % 2 ? '#ffffff' : '#ff6f59', cx + 1.1, 2.05, cz - 1.35 + i * .386, { s: [.3, .85, 1], a: 10, b: 7 });
    for (let i = 0; i < 9; i++) { const c = ['#e8543f', '#ffc93c', '#5b8def'][i % 3]; k.box(.36, .13, .3, c, cx + .35 - (i % 2) * .02, 1.16 + (i / 3 | 0) * .14, cz - .9 + (i % 3) * .36, { r: .03 }); }
    k.cyl(.27, .22, .34, '#d7dde6', cx + .3, 1.26, cz + .85); k.cyl(.23, .23, .02, '#c8762f', cx + .3, 1.43, cz + .85); for (let i = 0; i < 5; i++) k.ball(.055, '#f7e2b0', cx + .3 + Math.cos(i * 2.3) * .13, 1.45, cz + .85 + Math.sin(i * 2.3) * .13, { a: 7, b: 5 });
    root.add(k.mesh()); obstacles.push([cx, cz - .8, 1.15], [cx, cz + .8, 1.15]); fixed.push(['cart', -5.3, 1.1, -1.4, .85, 2.2, 1.45]);
    root.add(sign(signTexture([{ t: label, s: 62, y: 66, c: '#d8574a' }], 512, 128, '#fff4e0'), 2, .5, cx + .765, .55, cz, Math.PI / 2));

    }
    function vend() {
    // 販賣機
    for (const [i, x] of [3.1, 4.65].entries()) {
      k = new Kit(); const c = i ? '#5b8def' : '#ff6f59';
      k.box(1.2, 2.1, .8, c, 0, 1.05, 0, { r: .09, ao: .2, aoh: .6 }); k.box(.8, 1.25, .05, '#e9fbff', -.12, 1.3, .4, { r: .03 });
      for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) k.cyl(.065, .065, .22, ['#ffc93c', '#66bb7a', '#ff8fa3', '#a88bea', '#ffffff'][(r * 3 + q) % 5], -.4 + q * .19, .93 + r * .37, .44, { a: 9 });
      k.box(.72, .2, .05, '#3b3345', -.12, .36, .4, { r: .03 }); k.box(.16, .4, .04, '#fff7ea', .43, 1.35, .41, { r: .02 }); k.ball(.035, '#ffc93c', .43, 1.46, .44, { a: 7, b: 5 });
      const m = k.mesh(); const g = new T.Group(); g.add(m); g.position.set(x, .05, -6.05); root.add(g);
      props.push({ type: 'vend', g, h: 2.1, r: .65, y: 1.05 }); obstacles.push([x, -6.05, .9]);
    }
    }
    function wc() {
    // 流動廁所
    { k = new Kit(); k.box(1.25, 2.2, 1.25, '#57b6c9', 0, 1.1, 0, { r: .08, ao: .2, aoh: .6 }); k.box(1.4, .16, 1.4, '#ffffff', 0, 2.25, 0, { r: .07 }); k.box(.88, 1.75, .06, '#d8f3f7', 0, 1.02, .63, { r: .04 }); k.cyl(.04, .04, .03, '#ff5d73', .3, 1.05, .67, { rx: Math.PI / 2 }); k.ball(.12, '#2f7f90', 0, 1.62, .66, { s: [1, 1, .2] }); k.box(.24, .3, .03, '#2f7f90', 0, 1.36, .66, { r: .08 });
      const g = new T.Group(); g.add(k.mesh()); g.position.set(6, .05, -3.4); g.rotation.y = -.5; root.add(g); props.push({ type: 'wc', g, h: 2.2, r: .75, y: 1.1 }); obstacles.push([6, -3.4, 1.15]); }
    }
    function board(lines) {
    // 公告欄
    { k = new Kit(); for (const s of [-1, 1]) k.cyl(.05, .05, 1.7, '#a9704a', s * .85, .85, 0, { a: 8 }); k.box(2, 1.2, .1, '#a9704a', 0, 1.25, 0, { r: .04 }); k.box(1.84, 1.04, .04, '#e9c28f', 0, 1.25, .05, { r: .02 }); k.box(2.2, .1, .4, '#ef7d57', 0, 1.92, .05, { r: .04 });
      const g = new T.Group(); g.add(k.mesh());
      g.add(sign(signTexture(lines, 380, 256, '#ffffff'), 1.05, .72, -.32, 1.28, .08));
      g.add(sign(signTexture([{ t: '誠徵', s: 46, y: 46, c: '#fff' }, { t: '勇氣', s: 62, y: 116, c: '#ffe08a' }], 180, 170, '#5b8def'), .5, .47, .58, 1.3, .08));
      g.position.set(-3, .05, -5.4); root.add(g); props.push({ type: 'board', g, h: 1.9, r: .95, y: 1.2 }); obstacles.push([-3.6, -5.4, .7], [-2.4, -5.4, .7]); }
    }
    function umbrellas() {
    // 陽傘桌
    for (const [x, z, c] of [[4.9, .7, '#ffc93c'], [-4.7, 3.7, '#ff8fa3']]) {
      k = new Kit(); k.cyl(.72, .72, .08, '#fff7ea', x, .78, z, { a: 28 }); k.cyl(.07, .07, 2.5, '#fff7ea', x, 1.25, z, { a: 10 }); k.cyl(.35, .4, .08, '#c9b79c', x, .09, z);
      for (let i = 0; i < 8; i++) k.add(new T.ConeGeometry(1.4, .6, 2, 1, true, i * Math.PI / 4, Math.PI / 4), i % 2 ? '#ffffff' : c, x, 2.62, z);
      k.ball(.09, c, x, 2.94, z); k.box(.36, .1, .28, '#e8543f', x - .3, .87, z + .3, { r: .03 }); k.cyl(.07, .055, .18, '#d9a066', x + .32, .91, z + .2); k.cyl(.012, .012, .16, '#ff5d73', x + .32, 1.05, z + .2, { a: 5 });
      for (let i = 0; i < 3; i++) { const a = i * 2.09 + .6; k.cyl(.22, .2, .09, c, x + Math.cos(a) * 1.12, .46, z + Math.sin(a) * 1.12); k.cyl(.05, .1, .4, '#fff7ea', x + Math.cos(a) * 1.12, .24, z + Math.sin(a) * 1.12, { a: 8 }); }
      root.add(k.mesh()); obstacles.push([x, z, 1.3]); fixed.push(['wall', x, 2.6, z, 1.15, .4]);
    }
    }
    function motos() {
    // 機車
    for (let i = 0; i < 3; i++) {
      k = new Kit(); const c = ['#ff6f59', '#ffd23f', '#66bb9a'][i];
      for (const s of [-1, 1]) { k.tor(.17, .07, '#3b3345', 0, .23, s * .46, { ry: Math.PI / 2, a: 16 }); k.cyl(.09, .09, .1, '#d7dde6', 0, .23, s * .46, { rz: Math.PI / 2, a: 10 }); }
      k.box(.3, .3, .55, c, 0, .48, -.36, { r: .12, seg: 3 }); k.box(.28, .1, .5, '#4b3a42', 0, .68, -.33, { r: .05 }); k.box(.26, .08, .4, c, 0, .3, .08, { r: .04 }); k.box(.32, .62, .13, c, 0, .62, .37, { rx: -.22, r: .06, seg: 3 }); k.cap(.03, .46, '#3b3345', 0, .98, .3, { rz: Math.PI / 2, a: 7 }); k.ball(.08, '#fff7c4', 0, .84, .42, { a: 9, b: 7 }); for (const s of [-1, 1]) k.ball(.06, '#d7dde6', s * .26, 1.14, .3, { s: [1.2, 1, .4], a: 8, b: 6 });
      const g = new T.Group(); g.add(k.mesh()); g.position.set(-6.7 + i * .85, .05, 6.4); g.rotation.y = .35; root.add(g); props.push({ type: 'moto', g, h: 1.1, r: .5, y: .5 }); obstacles.push([-6.7 + i * .85, 6.4, .6]);
    }
    }
    function ropes() {
    // 路燈與彩旗
    k = new Kit(); poles = [[-6.9, -4.6], [6.9, -5.2], [6.9, 6.6], [-6.9, 1.6]];
    for (const [x, z] of poles) { k.cyl(.06, .09, 3.6, '#5d6b86', x, 1.8, z, { a: 10 }); k.cyl(.16, .2, .2, '#5d6b86', x, .12, z); k.ball(.2, '#fff3c4', x, 3.72, z, { a: 12, b: 9 }); obstacles.push([x, z, .4]); }
    const cols = ['#ff6f59', '#ffc93c', '#57b6c9', '#ff8fa3', '#83cf7c'];
    const rope = (a, b) => { const n = 13; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, y = 3.55 - Math.sin(t * Math.PI) * .75, ry = -Math.atan2(b[1] - a[1], b[0] - a[0]); k.add(new T.ConeGeometry(.19, .36, 3), cols[i % 5], x, y - .2, z, { rx: Math.PI, ry, s: [1, 1, .2] }); k.cyl(.012, .012, Math.hypot(b[0] - a[0], b[1] - a[1]) / n * 1.04, '#ffffff', x, y, z, { rz: Math.PI / 2 - Math.cos(t * Math.PI) * -.16, ry, order: 'YXZ', a: 4 }); } };
    rope(poles[0], poles[1]); rope(poles[3], poles[0]);
    root.add(k.mesh());

    }
    function decoys() {
    // 一般盆栽、一般紙箱（誘餌）
    const pots = [[-1.9, -5.9], [1.9, -5.9], [6.6, -1.2], [2.5, 6.4], [-6.6, 3.9], [6.5, 3.4]];
    pots.forEach(([x, z], i) => { const g = new T.Group(); g.add(plant(i)); g.position.set(x, .05, z); g.rotation.y = i; g.scale.setScalar(.95 + (i % 3) * .08); root.add(g); props.push({ type: 'pot', g, h: 1.4, r: .48, y: .7 }); obstacles.push([x, z, .62]); });
    const boxes = [[5.2, 5.6, .2, 0], [4.2, 6.2, -.3, 0], [4.75, 5.85, .1, .77], [-6.4, -5.6, .4, 0], [-5.4, -5.9, -.1, 0], [-1.6, 6.5, .5, 0]];
    boxes.forEach(([x, z, ry, y], i) => { const g = new T.Group(); g.add(carton(false)); g.position.set(x, .05 + y, z); g.rotation.y = ry; root.add(g); props.push({ type: 'box', g, h: .85, r: .5, y: .4, cat: i === 1 || i === 4 }); if (!y) obstacles.push([x, z, .75]); });

    }
    function sky() {
    // 雲
    const cm = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: .35 });
    for (let i = 0; i < 6; i++) { const q = new Kit(); for (let j = 0; j < 5; j++) q.ball(.8 - Math.abs(j - 2) * .17, '#fff', (j - 2) * .75, Math.sin(j * 2) * .12, 0, { a: 12, b: 9 }); const m = new T.Mesh(q.geo(), cm); m.position.set([-11, 11, -13, 13, -7, 8][i], [-2.6, -3.4, 4.5, 5.5, 8.2, 8.8][i], [2, -1, -9, -10, -13, -14][i]); m.userData.x = m.position.x; root.add(m); clouds.push(m); }

    }
    function wall(o) { // 室內背牆
      k = new Kit(); k.box(14.8, 4.6, .9, o.c, 0, 2.3, -7.55, { r: .1, ao: .14, aoh: 1.2 }); k.box(15.1, .28, 1.2, o.trim, 0, 4.66, -7.5, { r: .08 }); k.box(14.9, .45, .98, o.base, 0, .22, -7.55, { r: .05 }); fixed.push(['wall', 0, 2.3, -7.55, 7.4, 4.6, .55]); o.draw(k); root.add(k.mesh());
      root.add(sign(signTexture([{ t: o.sign, s: 108, y: 78, c: o.sc || '#fff7ea' }], 1100, 150, o.sb), 6.6, .9, 0, 3.95, -7.07, 0, o.glow || 0));
    }
    function table(x, z, cloth, dress) { k = new Kit(); k.cyl(.92, .92, .09, cloth, x, .8, z, { a: 30 }); if (dress) k.lathe([[.98, 0], [.95, .4], [.91, .76]], cloth, x, .06, z, { a: 30, ao: .25, ao0: 0, aoh: .7 }); else { k.cyl(.09, .09, .75, '#d7dde6', x, .42, z, { a: 10 }); k.cyl(.45, .5, .07, '#b8c2cf', x, .09, z); } for (let i = 0; i < 4; i++) { const a = i * 1.57 + .5, X = x + Math.cos(a) * 1.22, Z = z + Math.sin(a) * 1.22; k.cyl(.23, .21, .1, dress ? '#ffc93c' : ['#ff8fa3', '#57b6c9'][i % 2], X, .46, Z); k.cyl(.05, .11, .4, '#d7dde6', X, .24, Z, { a: 8 }); } obstacles.push([x, z, 1.4]); return k; }

    if (id === 'plaza') {
      deck({ top: '#8ccf7e', mid: '#c98d5f', low: '#a9704a', tiles: ['#f6e3c5', '#f1d9b6', '#f9ead0', '#eed3ae'], ring: '#f4b98a', line: '#fff4e0', grass: 1 });
      hq(); tree(); cart('便當（變小了）'); vend(); wc(); board([{ t: '重要公告', s: 58, y: 62, c: '#d8574a' }, { t: '（內容請洽', s: 40, y: 142, c: '#4b4654' }, { t: '還沒公告的公告）', s: 40, y: 196, c: '#4b4654' }]); umbrellas(); motos(); ropes(); decoys(); sky();
    }

    if (id === 'clean') { // 無塵室：全員白衣
      Object.assign(C, { sky: ['#8fa8d8', '#bccbea', '#e6e4f5', '#f7ecd6'], sun: '#fff6e0', sunI: 2.3, hemi: ['#eaf2ff', '#d8cfe8', 1.3], center: 'wafer', hood: true });
      deck({ top: '#dfe8f0', mid: '#9fb2c8', low: '#7c91ab', tiles: ['#f4f8fb', '#e6eef5', '#edf3f8'], ring: '#cfe3ee', line: '#ffc93c', edge: ['#ffc93c', '#4b5468'] });
      wall({ c: '#eef3f8', trim: '#8fa3bb', base: '#b9c7d6', sign: '沒光科技公司 無塵室', sb: '#3f6fb5', draw(k) { for (let i = 0; i < 5; i++) { const x = (i - 2) * 2.75; k.box(2.3, 1.7, .1, '#c9d5e2', x, 1.95, -7.08, { r: .08 }); k.box(2.05, 1.45, .08, '#ffd76a', x, 1.95, -7.04, { r: .05 }); k.box(.9, .75, .1, '#fff2c0', x - .4, 1.7, -7, { r: .05 }); k.ball(.17, '#ffffff', x + .55, 1.85, -7, { s: [1, 1, .4] }); k.box(.4, .4, .08, '#ffffff', x + .55, 1.45, -7, { r: .1 }); } } });
      // 中央曝光機台＋巨大晶圓
      k = new Kit(); k.cyl(1.4, 1.5, .5, '#ffffff', 0, .28, 0, { a: 40, ao: .2, aoh: .3 }); k.tor(1.42, .07, '#57b6c9', 0, .5, 0, { rx: Math.PI / 2, a: 44 }); k.cyl(.75, 1, .9, '#dfe8f0', 0, .95, 0, { a: 30 }); k.cyl(.35, .5, .35, '#8fa3bb', 0, 1.5, 0, { a: 24 }); for (let i = 0; i < 6; i++) { const a = i * 1.047; k.ball(.07, i % 2 ? '#66bb7a' : '#ff6f59', Math.cos(a) * 1.25, .55, Math.sin(a) * 1.25, { a: 8, b: 6 }); } root.add(k.mesh()); obstacles.push([0, 0, 1.6]);
      crown = new T.Group(); spin = new T.Group(); k = new Kit(); k.cyl(1.55, 1.55, .07, '#c7b8f2', 0, 0, 0, { a: 48 }); const wc5 = ['#ff8fc0', '#8fd3ff', '#ffd76a', '#9df0c0', '#b79dff']; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) if (Math.hypot(i, j) < 5.4) k.cube(.22, .03, .22, wc5[(i * 3 + j * 2 + 50) % 5], i * .255, .045, j * .255); spin.add(k.mesh(M.GLOSS)); spin.position.y = 2.45; spin.rotation.x = .42; crown.add(spin); root.add(crown); fixed.push(['wafer', 0, 2.4, 0, 1.5, 1], ['wafer', 0, .9, 0, 1, 1.6]);
      // 左側機台
      k = new Kit(); k.box(1.6, 1.9, 2.9, '#f4f8fb', -5.5, .98, -1.4, { r: .12, ao: .2, aoh: .6 }); k.box(.06, .8, 1.1, '#2f3550', -4.69, 1.35, -.75, { r: .02 }); k.box(.05, .66, .95, '#7be0c4', -4.66, 1.35, -.75, { r: .02 }); k.box(.3, .55, .8, '#57b6c9', -4.6, .55, -2.1, { r: .06 }); k.box(.36, .5, .7, '#ffb347', -4.45, .85, -2.1, { r: .09 }); k.box(1.64, .12, 2.94, '#57b6c9', -5.5, 1.75, -1.4, { r: .05 }); k.cyl(.07, .07, .5, '#d7dde6', -5.2, 2.15, -.3); ['#66bb7a', '#ffc93c', '#ff6f59'].forEach((c, i) => k.cyl(.1, .1, .15, c, -5.2, 2.42 + i * .16, -.3)); root.add(k.mesh()); obstacles.push([-5.4, -2.2, 1.15], [-5.4, -.6, 1.15]); fixed.push(['tool', -5.4, 1.1, -1.4, .9, 2.2, 1.5]);
      for (const [x, z] of [[4.9, .7], [-4.7, 3.7]]) { k = table(x, z, '#dfe8f0'); k.box(.5, .1, .4, '#8fa3bb', x, .9, z, { r: .04 }); k.cyl(.06, .06, .5, '#4b5468', x - .1, 1.15, z, { rz: .25 }); k.cyl(.09, .07, .22, '#4b5468', x + .06, 1.4, z, { rz: -.6 }); k.cyl(.25, .25, .02, '#b79dff', x + .5, .87, z + .35); k.cyl(.25, .25, .02, '#8fd3ff', x - .5, .87, z - .4); root.add(k.mesh()); }
      k = new Kit(); k.box(1.35, 2.3, 1.35, '#dfe8f0', 0, 1.15, 0, { r: .09 }); k.box(.95, 1.8, .06, '#a6e0ee', 0, 1.05, .68, { r: .04 }); for (let i = 0; i < 8; i++) k.ball(.06, '#8fa3bb', i % 2 ? .57 : -.57, .5 + (i >> 1) * .42, .7, { a: 8, b: 6 }); k.box(.9, .22, .04, '#3f6fb5', 0, 2.12, .68, { r: .03 }); prop('shower', k, 6, -3.4, -.5, 2.3, .78, { or: 1.15 });
      for (const [i, x] of [3.1, 4.65].entries()) { k = new Kit(); k.box(1.25, 2.1, .8, '#f4f8fb', 0, 1.05, 0, { r: .08, ao: .2, aoh: .6 }); for (let r = 0; r < 3; r++) k.box(.95, .45, .3, ['#ffb347', '#57b6c9', '#ff8fa3'][(r + i) % 3], 0, .5 + r * .58, .32, { r: .09 }); prop('tool', k, x, -6.05, 0, 2.1, .65); }
      k = new Kit(); k.box(2, 1.25, .1, '#8fa3bb', 0, 1.3, 0, { r: .04 }); for (const s of [-1, 1]) k.cyl(.05, .05, 1.7, '#8fa3bb', s * .85, .85, 0, { a: 8 }); { const g = prop('board', k, -3, -5.4, 0, 1.9, .95); g.add(sign(signTexture([{ t: '本月良率', s: 56, y: 58, c: '#3f6fb5' }, { t: '看心情', s: 84, y: 158, c: '#d8574a' }], 420, 250, '#ffffff'), 1.8, 1.05, 0, 1.3, .06)); obstacles.push([-3.6, -5.4, .7], [-2.4, -5.4, .7]); }
      for (let i = 0; i < 3; i++) { k = new Kit(); k.cyl(.36, .4, .4, '#ffffff', 0, .3, 0, { a: 22 }); k.tor(.38, .04, '#57b6c9', 0, .36, 0, { rx: Math.PI / 2 }); k.box(.4, .3, .35, ['#ffb347', '#ff8fa3', '#66bb9a'][i], 0, .66, 0, { r: .08 }); for (const s of [-1, 1]) k.ball(.05, '#2b2430', s * .12, .34, .37, { a: 8, b: 6 }); prop('robot', k, -6.7 + i * .85, 6.4, .4 - i * .3, .9, .42); }
      k = new Kit(); for (const [x, z] of [[-6.9, -4.6], [6.9, -5.2], [-6.9, 1.6]]) { k.cyl(.07, .1, 3.7, '#8fa3bb', x, 1.85, z, { a: 10 }); obstacles.push([x, z, .4]); } k.box(13.8, .12, .16, '#8fa3bb', 0, 3.65, -4.95, { r: .04 }); k.box(.16, .12, 6.4, '#8fa3bb', -6.9, 3.65, -1.5, { r: .04 }); [[-3.5, -4.95], [2.4, -4.95], [5.6, -4.95], [-6.9, .2]].forEach(([x, z], i) => { k.box(.55, .45, .5, ['#ffb347', '#57b6c9', '#ff8fa3', '#66bb9a'][i], x, 3.2, z, { r: .1 }); k.box(.3, .15, .3, '#ffffff', x, 3.5, z, { r: .04 }); }); root.add(k.mesh());
      decoys();
    }

    if (id === 'canteen') { // 員工餐廳
      Object.assign(C, { sky: ['#ffcf7a', '#ffe1a6', '#fff0cf', '#ffd9b8'], sun: '#fff0cc', sunI: 2.6, hemi: ['#fff3da', '#f0b98c', 1.2], center: 'cooker' });
      deck({ top: '#f2c188', mid: '#c98d5f', low: '#a9704a', tiles: ['#fff7ea', '#a9dcc6'], pat: 'check', ring: '#ffe1a6', line: '#ef7d57' });
      wall({ c: '#ffe9c9', trim: '#ef7d57', base: '#d98a5b', sign: '沒光科技公司 員工餐廳', sb: '#d8574a', draw(k) { k.box(8.6, 1.1, .9, '#ef7d57', -1.2, .6, -6.75, { r: .08, ao: .2, aoh: .5 }); k.box(8.9, .1, 1.05, '#fff7ea', -1.2, 1.18, -6.72, { r: .04 }); for (let i = 0; i < 8; i++) { const x = -4.9 + i * 1.05; k.box(.88, .12, .7, '#d7dde6', x, 1.26, -6.75, { r: .04 }); for (let q = 0; q < 5; q++) k.ball(.13, ['#c8762f', '#62b86f', '#ff6f59', '#f7e2b0', '#8a4f2c', '#ffb347', '#a88bea', '#4d9f5e'][i], x - .24 + (q % 3) * .24, 1.33, -6.9 + (q >> 1) * .15, { a: 8, b: 6 }); } for (let i = 0; i < 4; i++) { const x = -4.4 + i * 2.1; k.box(1.7, .8, .08, '#7a4e35', x, 2.75, -7.05, { r: .05 }); k.box(1.5, .62, .06, ['#ff8fa3', '#ffc93c', '#83cf7c', '#8fd3ea'][i], x, 2.75, -7, { r: .03 }); k.ball(.2, ['#c8762f', '#ff6f59', '#f7e2b0', '#8a4f2c'][i], x, 2.72, -6.98, { s: [1.5, .9, .3] }); } } });
      k = new Kit(); k.cyl(1.4, 1.46, .4, '#ef7d57', 0, .22, 0, { a: 40, ao: .2, aoh: .3 }); k.lathe([[0, 0], [.95, 0], [1.2, .25], [1.25, 1.1], [1.18, 1.35], [0, 1.35]], '#ffffff', 0, .42, 0, { a: 34, ao: .15, ao0: .42, aoh: .4 }); k.tor(1.22, .07, '#ff8fa3', 0, 1.72, 0, { rx: Math.PI / 2, a: 40 }); k.box(.6, .34, .1, '#ff6f59', 0, .85, 1.2, { r: .06 }); k.ball(.08, '#ffc93c', 0, .85, 1.27); for (const s of [-1, 1]) { k.ball(.07, '#2b2430', s * .3, 1.32, 1.2, { s: [1, 1.2, .5] }); k.ball(.09, '#ffb3c0', s * .52, 1.2, 1.12, { s: [1, .6, .4] }); k.box(.3, .2, .35, '#ff8fa3', s * 1.3, 1.3, 0, { r: .08 }); } for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * 1; k.ball(.2, '#fffdf5', Math.cos(a) * r, 1.8 + (1 - r) * .16, Math.sin(a) * r, { a: 8, b: 6 }); } root.add(k.mesh()); obstacles.push([0, 0, 1.6]);
      crown = new T.Group(); k = new Kit(); k.add(new T.SphereGeometry(1.24, 30, 10, 0, 6.29, 0, 1.4), '#ffd7de', 0, 0, 0, { s: [1, .55, 1] }); k.ball(.17, '#ff6f59', 0, .72, 0); k.cyl(.3, .3, .04, '#ffffff', 0, .66, 0); const lid = k.mesh(); lid.position.set(-.25, 2.12, -.2); lid.rotation.z = .3; crown.add(lid); root.add(crown); fixed.push(['cooker', 0, 1.5, 0, 1.25, 2.9]);
      cart('加飯不加價'); vend(); for (const [x, z] of [[4.9, .7], [-4.7, 3.7]]) { k = table(x, z, '#fff7ea'); for (let i = 0; i < 3; i++) { const a = i * 2.1 + .4, X = x + Math.cos(a) * .5, Z = z + Math.sin(a) * .5; k.box(.5, .04, .36, '#ff8fa3', X, .87, Z, { r: .02, ry: a }); k.ball(.11, '#fffdf5', X, .92, Z, { a: 8, b: 6 }); k.ball(.08, '#c8762f', X + .13, .92, Z, { a: 8, b: 6 }); } root.add(k.mesh()); }
      k = new Kit(); k.box(1.35, 2.35, 1.1, '#8fd3ea', 0, 1.18, 0, { r: .14, seg: 3 }); k.box(1.2, .8, .06, '#c6ecf6', 0, 1.82, .55, { r: .06 }); k.box(1.2, 1.2, .06, '#c6ecf6', 0, .74, .55, { r: .06 }); k.cap(.04, .3, '#ffffff', -.45, 1.7, .62); k.cap(.04, .5, '#ffffff', -.45, .95, .62); k.box(.26, .2, .02, '#ffc93c', .25, 1.9, .6, { rz: .15, r: .01 }); k.box(.22, .22, .02, '#ff8fa3', .2, 1.05, .6, { rz: -.2, r: .01 }); prop('fridge', k, 6, -3.4, -.5, 2.35, .75, { or: 1.1 });
      board([{ t: '今日菜單', s: 58, y: 62, c: '#d8574a' }, { t: '主菜：共體時艱', s: 38, y: 142, c: '#4b4654' }, { t: '配菜：再等等', s: 38, y: 196, c: '#4b4654' }]);
      for (let i = 0; i < 3; i++) { k = new Kit(); for (const a of [-1, 1]) for (const b of [-1, 1]) k.cyl(.025, .025, 1.1, '#b8c2cf', a * .26, .6, b * .3, { a: 6 }); for (let q = 0; q < 4; q++) { k.box(.58, .05, .66, '#d7dde6', 0, .25 + q * .28, 0, { r: .02 }); k.box(.44, .06, .5, ['#ff8fa3', '#ffc93c', '#8fd3ea'][(q + i) % 3], 0, .31 + q * .28, 0, { r: .02 }); } prop('tray', k, -6.7 + i * .85, 6.4, .3, 1.2, .42); }
      ropes(); decoys();
    }

    if (id === 'parking') { // 傍晚停車場
      Object.assign(C, { sky: ['#5a5fae', '#b178c0', '#ff9f8a', '#ffd08a'], sun: '#ffc58a', sunI: 2.9, hemi: ['#d9c8ff', '#e08f7a', 1.05] });
      deck({ top: '#7fbf7a', mid: '#8f6f7d', low: '#6b5468', tiles: ['#8a8fa8', '#8388a2', '#9196ae'], ring: '#a5a9be', line: '#ffffff', grass: 1 });
      k = new Kit(); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.cube(.09, .02, 1.7, '#ffffff', s * (4.3 + (i % 3) * 1.25), .062, i < 3 ? 6 : -4.9); root.add(k.mesh());
      hq(); tree(); cart('下班小吃'); wc();
      const car = (c, w) => { const k = new Kit(); k.box(1.25, .5, 2.3, c, 0, .48, 0, { r: .2, seg: 4, ao: .2, aoh: .4 }); k.box(1.08, .5, 1.25, w, 0, .92, -.1, { r: .2, seg: 4 }); k.box(1.1, .12, 1.1, c, 0, 1.16, -.1, { r: .06 }); for (const s of [-1, 1]) { for (const e of [-1, 1]) { k.cyl(.25, .25, .2, '#2f3040', s * .58, .27, e * .7, { rz: Math.PI / 2, a: 18 }); k.cyl(.13, .13, .22, '#d7dde6', s * .58, .27, e * .7, { rz: Math.PI / 2, a: 12 }); } k.ball(.12, '#fff7c4', s * .4, .52, 1.12, { s: [1, 1, .4] }); k.box(.2, .1, .05, '#ff5d4d', s * .4, .55, -1.14, { r: .03 }); k.ball(.07, c, s * .66, .85, .4, { a: 8, b: 6 }); } k.box(.5, .13, .05, '#ffffff', 0, .36, 1.15, { r: .02 }); return k; };
      prop('car', car('#ff6f59', '#bfe6f2'), 4.95, .7, -.5, 1.3, .95, { or: 1.35 }); prop('car', car('#ffd23f', '#bfe6f2'), -4.75, 3.7, .6, 1.3, .95, { or: 1.35 });
      for (const [i, x] of [3.1, 4.65].entries()) { k = new Kit(); k.box(.95, 1.8, .7, i ? '#57b6c9' : '#ffc93c', 0, .95, 0, { r: .12, seg: 3 }); k.box(.65, .5, .05, '#2f3550', 0, 1.4, .35, { r: .03 }); k.box(.56, .4, .05, '#9df0c0', 0, 1.4, .37, { r: .02 }); k.box(.4, .06, .05, '#2f3550', 0, .95, .36, { r: .02 }); k.ball(.08, '#ff5d4d', .25, .7, .36); prop('pay', k, x, -6.05, 0, 1.9, .55, { or: .9 }); }
      board([{ t: '車位已滿', s: 62, y: 66, c: '#d8574a' }, { t: '（理事長專用', s: 42, y: 146, c: '#4b4654' }, { t: '除外）', s: 42, y: 200, c: '#4b4654' }]); motos();
      k = new Kit(); k.cyl(.07, .07, 2.6, '#d7dde6', 6.6, 1.3, 5.3, { a: 10 }); k.box(1, 1, .12, '#3f6fb5', 6.6, 2.5, 5.3, { r: .1, ry: -.4 }); root.add(k.mesh()); { const m = sign(signTexture([{ t: 'P', s: 190, y: 108 }], 200, 200, '#3f6fb5'), .8, .8, 6.57, 2.5, 5.37, -.4); root.add(m); } obstacles.push([6.6, 5.3, .4]);
      ropes(); decoys(); sky();
    }

    if (id === 'party') { // 尾牙
      Object.assign(C, { sky: ['#241a4a', '#4a2a6e', '#8a3a72', '#e06a5a'], sun: '#ffe0b0', sunI: 2.5, hemi: ['#c9b3ff', '#e0705a', 1.1], center: 'lotto', party: true, dust: '#ffd76a' });
      deck({ top: '#b52f43', mid: '#8a2438', low: '#5e1a30', tiles: ['#e9556a', '#e04a60', '#ee6377'], ring: '#ffcf5a', line: '#fff4e0', edge: ['#ffc93c', '#fff4e0'] });
      wall({ c: '#7a2140', trim: '#ffc93c', base: '#5e1a30', sign: '沒光科技公司 尾牙晚會', sb: '#c9243f', sc: '#ffe08a', glow: .35, draw(k) { for (let i = 0; i < 22; i++) k.cap(.24, 2.6, i % 2 ? '#d8344e' : '#c02a44', -6.6 + i * .63, 1.85, -7.1, { a: 10 }); k.box(9, .5, 1.1, '#5a3a86', 0, .28, -6.5, { r: .08 }); for (let i = 0; i < 12; i++) k.ball(.08, '#fff3b0', -4.2 + i * .764, .3, -5.94, { a: 8, b: 6 }); for (let i = 0; i < 24; i++) k.ball(.09, i % 2 ? '#fff3b0' : '#ffc93c', -6.9 + i * .6, 4.66, -6.86, { a: 8, b: 6 }); } });
      k = new Kit(); k.cyl(1.4, 1.48, .45, '#ffc93c', 0, .25, 0, { a: 40, ao: .2, aoh: .3 }); k.cyl(1.15, 1.25, .3, '#c9243f', 0, .6, 0, { a: 36 }); for (const s of [-1, 1]) { k.box(.16, 1.7, .5, '#ffc93c', s * 1.32, 1.5, 0, { r: .07 }); k.ball(.17, '#fff4e0', s * 1.42, 2.2, 0); } root.add(k.mesh()); obstacles.push([0, 0, 1.6]);
      crown = new T.Group(); spin = new T.Group(); k = new Kit(); for (let i = 0; i < 8; i++) k.box(1.9, .1, .9, ['#ff6f59', '#ffc93c', '#57b6c9', '#ff8fa3'][i % 4], 0, Math.cos(i * .785) * 1.02, Math.sin(i * .785) * 1.02, { rx: i * .785, r: .04 }); for (const s of [-1, 1]) k.cyl(1.02, 1.02, .08, '#fff4e0', s * .95, 0, 0, { rz: Math.PI / 2, a: 8 }); spin.add(k.mesh()); spin.position.y = 2.2; crown.add(spin); root.add(crown); fixed.push(['lotto', 0, 2, 0, 1.25, 2.4]); C.spinX = 1;
      cart('加菜（真的）'); for (const [x, z] of [[4.9, .7], [-4.7, 3.7]]) { k = table(x, z, '#e8372f', 1); k.cyl(.5, .5, .06, '#ffffff', x, .9, z, { a: 26 }); k.ball(.24, '#c8762f', x, 1.02, z, { s: [1.3, .8, 1] }); for (let i = 0; i < 5; i++) { const a = i * 1.26; k.cyl(.14, .1, .05, '#fff4e0', x + Math.cos(a) * .7, .88, z + Math.sin(a) * .7); k.cyl(.045, .035, .16, '#ffb347', x + Math.cos(a + .4) * .72, .93, z + Math.sin(a + .4) * .72, { a: 8 }); } root.add(k.mesh()); }
      k = new Kit(); k.box(1.25, 2.3, .95, '#2f2a48', 0, 1.15, 0, { r: .1 }); for (const [y, r] of [[.65, .46], [1.6, .34]]) { k.cyl(r, r, .06, '#5a5380', 0, y, .48, { rx: Math.PI / 2, a: 26 }); k.cyl(r * .75, r * .5, .08, '#1c1830', 0, y, .5, { rx: Math.PI / 2, a: 22 }); k.ball(r * .3, '#ffc93c', 0, y, .52); } prop('speaker', k, 6, -3.4, -.5, 2.3, .75, { or: 1.1 });
      for (const [i, x] of [3.1, 4.65].entries()) { k = new Kit(); [[0, .45, 0, .9, i ? '#57b6c9' : '#ffc93c'], [-.1, 1.2, .02, .62, i ? '#ff8fa3' : '#66bb9a'], [.05, 1.7, 0, .4, '#a98be0']].forEach(([a, y, z, w, c]) => { k.box(w, w * .85, w * .9, c, a, y, z, { r: .05 }); k.box(w * .18, w * .87, w * .92, '#ffffff', a, y, z, { r: .02 }); }); for (const s of [-1, 1]) k.tor(.1, .035, '#ffffff', .05 + s * .1, 1.93, 0, { a: 12 }); prop('gift', k, x, -5.35, 0, 2, .6, { or: .9 }); }
      board([{ t: '今晚獎項', s: 58, y: 62, c: '#d8574a' }, { t: '頭獎：再接再厲', s: 38, y: 142, c: '#4b4654' }, { t: '貳獎：感謝參與', s: 38, y: 196, c: '#4b4654' }]);
      for (let i = 0; i < 3; i++) { k = new Kit(); k.cyl(.36, .36, .6, '#e8372f', 0, .42, 0, { a: 22 }); for (const y of [.14, .7]) { k.cyl(.39, .39, .08, '#ffc93c', 0, y, 0, { a: 22 }); } k.cyl(.34, .34, .03, '#fff4e0', 0, .755, 0, { a: 22 }); for (const s of [-1, 1]) k.cap(.03, .4, '#c98d5f', s * .1, .82, 0, { rx: Math.PI / 2, ry: s * .4, a: 6 }); prop('drum', k, -6.7 + i * .85, 6.4, 0, .9, .42); }
      ropes(); decoys();
    }
    return { root, props, obstacles, fixed, crown, spin, clouds, C, free(x, z, r) { return Math.abs(x) < 6.9 && z > -5.4 && z < 6.9 && obstacles.every(o => Math.hypot(x - o[0], z - o[1]) > o[2] + r); } };
  }
  window.World = { build };
})();
