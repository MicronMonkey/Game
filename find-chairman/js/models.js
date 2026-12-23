/* 模型工坊：所有角色與道具都用程式雕出來（黏土公仔風），合併成單一網格以節省手機效能 */
(function () {
  const T = THREE, merge = T.BufferGeometryUtils.mergeGeometries;
  const M4 = T.Matrix4, V3 = T.Vector3;

  // 共用材質：頂點上色 + 邊緣柔光，讓塑膠黏土感更明顯
  function clay(opt) {
    const m = new T.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: .62, metalness: 0 }, opt || {}));
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
         totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .86, .7) * rim * .55;`);
    };
    return m;
  }
  const MAT = clay();
  const GLOSS = clay({ roughness: .22 });

  class Kit {
    constructor() { this.g = []; }
    add(geo, color, x = 0, y = 0, z = 0, o = {}) {
      let g = geo.index ? geo.toNonIndexed() : geo.clone();
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
      const s = o.s === undefined ? [1, 1, 1] : (Array.isArray(o.s) ? o.s : [o.s, o.s, o.s]);
      const q = new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'XYZ'));
      g.applyMatrix4(new M4().compose(new V3(x, y, z), q, new V3(...s)));
      const c = new T.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3), p = g.attributes.position;
      for (let i = 0; i < n; i++) {
        let k = 1;
        if (o.ao) k = 1 - o.ao * (1 - Math.min(1, Math.max(0, (p.getY(i) - (o.ao0 || 0)) / (o.aoh || 1))));
        a[i * 3] = c.r * k; a[i * 3 + 1] = c.g * k; a[i * 3 + 2] = c.b * k;
      }
      g.setAttribute('color', new T.BufferAttribute(a, 3));
      this.g.push(g); return this;
    }
    box(w, h, d, c, x, y, z, o = {}) { return this.add(new T.RoundedBoxGeometry(w, h, d, o.seg || (Math.max(w, h, d) < .4 ? 1 : 2), Math.min(o.r === undefined ? .05 : o.r, w / 2.01, h / 2.01, d / 2.01)), c, x, y, z, o); }
    cube(w, h, d, c, x, y, z, o) { return this.add(new T.BoxGeometry(w, h, d), c, x, y, z, o); }
    ball(r, c, x, y, z, o = {}) { return this.add(new T.SphereGeometry(r, o.a || 14, o.b || 10), c, x, y, z, o); }
    cyl(r1, r2, h, c, x, y, z, o = {}) { return this.add(new T.CylinderGeometry(r1, r2, h, o.a || 18), c, x, y, z, o); }
    cap(r, l, c, x, y, z, o = {}) { return this.add(new T.CapsuleGeometry(r, l, 3, o.a || 10), c, x, y, z, o); }
    tor(r, t, c, x, y, z, o = {}) { return this.add(new T.TorusGeometry(r, t, 8, o.a || 20, o.arc || Math.PI * 2), c, x, y, z, o); }
    lathe(pts, c, x, y, z, o = {}) { return this.add(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), o.a || 18), c, x, y, z, o); }
    geo() { return merge(this.g); }
    mesh(mat, shadow = true) { const m = new T.Mesh(this.geo(), mat || MAT); m.castShadow = shadow; m.receiveShadow = true; return m; }
  }

  const SKIN = ['#f6cda8', '#eeb88d', '#ffdcbe', '#d99b6c', '#f3c39b'];
  const DARK = '#2b2430';

  function face(k, o) {
    // 臉朝 +z，頭中心在 (0,.34,0)
    const y = .33;
    if (o.sleepy) { for (const s of [-1, 1]) k.tor(.045, .012, DARK, s * .13, y + .01, .335, { arc: Math.PI, rz: Math.PI, a: 10 }); }
    else for (const s of [-1, 1]) { k.ball(.04, DARK, s * .13, y, .335, { s: [1, 1.25, .5], a: 10, b: 8 }); k.ball(.013, '#ffffff', s * .13 + .013, y + .02, .355, { a: 6, b: 5 }); }
    for (const s of [-1, 1]) k.ball(.05, '#f08a7a', s * .215, y - .085, .285, { s: [1, .65, .35], ry: s * .55, a: 10, b: 6 });
    if (o.brow !== 0) for (const s of [-1, 1]) k.cap(.011, .06, o.hairC || DARK, s * .13, y + .095, .335, { rz: Math.PI / 2 + s * (o.brow || .15), a: 6 });
    if (o.mouth === 'o') k.ball(.035, '#7d2b32', 0, y - .12, .335, { s: [1, 1.2, .4], a: 10, b: 8 });
    else if (o.mouth !== 'none') k.tor(.045, .011, '#7d2b32', 0, y - .085, .34, { arc: Math.PI, rz: Math.PI, a: 10 });
    k.ball(.032, o.skin, 0, y - .045, .365, { a: 8, b: 6 });
  }

  function hair(k, st, c) {
    const y = .36;
    const shell = (cut, r = .378) => k.add(new T.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, cut), c, 0, y, -.02, { rx: -.38 });
    switch (st) {
      case 'short': shell(1.45); for (let i = -2; i <= 2; i++) k.ball(.1, c, i * .1, y + .24 - Math.abs(i) * .035, .24, { s: [1, .7, .8], a: 8, b: 6 }); break;
      case 'bob': shell(1.75, .395); k.ball(.17, c, -.3, y - .13, -.03, { s: [.6, 1.3, 1.1] }); k.ball(.17, c, .3, y - .13, -.03, { s: [.6, 1.3, 1.1] }); k.cap(.075, .32, c, 0, y + .21, .27, { rz: Math.PI / 2, a: 8 }); break;
      case 'pony': shell(1.6); k.ball(.1, '#ff8fa3', 0, y + .16, -.36, { a: 8, b: 6 }); k.ball(.15, c, 0, y - .06, -.46, { s: [.8, 1.7, .8] }); k.ball(.14, c, .12, y + .22, .22, { s: [1.7, .6, .8] }); break;
      case 'bun': shell(1.55); k.ball(.17, c, 0, y + .43, -.06); k.ball(.13, c, -.12, y + .22, .23, { s: [1.7, .6, .8] }); break;
      case 'spiky': shell(1.4); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; k.add(new T.ConeGeometry(.09, .22, 7), c, Math.cos(a) * .2, y + .33, Math.sin(a) * .2 - .02, { rz: -Math.cos(a) * .7, rx: Math.sin(a) * .7 }); } k.add(new T.ConeGeometry(.1, .24, 7), c, 0, y + .42, 0); break;
      case 'curly': for (let i = 0; i < 20; i++) { const a = i * 2.4, h = i / 20; k.ball(.13, c, Math.cos(a) * .33 * Math.sqrt(1 - h * h * .8), y + .06 + h * .34, Math.sin(a) * .33 * Math.sqrt(1 - h * h * .8) - .06, { a: 8, b: 5 }); } break;
      case 'bald': for (const s of [-1, 1]) k.ball(.12, c, s * .32, y - .02, -.08, { s: [.5, .9, 1.2] }); k.cap(.012, .14, c, .02, y + .38, 0, { rz: 1.1, a: 5 }); break;
      case 'silver': shell(1.5); tuft(k, y + .3, .06, .92, c); break;
      case 'cap': shell(1.5); k.add(new T.SphereGeometry(.4, 18, 9, 0, 6.29, 0, 1.4), '#ff7a59', 0, y + .03, 0); k.cyl(.24, .24, .035, '#e4633f', 0, y + .11, .34, { s: [1, 1, .8] }); break;
      case 'helmet': k.add(new T.SphereGeometry(.42, 20, 10, 0, 6.29, 0, 1.5), '#ffd23f', 0, y + .03, 0); k.cyl(.45, .47, .04, '#f2b90c', 0, y + .06, .03); k.box(.09, .06, .7, '#fff0a8', 0, y + .43, 0, { r: .03 }); break;
      case 'party': shell(1.45); k.add(new T.ConeGeometry(.17, .42, 14), ['#ff6f59', '#ffc93c', '#57b6c9', '#a98be0'][c.charCodeAt(2) % 4], 0, y + .52, 0); k.ball(.06, '#ffffff', 0, y + .74, 0, { a: 8, b: 6 }); break;
      case 'hood': k.add(new T.SphereGeometry(.425, 20, 14, Math.PI * .5 + .82, Math.PI * 2 - 1.64), '#f4f8fb', 0, y - .02, -.01); k.add(new T.SphereGeometry(.42, 20, 8, 0, 6.29, 0, .95), '#f4f8fb', 0, y - .02, 0); break;
    }
  }

  // 一般同事
  function person(o) {
    const g = new T.Group();
    const c = Object.assign({ skin: SKIN[0], hair: 'short', hairC: '#3a2a26', top: '#5b8def', pants: '#39405c', shoes: '#fff6ea', fat: 1 }, o);
    const suit = c.hair === 'hood'; if (suit) { c.top = '#f4f8fb'; c.pants = '#e8eff5'; c.shoes = '#dfe8f0'; }
    let k = new Kit();
    for (const s of [-1, 1]) { k.cap(.1, .22, c.pants, s * .12, .27, 0, { ao: .35, aoh: .4 }); k.ball(.125, c.shoes, s * .125, .075, .05, { s: [.95, .62, 1.4], ao: .25, aoh: .15 }); }
    k.lathe([[0, 0], [.2, 0], [.255, .05], [.27, .16], [.245, .34], [.19, .47], [.1, .53], [0, .54]], c.top, 0, .38, 0, { s: [c.fat, 1, c.fat * .86], ao: .22, ao0: .38, aoh: .3 });
    if (c.skirt) k.lathe([[.36, 0], [.33, .05], [.24, .24], [.2, .28]], c.pants, 0, .22, 0);
    k.cyl(.09, .1, .1, c.skin, 0, .93, 0);
    if (c.vest) { k.lathe([[.262, .05], [.285, .16], [.258, .34], [.2, .47]], c.vest, 0, .385, 0, { s: [c.fat, 1, c.fat * .87] }); k.tor(.275, .018, '#fff7c4', 0, .56, 0, { rx: Math.PI / 2, s: [c.fat, c.fat * .87, 1] }); }
    if (c.badge) { for (const s of [-1, 1]) k.cap(.011, .28, c.badge, s * .055, .77, .205, { rz: s * -.3, rx: -.32, a: 5 }); k.box(.12, .15, .02, '#ffffff', 0, .59, .25, { r: .015 }); k.box(.05, .055, .01, c.badge, 0, .61, .262, { r: .005 }); }
    if (c.collar) for (const q of [-1, 1]) k.box(.13, .05, .1, '#ffffff', q * .075, .905, .11, { rz: q * -.45, rx: .5, r: .02 });
    if (c.tie) { k.ball(.04, c.tie, 0, .865, .165, { a: 8, b: 6 }); k.box(.085, .27, .025, c.tie, 0, .72, .235, { rx: -.24, r: .012 }); }
    if (c.apron) { k.lathe([[.27, 0], [.29, .16], [.26, .3]], c.apron, 0, .37, .012, { s: [.98, 1, .9] }); }
    const body = k.mesh(); g.add(body);

    k = new Kit();
    k.ball(.36, c.skin, 0, .34, 0, { s: [1, .95, .97], a: 20, b: 13 });
    for (const s of [-1, 1]) k.ball(.07, c.skin, s * .355, .31, 0, { s: [.6, 1, .9], a: 8, b: 6 });
    face(k, c); hair(k, c.hair, c.hairC);
    if (c.glasses) { for (const s of [-1, 1]) k.tor(.085, .013, c.glasses, s * .13, .335, .365, { a: 16 }); k.cap(.011, .05, c.glasses, 0, .345, .375, { rz: Math.PI / 2, a: 5 }); }
    if (c.mask || suit) k.ball(.2, suit ? '#e4eef6' : '#a9dbe8', 0, .225, .2, { s: [1.05, .68, .85] });
    const head = k.mesh(); head.position.y = .93; g.add(head);

    const arm = (s, item) => {
      const a = new Kit(); a.cap(.075, .24, c.top, 0, -.14, 0); a.ball(.075, suit ? '#9fc6e6' : c.skin, 0, -.32, 0, { a: 10, b: 8 });
      if (item) items[item](a);
      const m = a.mesh(); m.castShadow = false; m.position.set(s * .235 * c.fat, .82, 0); m.rotation.z = s * .22; g.add(m); return m;
    };
    const armL = arm(-1, c.itemL), armR = arm(1, c.item);
    if (c.item) armR.rotation.x = -1.15; if (c.itemL) armL.rotation.x = -1.15;
    g.userData = { body, head, armL, armR, rx: armR.rotation.x, lx: armL.rotation.x };
    return g;
  }
  const items = {
    bento(a) { a.box(.34, .1, .26, '#e8543f', -.08, -.4, .06, { rx: Math.PI / 2 - .4, r: .03 }); a.box(.29, .04, .21, '#fff8ea', -.08, -.38, .115, { rx: Math.PI / 2 - .4, r: .02 }); },
    cup(a) { a.cyl(.055, .07, .2, '#f7efe0', 0, -.36, .1, { rx: Math.PI / 2 }); a.cyl(.075, .075, .03, '#7c4a2d', 0, -.36, .21, { rx: Math.PI / 2 }); },
    boba(a) { a.cyl(.085, .065, .22, '#d9a066', 0, -.36, .1, { rx: Math.PI / 2 }); a.cyl(.09, .09, .02, '#ffffff', 0, -.36, .215, { rx: Math.PI / 2 }); a.cyl(.014, .014, .18, '#ff5d73', 0, -.36, .29, { rx: Math.PI / 2, a: 6 }); },
    phone(a) { a.box(.12, .2, .025, '#23283a', 0, -.38, .08, { rx: Math.PI / 2 + .6, r: .02 }); a.box(.1, .17, .01, '#9be7ff', 0, -.372, .096, { rx: Math.PI / 2 + .6, r: .01 }); },
    paper(a) { a.box(.26, .34, .02, '#ffffff', -.08, -.4, .1, { rx: Math.PI / 2 - .2, r: .01 }); }
  };

  /* 虛構的理事長：天藍襯衫、深色長褲、白髮旁分。真假看三點：金框墨鏡、紅領帶、尖頭皮鞋 */
  const BOSS = { shirt: '#7cc8f5', pants: '#2f3550', hair: '#f6f5f0', hair2: '#d9dce0', gold: '#ffc93c', tie: '#e8372f', shoe: '#8b4722', skin: '#eeb88d' };
  function tuft(k, y, z, s = 1, c = BOSS.hair) { // 旁分白髮，往一邊甩過去
    [[-.2, -.05, .02, .15], [-.08, .02, .08, .19], [.08, .05, .1, .2], [.21, .01, .08, .16], [.29, -.09, .05, .11]].forEach(([dx, dy, dz, r]) => k.ball(r * s, c, dx * s, y + dy * s, z + dz * s, { s: [1.15, .85, 1.25], a: 14, b: 10 }));
    for (let q = 0; q < 3; q++) for (let i = 0; i < 6; i++) { const t = i / 5; k.ball(.02 * s, '#c3c8d0', (-.16 + t * .42) * s, y + (.13 + Math.sin(t * 3) * .1 - q * .055) * s, z + (.1 + q * .095) * s, { a: 5, b: 3, s: [3, .7, .9] }); }
  }
  function bossShoes(k, sp = .13) { for (const s of [-1, 1]) { k.ball(.12, BOSS.shoe, s * sp, .075, .07, { s: [.9, .62, 1.55] }); k.add(new T.ConeGeometry(.075, .22, 10), BOSS.shoe, s * sp, .068, .29, { rx: Math.PI / 2 - .3 }); k.box(.12, .025, .055, BOSS.gold, s * sp, .142, .09, { r: .008 }); } }
  function plainShoes(k, sp = .13) { for (const s of [-1, 1]) k.ball(.125, '#ffffff', s * sp, .075, .07, { s: [.95, .62, 1.4] }); }
  function shades(k, y, z, w = .125, f = 1) { for (const s of [-1, 1]) { k.box(.2 * f, .14 * f, .05, '#3b1f4d', s * w, y, z, { r: .05, ry: s * .2, seg: 3 }); k.tor(.088 * f, .015, BOSS.gold, s * w, y, z + .025, { s: [1.12, .82, 1], ry: s * .2 }); } }
  function boss(suit) {
    const g = new T.Group(); let k = new Kit(); const B = suit ? Object.assign({}, BOSS, { shirt: '#f4f8fb', pants: '#e3ebf2' }) : BOSS;
    for (const s of [-1, 1]) k.cap(.105, .22, B.pants, s * .13, .28, 0, { ao: .3, aoh: .4 });
    bossShoes(k);
    k.lathe([[0, 0], [.21, 0], [.27, .05], [.285, .17], [.265, .34], [.21, .47], [.11, .54], [0, .55]], B.shirt, 0, .38, 0, { s: [1, 1, .86], ao: .2, ao0: .38, aoh: .3 });
    k.tor(.262, .026, '#5a3522', 0, .43, 0, { rx: Math.PI / 2, s: [1, .86, 1] }); k.box(.09, .07, .03, BOSS.gold, 0, .43, .232, { r: .01 });
    for (const s of [-1, 1]) k.box(.14, .055, .1, '#ffffff', s * .08, .915, .12, { rz: s * -.45, rx: .5, r: .02 });
    k.box(.12, .1, .02, suit ? '#c9dcea' : '#a4dbfa', -.14, .74, .215, { rx: -.2, ry: -.35, r: .01 });
    k.ball(.045, BOSS.tie, 0, .87, .18, { a: 8, b: 6 }); k.box(.1, .32, .028, BOSS.tie, 0, .7, .25, { rx: -.2, r: .012 });
    k.cyl(.1, .11, .1, BOSS.skin, 0, .94, 0);
    const body = k.mesh(); g.add(body);
    k = new Kit();
    k.ball(.365, BOSS.skin, 0, .34, 0, { s: [1, .95, .96], a: 24, b: 18 });
    for (const s of [-1, 1]) { k.ball(.075, BOSS.skin, s * .36, .31, 0, { s: [.6, 1, .9], a: 8, b: 6 }); k.cap(.035, .1, BOSS.hair, s * .34, .31, .09, { a: 8 }); k.cap(.018, .08, BOSS.hair, s * .13, .475, .325, { rz: Math.PI / 2 + s * .25, a: 6 }); }
    k.add(new T.SphereGeometry(.385, 20, 10, 0, 6.29, 0, 1.5), BOSS.hair, 0, .36, -.02, { rx: -.38 });
    if (suit) { k.add(new T.SphereGeometry(.43, 20, 14, Math.PI * .5 + .82, Math.PI * 2 - 1.64), '#f4f8fb', 0, .32, -.01); k.add(new T.SphereGeometry(.425, 20, 8, 0, 6.29, 0, .95), '#f4f8fb', 0, .32, 0); k.ball(.2, '#e4eef6', 0, .2, .21, { s: [1.05, .62, .85] }); } else tuft(k, .67, .06, 1);
    shades(k, .345, suit ? .385 : .345);
    k.cap(.013, .05, BOSS.gold, 0, .36, .39, { rz: Math.PI / 2, a: 6 }); k.ball(.04, '#dd9f73', 0, .262, .37, { a: 10, b: 8 });
    k.ball(.035, '#8c2f38', .03, .175, .335, { s: [1.5, .7, .4], a: 10, b: 6 });
    const head = k.mesh(); head.position.y = .95; g.add(head);
    const arm = s => { const a = new Kit(); a.cap(.08, .12, B.shirt, 0, -.08, 0); a.cap(suit ? .078 : .062, .16, suit ? B.shirt : BOSS.skin, 0, -.22, 0); a.ball(.076, BOSS.skin, 0, -.35, 0, { a: 10, b: 8 }); if (s > 0) a.tor(.068, .018, BOSS.gold, 0, -.28, 0, { rx: Math.PI / 2, a: 12 }); const m = a.mesh(); m.position.set(s * .27, .83, 0); m.rotation.z = s * .25; g.add(m); return m; };
    const armL = arm(-1), armR = arm(1);
    g.userData = { body, head, armL, armR, rx: 0, lx: 0 };
    return g;
  }

  /* 偽裝 */
  function newspaper(holes = true) {
    const k = new Kit();
    for (const s of [-1, 1]) {
      k.box(.42, .56, .02, '#f4efe2', s * .2, 0, 0, { ry: s * -.22, r: .008 });
      k.box(.3, .05, .01, '#4b4654', s * .2, .2, .018, { ry: s * -.22, r: .004 });
      for (let i = 0; i < 4; i++) k.box(.3, .018, .008, '#b9b2a6', s * .2, -.04 - i * .055, .018, { ry: s * -.22, r: .003 });
      if (holes) k.cyl(.05, .05, .02, '#3b1f4d', s * .13, .09, .022, { rx: Math.PI / 2 }); else k.box(.2, .13, .01, ['#8fd3ea', '#f2b39a'][s > 0 ? 1 : 0], s * .2, .07, .02, { ry: s * -.22, r: .004 });
    }
    return k.mesh();
  }
  function carton(eyes) {
    const k = new Kit(), c = '#d6a266', d = '#b98245';
    k.box(.86, .74, .8, c, 0, .37, 0, { r: .03, ao: .28, aoh: .5 });
    k.box(.15, .745, .81, '#efcf9b', 0, .37, 0, { r: .01 });
    for (const s of [-1, 1]) k.box(.3, .03, .78, d, s * .52, .8, 0, { rz: s * -.55, r: .01 });
    k.box(.2, .14, .012, '#c0483c', .27, .22, .402, { r: .01 });
    if (eyes) { k.box(.5, .15, .02, '#33212c', 0, .5, .4, { r: .05 }); }
    return k.mesh();
  }
  function plant(kind = 0) {
    const k = new Kit(), pot = ['#e57f54', '#f2efe6', '#5fa8b8'][kind % 3];
    k.lathe([[0, 0], [.24, 0], [.33, .42], [.37, .42], [.37, .5], [.3, .5], [0, .46]], pot, 0, 0, 0, { ao: .25, aoh: .3 });
    k.cyl(.3, .3, .03, '#5c3b2a', 0, .47, 0);
    const gs = ['#4fa564', '#62b86f', '#3e9058'];
    for (let i = 0; i < 15; i++) { const a = i * 2.4, h = i / 15; k.ball(.2, gs[i % 3], Math.cos(a) * .27 * (1 - h * .55), .68 + h * .62, Math.sin(a) * .27 * (1 - h * .55), { a: 9, b: 7, s: [1, .9, 1] }); }
    return k.mesh();
  }
  function bear(fake) {
    const g = new T.Group(), c = '#f0b36a', l = '#ffe6c2'; let k = new Kit();
    for (const s of [-1, 1]) { k.cap(.15, .12, c, s * .17, .24, 0, { ao: .3, aoh: .3 }); if (!fake) k.ball(.17, l, s * .17, .1, .06, { s: [1, .6, 1.25] }); }
    if (fake) bossShoes(k, .17);
    k.ball(.39, c, 0, .66, 0, { s: [1, 1, .88], ao: .15, ao0: .3, aoh: .3 }); k.ball(.27, l, 0, .62, .16, { s: [1, 1.05, .75] });
    k.tor(.24, .05, '#57b6c9', 0, .98, 0, { rx: Math.PI / 2 }); k.box(.12, .24, .05, '#57b6c9', .13, .86, .3, { rz: .25, r: .02 });
    const body = k.mesh(); g.add(body); k = new Kit();
    k.ball(.47, c, 0, .36, 0, { s: [1.06, .92, .95], a: 22, b: 16 });
    for (const s of [-1, 1]) { k.ball(.15, c, s * .35, .74, 0); k.ball(.09, l, s * .35, .74, .09); k.ball(.05, DARK, s * .17, .41, .42, { s: [1, 1.2, .5] }); k.ball(.06, '#f08a7a', s * .29, .29, .37, { s: [1, .7, .4], ry: s * .6 }); }
    k.ball(.17, l, 0, .27, .39, { s: [1.15, .8, .7] }); k.ball(.055, DARK, 0, .33, .5, { s: [1.2, .8, .7] });
    if (fake) tuft(k, .8, .1, .6);
    const head = k.mesh(); head.position.y = .98; g.add(head);
    const arm = s => { const a = new Kit(); a.cap(.12, .2, c, 0, -.15, 0); a.ball(.1, l, 0, -.32, .03); const m = a.mesh(); m.position.set(s * .34, .88, 0); m.rotation.z = s * .5; g.add(m); return m; };
    const armL = arm(-1), armR = arm(1);
    g.userData = { body, head, armL, armR, rx: 0, lx: 0 }; return g;
  }
  function cat() {
    const k = new Kit(), c = '#ff9f45';
    k.ball(.17, c, 0, .16, 0, { s: [.9, .9, 1.3] }); k.ball(.15, c, 0, .32, .16); for (const s of [-1, 1]) { k.add(new T.ConeGeometry(.06, .11, 4), c, s * .08, .46, .15); k.ball(.02, DARK, s * .055, .34, .3, { a: 6, b: 5 }); k.ball(.05, '#fff1dd', s * .08, .04, .15, { a: 8, b: 6 }); }
    k.ball(.016, '#ff6b81', 0, .305, .312, { a: 6, b: 5 }); k.cap(.032, .26, c, 0, .32, -.24, { rx: -.35, a: 7 }); return k.mesh();
  }

  /* 結局與活動道具 */
  function balloon() {
    const k = new Kit(), C = ['#ff6f59', '#ffc93c', '#fff4e0', '#57b6c9'];
    for (let i = 0; i < 12; i++) k.add(new T.SphereGeometry(1.7, 4, 16, i * Math.PI / 6, Math.PI / 6), C[i % 4], 0, 4.6, 0, { s: [1, 1.12, 1] });
    k.cyl(.5, .42, .3, '#d8574a', 0, 2.75, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) k.cyl(.02, .02, 1.75, '#7a4e35', x * .42, 1.85, z * .42, { a: 5 });
    k.lathe([[0, 0], [.5, 0], [.62, .75], [.68, .8], [.6, .84], [.55, .78]], '#c98d5f', 0, .1, 0); for (let i = 0; i < 3; i++) k.tor(.55 + i * .035, .035, '#a9704a', 0, .3 + i * .22, 0, { rx: Math.PI / 2 }); return k.mesh();
  }
  function pile() { const k = new Kit(); for (let i = 0; i < 90; i++) { const h = i / 90, a = i * 2.4, r = 1.25 * Math.sqrt(1 - h) + .1; k.cube(.52, .025, .38, ['#ffffff', '#fff4e0', '#eef6fb', '#ffe3ea'][i % 4], Math.cos(a) * r * (.5 + (i % 5) * .12), .05 + h * 1.02, Math.sin(a) * r * (.5 + (i % 5) * .12), { ry: a * 1.7, rz: Math.sin(i * 3) * .35, rx: Math.cos(i * 5) * .3 }); } return k.mesh(); }
  function podium() { const k = new Kit(); k.box(1, .92, .5, '#a9704a', 0, .46, 0, { r: .06, ao: .25, aoh: .5 }); k.box(1.16, .1, .64, '#ffc93c', 0, .95, 0, { r: .04 }); k.box(.6, .4, .03, '#fff4e0', 0, .52, .26, { r: .02 }); for (let i = 0; i < 3; i++) k.box(.42, .035, .01, '#4b4654', 0, .62 - i * .1, .28, { r: .004 }); k.cyl(.018, .018, .32, '#3b3345', .22, 1.12, .1, { rx: -.35, a: 6 }); k.ball(.065, '#3b3345', .22, 1.28, .04); return k.mesh(); }
  function umbrellaGeo() { const k = new Kit(); for (let i = 0; i < 8; i++) k.add(new T.ConeGeometry(.66, .32, 2, 1, true, i * Math.PI / 4, Math.PI / 4), i % 2 ? '#ffffff' : '#e4e4e4', 0, .5, 0); k.cyl(.02, .02, .7, '#5a3522', 0, .2, 0, { a: 5 }); return k.geo(); }
  function talkMark() { const k = new Kit(); k.box(.46, .28, .12, '#ffc93c', 0, 0, 0, { r: .055, seg: 3 }); k.add(new T.ConeGeometry(.07, .14, 4), '#ffc93c', 0, -.18, 0, { rx: Math.PI }); for (const x of [-1, 0, 1]) k.ball(.035, '#3b2a3a', x * .12, 0, .06, { a: 7, b: 5 }); return k.mesh(null, false); }

  window.Models = { balloon, pile, podium, umbrellaGeo, talkMark, Kit, MAT, GLOSS, clay, person, boss, bossShoes, plainShoes, tuft, shades, newspaper, carton, plant, bear, cat, SKIN, BOSS };
})();
