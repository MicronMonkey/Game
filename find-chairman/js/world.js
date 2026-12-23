/* 場景：大廠午休中庭（微縮模型） */
(function () {
  const T = THREE, { Kit, plant, carton } = Models;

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

  function build(scene) {
    const props = [];      // 可以點的道具
    const obstacles = [];  // [x, z, r]
    const root = new T.Group(); scene.add(root);
    let k = new Kit();

    // 地台：蛋糕切面般的層次
    k.box(17.4, .5, 17.4, '#8ccf7e', 0, -.28, 0, { r: .24, seg: 4 });
    k.box(17.1, .7, 17.1, '#c98d5f', 0, -.8, 0, { r: .2, seg: 3 });
    k.box(16.6, .5, 16.6, '#a9704a', 0, -1.3, 0, { r: .24, seg: 3 });
    // 地磚
    const tc = ['#f6e3c5', '#f1d9b6', '#f9ead0', '#eed3ae'];
    for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) {
      if ((i < 1 || i > 12) && (j < 1 || j > 12)) continue;
      k.cube(1.02, .1, 1.02, tc[(i * 7 + j * 3 + ((i * j) % 3)) % 4], (i - 6.5) * 1.07, .0, (j - 6.5) * 1.07);
    }
    // 圓形步道
    k.add(new T.RingGeometry(2.35, 3.75, 60), '#f4b98a', 0, .056, 0, { rx: -Math.PI / 2 });
    k.add(new T.RingGeometry(2.3, 2.38, 60), '#fff4e0', 0, .06, 0, { rx: -Math.PI / 2 });
    k.add(new T.RingGeometry(3.72, 3.8, 60), '#fff4e0', 0, .06, 0, { rx: -Math.PI / 2 });
    // 草叢小花
    for (let i = 0; i < 90; i++) {
      const s = i % 4, u = ((i * 0.6180339) % 1) * 16.4 - 8.2, e = 8.05 + ((i * 7) % 5) * .07;
      const [x, z] = s === 0 ? [u, e] : s === 1 ? [e, u] : s === 2 ? [-e, u] : [u, -e];
      if (i % 3) k.ball(.13 + (i % 5) * .025, i % 2 ? '#62b86f' : '#79c96f', x, .02, z, { a: 7, b: 5, s: [1, .8, 1] });
      else { k.cyl(.012, .012, .18, '#4fa564', x, .08, z, { a: 4 }); k.ball(.06, ['#ff8fa3', '#ffd23f', '#ffffff'][i % 9 / 3 | 0], x, .19, z, { a: 7, b: 5, s: [1, .6, 1] }); }
    }
    root.add(k.mesh());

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
    root.add(sign(signTexture([{ t: '共體時艱股份有限公司', s: 92, y: 78, c: '#fff7ea' }], 1100, 150, '#d8574a'), 6.4, .87, -.55, 5.55, -6.5));
    { const b = new Kit(); b.box(6.7, 1.12, .16, '#fff7ea', -.55, 5.55, -6.62, { r: .07 }); for (const x of [-2.9, 1.8]) b.cyl(.06, .06, .6, '#7f90a6', x, 5, -6.75, { a: 8 }); root.add(b.mesh()); }
    root.add(sign(signTexture([{ t: '正門', s: 60, y: 42, c: '#d8574a' }], 256, 80, '#ffffff'), 1, .3, 0, 2.38, -5.74));

    // 中央大樹＋圓椅
    k = new Kit();
    k.cyl(1.35, 1.42, .42, '#fff4e0', 0, .22, 0, { a: 36, ao: .2, aoh: .3 }); k.cyl(1.2, 1.2, .06, '#7a4e35', 0, .44, 0, { a: 30 });
    k.tor(1.33, .09, '#e79a5f', 0, .46, 0, { rx: Math.PI / 2, a: 40 });
    k.cyl(.2, .34, 1.7, '#a9704a', 0, 1.2, 0, { a: 12 }); k.cyl(.09, .13, .9, '#a9704a', .32, 2, .1, { rz: -.7, a: 8 }); k.cyl(.09, .13, .9, '#a9704a', -.32, 1.95, 0, { rz: .75, a: 8 });
    root.add(k.mesh()); obstacles.push([0, 0, 1.6]);
    k = new Kit(); const lf = ['#6cc174', '#58ad66', '#83cf7c', '#4d9f5e'];
    for (let i = 0; i < 26; i++) { const a = i * 2.4, h = i / 26, r = 1.22 * Math.sqrt(1 - Math.pow(h * 1.5 - .5, 2) * .85); k.ball(.58 - h * .12, lf[i % 4], Math.cos(a) * r, 2.35 + h * 1.35, Math.sin(a) * r, { a: 11, b: 8, s: [1, .88, 1] }); }
    k.ball(1.1, '#58ad66', 0, 2.9, 0); for (let i = 0; i < 9; i++) { const a = i * 2.1; k.ball(.09, '#ff7a59', Math.cos(a) * 1.68, 2.45 + (i % 4) * .32, Math.sin(a) * 1.6, { a: 8, b: 6 }); }
    const crown = k.mesh(); root.add(crown);

    // 餐車（左）
    k = new Kit(); const cx = -5.4, cz = -1.4;
    k.box(1.5, 1, 2.7, '#4bb3b8', cx, .5, cz, { r: .1, ao: .2, aoh: .5 }); k.box(1.75, .1, 2.95, '#fff4e0', cx, 1.04, cz, { r: .04 });
    for (const s of [-1, 1]) for (const e of [-1, 1]) k.cyl(.045, .045, 1.7, '#fff7ea', cx + s * .68, 1.3, cz + e * 1.3, { a: 8 });
    for (let i = 0; i < 8; i++) k.box(2.1, .1, .385, i % 2 ? '#ffffff' : '#ff6f59', cx + .08, 2.25, cz - 1.35 + i * .386, { rz: -.16, r: .03 });
    for (let i = 0; i < 8; i++) k.ball(.19, i % 2 ? '#ffffff' : '#ff6f59', cx + 1.1, 2.05, cz - 1.35 + i * .386, { s: [.3, .85, 1], a: 10, b: 7 });
    for (let i = 0; i < 9; i++) { const c = ['#e8543f', '#ffc93c', '#5b8def'][i % 3]; k.box(.36, .13, .3, c, cx + .35 - (i % 2) * .02, 1.16 + (i / 3 | 0) * .14, cz - .9 + (i % 3) * .36, { r: .03 }); }
    k.cyl(.27, .22, .34, '#d7dde6', cx + .3, 1.26, cz + .85); k.cyl(.23, .23, .02, '#c8762f', cx + .3, 1.43, cz + .85); for (let i = 0; i < 5; i++) k.ball(.055, '#f7e2b0', cx + .3 + Math.cos(i * 2.3) * .13, 1.45, cz + .85 + Math.sin(i * 2.3) * .13, { a: 7, b: 5 });
    root.add(k.mesh()); obstacles.push([cx, cz - .8, 1.15], [cx, cz + .8, 1.15]);
    root.add(sign(signTexture([{ t: '便當（變小了）', s: 62, y: 66, c: '#d8574a' }], 512, 128, '#fff4e0'), 2, .5, cx + .765, .55, cz, Math.PI / 2));

    // 販賣機
    for (const [i, x] of [3.1, 4.65].entries()) {
      k = new Kit(); const c = i ? '#5b8def' : '#ff6f59';
      k.box(1.2, 2.1, .8, c, 0, 1.05, 0, { r: .09, ao: .2, aoh: .6 }); k.box(.8, 1.25, .05, '#e9fbff', -.12, 1.3, .4, { r: .03 });
      for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) k.cyl(.065, .065, .22, ['#ffc93c', '#66bb7a', '#ff8fa3', '#a88bea', '#ffffff'][(r * 3 + q) % 5], -.4 + q * .19, .93 + r * .37, .44, { a: 9 });
      k.box(.72, .2, .05, '#3b3345', -.12, .36, .4, { r: .03 }); k.box(.16, .4, .04, '#fff7ea', .43, 1.35, .41, { r: .02 }); k.ball(.035, '#ffc93c', .43, 1.46, .44, { a: 7, b: 5 });
      const m = k.mesh(); const g = new T.Group(); g.add(m); g.position.set(x, .05, -6.05); root.add(g);
      props.push({ type: 'vend', g, h: 2.1, r: .65, y: 1.05 }); obstacles.push([x, -6.05, .9]);
    }
    // 流動廁所
    { k = new Kit(); k.box(1.25, 2.2, 1.25, '#57b6c9', 0, 1.1, 0, { r: .08, ao: .2, aoh: .6 }); k.box(1.4, .16, 1.4, '#ffffff', 0, 2.25, 0, { r: .07 }); k.box(.88, 1.75, .06, '#d8f3f7', 0, 1.02, .63, { r: .04 }); k.cyl(.04, .04, .03, '#ff5d73', .3, 1.05, .67, { rx: Math.PI / 2 }); k.ball(.12, '#2f7f90', 0, 1.62, .66, { s: [1, 1, .2] }); k.box(.24, .3, .03, '#2f7f90', 0, 1.36, .66, { r: .08 });
      const g = new T.Group(); g.add(k.mesh()); g.position.set(6, .05, -3.4); g.rotation.y = -.5; root.add(g); props.push({ type: 'wc', g, h: 2.2, r: .75, y: 1.1 }); obstacles.push([6, -3.4, 1.15]); }
    // 公告欄
    { k = new Kit(); for (const s of [-1, 1]) k.cyl(.05, .05, 1.7, '#a9704a', s * .85, .85, 0, { a: 8 }); k.box(2, 1.2, .1, '#a9704a', 0, 1.25, 0, { r: .04 }); k.box(1.84, 1.04, .04, '#e9c28f', 0, 1.25, .05, { r: .02 }); k.box(2.2, .1, .4, '#ef7d57', 0, 1.92, .05, { r: .04 });
      const g = new T.Group(); g.add(k.mesh());
      g.add(sign(signTexture([{ t: '重要公告', s: 58, y: 62, c: '#d8574a' }, { t: '（內容請洽', s: 40, y: 142, c: '#4b4654' }, { t: '還沒公告的公告）', s: 40, y: 196, c: '#4b4654' }], 380, 256, '#ffffff'), 1.05, .72, -.32, 1.28, .08));
      g.add(sign(signTexture([{ t: '誠徵', s: 46, y: 46, c: '#fff' }, { t: '勇氣', s: 62, y: 116, c: '#ffe08a' }], 180, 170, '#5b8def'), .5, .47, .58, 1.3, .08));
      g.position.set(-3, .05, -5.4); root.add(g); props.push({ type: 'board', g, h: 1.9, r: .95, y: 1.2 }); obstacles.push([-3.6, -5.4, .7], [-2.4, -5.4, .7]); }
    // 陽傘桌
    for (const [x, z, c] of [[4.9, .7, '#ffc93c'], [-4.7, 3.7, '#ff8fa3']]) {
      k = new Kit(); k.cyl(.72, .72, .08, '#fff7ea', x, .78, z, { a: 28 }); k.cyl(.07, .07, 2.5, '#fff7ea', x, 1.25, z, { a: 10 }); k.cyl(.35, .4, .08, '#c9b79c', x, .09, z);
      for (let i = 0; i < 8; i++) k.add(new T.ConeGeometry(1.4, .6, 2, 1, true, i * Math.PI / 4, Math.PI / 4), i % 2 ? '#ffffff' : c, x, 2.62, z);
      k.ball(.09, c, x, 2.94, z); k.box(.36, .1, .28, '#e8543f', x - .3, .87, z + .3, { r: .03 }); k.cyl(.07, .055, .18, '#d9a066', x + .32, .91, z + .2); k.cyl(.012, .012, .16, '#ff5d73', x + .32, 1.05, z + .2, { a: 5 });
      for (let i = 0; i < 3; i++) { const a = i * 2.09 + .6; k.cyl(.22, .2, .09, c, x + Math.cos(a) * 1.12, .46, z + Math.sin(a) * 1.12); k.cyl(.05, .1, .4, '#fff7ea', x + Math.cos(a) * 1.12, .24, z + Math.sin(a) * 1.12, { a: 8 }); }
      root.add(k.mesh()); obstacles.push([x, z, 1.3]);
    }
    // 機車
    for (let i = 0; i < 3; i++) {
      k = new Kit(); const c = ['#ff6f59', '#ffd23f', '#66bb9a'][i];
      for (const s of [-1, 1]) { k.tor(.17, .07, '#3b3345', 0, .23, s * .46, { ry: Math.PI / 2, a: 16 }); k.cyl(.09, .09, .1, '#d7dde6', 0, .23, s * .46, { rz: Math.PI / 2, a: 10 }); }
      k.box(.3, .3, .55, c, 0, .48, -.36, { r: .12, seg: 3 }); k.box(.28, .1, .5, '#4b3a42', 0, .68, -.33, { r: .05 }); k.box(.26, .08, .4, c, 0, .3, .08, { r: .04 }); k.box(.32, .62, .13, c, 0, .62, .37, { rx: -.22, r: .06, seg: 3 }); k.cap(.03, .46, '#3b3345', 0, .98, .3, { rz: Math.PI / 2, a: 7 }); k.ball(.08, '#fff7c4', 0, .84, .42, { a: 9, b: 7 }); for (const s of [-1, 1]) k.ball(.06, '#d7dde6', s * .26, 1.14, .3, { s: [1.2, 1, .4], a: 8, b: 6 });
      const g = new T.Group(); g.add(k.mesh()); g.position.set(-6.7 + i * .85, .05, 6.4); g.rotation.y = .35; root.add(g); props.push({ type: 'moto', g, h: 1.1, r: .5, y: .5 }); obstacles.push([-6.7 + i * .85, 6.4, .6]);
    }
    // 路燈與彩旗
    k = new Kit(); const poles = [[-6.9, -4.6], [6.9, -5.2], [6.9, 6.6], [-6.9, 1.6]];
    for (const [x, z] of poles) { k.cyl(.06, .09, 3.6, '#5d6b86', x, 1.8, z, { a: 10 }); k.cyl(.16, .2, .2, '#5d6b86', x, .12, z); k.ball(.2, '#fff3c4', x, 3.72, z, { a: 12, b: 9 }); obstacles.push([x, z, .4]); }
    const cols = ['#ff6f59', '#ffc93c', '#57b6c9', '#ff8fa3', '#83cf7c'];
    const rope = (a, b) => { const n = 13; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, y = 3.55 - Math.sin(t * Math.PI) * .75, ry = -Math.atan2(b[1] - a[1], b[0] - a[0]); k.add(new T.ConeGeometry(.19, .36, 3), cols[i % 5], x, y - .2, z, { rx: Math.PI, ry, s: [1, 1, .2] }); k.cyl(.012, .012, Math.hypot(b[0] - a[0], b[1] - a[1]) / n * 1.04, '#ffffff', x, y, z, { rz: Math.PI / 2 - Math.cos(t * Math.PI) * -.16, ry, order: 'YXZ', a: 4 }); } };
    rope(poles[0], poles[1]); rope(poles[3], poles[0]);
    root.add(k.mesh());

    // 一般盆栽、一般紙箱（誘餌）
    const pots = [[-1.9, -5.9], [1.9, -5.9], [6.6, -1.2], [2.5, 6.4], [-6.6, 3.9], [6.5, 3.4]];
    pots.forEach(([x, z], i) => { const g = new T.Group(); g.add(plant(i)); g.position.set(x, .05, z); g.rotation.y = i; g.scale.setScalar(.95 + (i % 3) * .08); root.add(g); props.push({ type: 'pot', g, h: 1.4, r: .48, y: .7 }); obstacles.push([x, z, .62]); });
    const boxes = [[5.2, 5.6, .2, 0], [4.2, 6.2, -.3, 0], [4.75, 5.85, .1, .77], [-6.4, -5.6, .4, 0], [-5.4, -5.9, -.1, 0], [-1.6, 6.5, .5, 0]];
    boxes.forEach(([x, z, ry, y], i) => { const g = new T.Group(); g.add(carton(false)); g.position.set(x, .05 + y, z); g.rotation.y = ry; root.add(g); props.push({ type: 'box', g, h: .85, r: .5, y: .4, cat: i === 1 || i === 4 }); if (!y) obstacles.push([x, z, .75]); });

    // 雲
    const clouds = []; const cm = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: .35 });
    for (let i = 0; i < 6; i++) { const q = new Kit(); for (let j = 0; j < 5; j++) q.ball(.8 - Math.abs(j - 2) * .17, '#fff', (j - 2) * .75, Math.sin(j * 2) * .12, 0, { a: 12, b: 9 }); const m = new T.Mesh(q.geo(), cm); m.position.set([-11, 11, -13, 13, -7, 8][i], [-2.6, -3.4, 4.5, 5.5, 8.2, 8.8][i], [2, -1, -9, -10, -13, -14][i]); m.userData.x = m.position.x; scene.add(m); clouds.push(m); }

    return { root, props, obstacles, crown, clouds, free(x, z, r) { return Math.abs(x) < 6.9 && z > -5.4 && z < 6.9 && obstacles.every(o => Math.hypot(x - o[0], z - o[1]) > o[2] + r); } };
  }
  window.World = { build };
})();
