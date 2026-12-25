/* 微光成炬：Blender 製作的 Q 版角色與餐廳。
   原本的程式人物留著當「隱形骨架」，走路、坐下、說話的動作照舊由 game.js 控制，
   這裡每一格把動作抄到新模型上，所以任務、走位、對話都不用改。 */
(function () {
  "use strict";
  const DIR = "assets/models/";
  // 遊戲角色 -> 模型。還沒重做的角色先不換
  const CAST = { hero: "hero", an: "an", hao: "hao", mei: "mei", zhou: "zhou", lin: "lin", wu: "wu", zhe: "zhe", yun: "yun", chair: "chair", tychair: "tychair", cf: "cf", cm: "cm", clerk: "clerk", auntie: "auntie", reporter: "reporter", cameraman: "cm", crossing: "cf", walker1: "cf", walker2: "cm", walker3: "an" };
  let T, G, env;
  const glb = {}, toys = new Map();
  // 微光：uR 半徑內是暖色，半徑外是冷色；波前有一圈金光
  const U = { uC: { value: null }, uR: { value: 999 }, uCool: { value: 0 }, uGlow: { value: 0 }, uNight: { value: 0 }, uN: { value: 0 }, uL: { value: [] }, uLr: { value: 3.6 }, uRing: { value: 0 }, uP: { value: null }, uCut: { value: 0 }, uIn: { value: 0 }, uWorld: { value: 0 }, uT: { value: null }, uSn: { value: 0 }, uS: { value: [] } };   // uT 天色、uS 路燈與室內燈（晚上才亮）   // uL：最多 12 盞手機燈（xyz＋亮度）

  // cut：會擋鏡頭的場景要能挖洞；full：這一區的燈全亮時整區恢復色彩
  function spark(mat, cut) {
    mat.userData.full = { value: 0 };
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U, { uFull: mat.userData.full });
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWG;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvec4 wgP = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nwgP = instanceMatrix * wgP;\n#endif\nvWG = (modelMatrix * wgP).xyz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWG; uniform vec3 uC; uniform float uR, uCool, uGlow, uNight; uniform int uN; uniform vec4 uL[12]; uniform float uLr, uRing, uFull, uCut, uIn, uWorld; uniform vec3 uP, uT; uniform int uSn; uniform vec4 uS[10];")
        .replace("#include <opaque_fragment>", `#include <opaque_fragment>
          { float d = distance(vWG.xz, uC.xz), w = smoothstep(uR, uR - 1.4, d), q = 0.;
            for (int i = 0; i < 12; i++) { if (i >= uN) break; float a = clamp(1. - distance(vWG, uL[i].xyz) / uLr, 0., 1.); q += uL[i].w * (uWorld > .5 ? smoothstep(0., .5, a) : pow(a, 1.5)); }
            w = max(max(w, uFull), min(1., q * (uWorld > .5 ? 1. : .95)));
            vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.3, .59, .11));
            vec3 cool = mix(vec3(l), c, .42) * mix(vec3(.50, .60, .86), vec3(.016, .034, .15), uNight);
            c = mix(mix(c, cool, uCool${mat.userData.rim !== undefined ? " * (1. - uWorld)" : ""}), c, w);
            c += vec3(1., .68, .26) * exp(-pow((d - (uWorld > .5 ? uRing : uR)) * 1.9, 2.)) * uGlow;
            if (uWorld > .5 && uT.x < .97) { float s = 0.; for (int i = 0; i < 10; i++) { if (i >= uSn) break; s = max(s, smoothstep(uS[i].w, uS[i].w * .15, distance(vWG, uS[i].xyz))); }
              for (int i = 0; i < 12; i++) { if (i >= uN) break; s = max(s, uL[i].w * smoothstep(4.5, .4, distance(vWG, uL[i].xyz))); }
              c *= mix(uT, vec3(1.02, .90, .70), s * (1. - uT.x) * 1.45); }
            gl_FragColor.rgb = c; }`);
      if (cut) s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
          if (uCut > .5 && vWG.y > .32) {
            if (uIn > .5 && vWG.z > 7.45 && vWG.z < 9.3 && vWG.y > .7) discard;
            vec3 e = uP - cameraPosition; float len = length(e); e /= len; vec3 g = vWG - cameraPosition; float a = dot(g, e); if (length(g) < (vWG.y > 1.6 ? 3.3 : 2.1)) discard;
            if (a > 0. && a < len - .75) { float r = length(g - e * a), n = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00583)))); if (r < mix(.9, 1.35, a / len) * (.72 + .28 * n)) discard; } }`);
      // 樹叢內部沒有光，烤出來是全黑；從洞裡看到時不要畫
      if (cut) s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n if (uCut > .5 && vWG.y > .6 && dot(diffuseColor.rgb, vec3(1.)) < .016 && distance(cameraPosition, vWG) < 9.) discard;");
      if (mat.userData.rim) s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .86, .7) * rim * .5;`);
    };
    mat.customProgramCacheKey = () => "wg" + (mat.userData.rim === undefined ? 2 : mat.userData.rim ? 1 : 0) + (cut ? "c" : "");
    return mat;
  }

  const loads = {};
  function load(name) {
    return loads[name] || (loads[name] = new T.GLTFLoader().loadAsync(DIR + name + ".glb").then((g) => { window.__loadTick && window.__loadTick(); return (glb[name] = g.scene); }));
  }
  const MATS = {};
  function toyMat(kind) {
    if (MATS[kind]) return MATS[kind];
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: kind === "gloss" ? .2 : .58, envMap: env, envMapIntensity: .38, color: 0xe9e4de, toneMapped: false });
    m.userData.rim = kind !== "gloss";
    return (MATS[kind] = spark(m));
  }

  const FACES = {
    normal: ["eye", "mouthSmile"], worry: ["eye", "mouthWorry"], flat: ["eye", "mouthFlat"], talk: ["eye", "mouthO"],
    happy: ["eyeHappy", "mouthBig"], glad: ["eyeHappy", "mouthSmile"], shut: ["eyeShut", "mouthFlat"], shock: ["eye", "mouthO"], sleepy: ["eyeShut", "mouthO"]
  };
  /* 一隻公仔：root 是要放進場景的群組 */
  function make(name) {
    const model = T.SkeletonUtils ? T.SkeletonUtils.clone(glb[name]) : glb[name].clone(true);
    const root = new T.Group(), b = {}, f = {};
    root.add(model);
    model.traverse((o) => {
      if (o.isBone) b[o.name] = o;
      else if (/^(eye|mouth|brow|blush|glasses|stache)/.test(o.name)) f[o.name] = o;
      if (o.isMesh || o.isSkinnedMesh) {
        o.material = toyMat(o.material.name === "gloss" ? "gloss" : "toy");
        o.castShadow = !!o.isSkinnedMesh; o.receiveShadow = false; o.frustumCulled = !o.isSkinnedMesh;
      }
    });
    const by = { L: f.browL.position.y, R: f.browR.position.y }, bz = { L: f.browL.rotation.z, R: f.browR.rotation.z };
    const toy = { root, model, b, f, face: "", blinkT: 2 + Math.random() * 3 };
    toy.setFace = (k) => {
      if (toy.face === k) return; toy.face = k;
      const on = FACES[k] || FACES.normal;
      for (const n in f) {
        if (/^eye/.test(n)) f[n].visible = n.slice(0, -1) === on[0];
        else if (/^mouth/.test(n)) f[n].visible = n === on[1];
      }
      const up = { worry: .03, shock: .055, happy: .03, talk: .015 }[k] || 0, tilt = { worry: .34, flat: .1, sleepy: .2 }[k] || 0;
      for (const s of "LR") { f["brow" + s].position.y = by[s] + up; f["brow" + s].rotation.z = bz[s] + (s === "L" ? 1 : -1) * tilt; }
    };
    toy.blink = (dt) => {
      toy.blinkT -= dt; if (toy.blinkT < -.12) toy.blinkT = 2 + Math.random() * 3.5;
      const k = toy.blinkT < 0 ? .12 : 1; f.eyeL.scale.y = f.eyeR.scale.y = k;
    };
    toy.setFace("normal");
    return toy;
  }

  /* 把公仔套到遊戲角色上 */
  function dress(id) {
    const fig = G.figures.get(id), name = CAST[id];
    if (!fig || !glb[name] || toys.has(id)) return;
    const toy = make(name);
    for (const c of fig.group.children) if (c.isGroup) c.visible = false;     // 舊模型隱形，動作照跑
    fig.group.add(toy.root);
    toy.fig = fig; toys.set(id, toy); fig.toy = toy;
  }
  function sync(toy, dt) {
    const f = toy.fig, b = toy.b, g = f.group;
    if (toy.manual) return;                                                    // play.js 正在演出，別搶
    for (const s of "LR") {
      const arm = f["arm" + s], q = s === "L" ? -1 : 1;
      b["arm" + s].rotation.set(arm.rotation.x, arm.rotation.y, arm.rotation.z - q * .13);
      b["fore" + s].rotation.x = Math.min(0, arm.rotation.x) * .42;
      b["leg" + s].rotation.x = f["leg" + s].rotation.x; b["knee" + s].rotation.x = f["knee" + s].rotation.x;
    }
    b.head.rotation.set(f.head.rotation.x * .8, f.head.rotation.y, f.head.rotation.z);
    b.torso.rotation.set(f.torso.rotation.x, 0, f.torso.rotation.z); b.torso.scale.y = f.torso.scale.y;
    toy.model.position.y = g.position.y < 0 ? -g.position.y * 1.17 : 0;       // 短腿坐到同一張椅面
    toy.blink(dt);
    const speak = G.speaking(f.id);
    toy.setFace(speak ? (f.mouth.scale.y > .85 ? "talk" : "normal") : "normal");
  }

  /* ---------- 餐廳 ---------- */
  const room = { awning: [], root: null, out: null, lamps: null, mats: [] };
  const inRoom = () => Math.abs(G.camera.position.x) < 9 && G.player.pos.z < 8.4 && Math.abs(G.player.pos.x) < 7.9;
  async function cafeteria() {
    const tex = (n) => new T.TextureLoader().loadAsync(DIR + "caf_" + n + ".webp").then((t) => { t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; });
    const [g, o, s, p] = await Promise.all([load("cafeteria"), tex("out"), tex("shell"), tex("props")]);
    const map = { out: o, shell: s };                                          // 其餘都用 props 那張
    const old = [];
    // 舊餐廳整組藏起來：只動完全落在餐廳範圍內的東西
    const keep = new Set([...G.keep, ...G.spotRings]), box = new T.Box3();
    G.figures.forEach((f) => keep.add(f.group));
    for (const c of G.scene.children) {
      if (c.isLight || keep.has(c) || (c.isPoints)) continue;
      box.setFromObject(c); if (box.isEmpty()) continue;
      if (box.min.x > -3.5 && box.max.x < 3.5 && box.min.y > 2.8 && box.min.z > 7.8 && box.max.z < 9.9) { room.awning.push(c); continue; }   // 門口雨遮：人在室內時會擋鏡頭
      if (box.min.x > -8.4 && box.max.x < 8.4 && box.min.z > -8.8 && box.max.z < 8.5) old.push(c);
    }
    old.forEach((c) => { c.visible = false; });
    g.traverse((m) => {
      if (!m.isMesh) return;
      m.material = spark(new T.MeshBasicMaterial({ map: map[m.name] || p, toneMapped: false }), true);
      if (/^wall/.test(m.name)) { m.material.transparent = true; G.cutawayWalls.push({ mesh: m, cx: 0, side: { L: "left", R: "right", F: "front" }[m.name.slice(-1)] }); }
      if (m.name === "out") room.out = m;
      if (m.name === "lamps") room.lamps = m;
      room.mats.push(m.material);
    });
    room.root = g; G.scene.add(g);
    // 家具碰撞（椅子、角落擺設），小安和志豪自己的椅子不擋自己
    const C = [[-7.05, -4.3, .7, .7], [7.05, -4.3, .7, .7], [-7, 6.9, .7, .7], [7, 6.9, .7, .7], [6.9, 3.4, 1, 1.05], [-6.95, 5, 1, 1.6]];
    [[-4.4, -1.5], [0, -1.5], [4.4, -1.5], [-2.2, 3.4], [2.2, 3.4]].forEach(([x, z], i) => {
      for (const [a, b] of [[0, -1.62], [0, 1.62], [-1.62, 0], [1.62, 0]]) {
        if (i < 3 && b > 0 && i !== 1) continue;
        C.push([x + a, z + b, .5, .5, i > 2 && b < 0 ? (i === 3 ? "an" : "hao") : null]);
      }
    });
    C.forEach((c) => { const q = G.addCollider(...c); if (q) q.toy = 1; });
  }

  /* 說服玩法用的小場景：平常收起來，不佔效能 */
  async function loadSet(k) {
    const tex = (n) => new T.TextureLoader().loadAsync(`${DIR}set_${k}_${n}.webp`).then((t) => { t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; });
    const [g, far, near] = await Promise.all([load("set_" + k), tex("far"), tex("near")]);
    g.traverse((m) => { if (m.isMesh) m.material = spark(new T.MeshBasicMaterial({ map: m.name === "far" ? far : near, toneMapped: false, fog: false })); });
    g.visible = false; G.scene.add(g); Toy.sets[k] = g;
  }
  const Toy = {
    sets: {}, setsReady: null, tint: (c) => { for (const k in MATS) MATS[k].color.set(c || 0xe9e4de); },
    U, toys, room, make, spark, toyMat, load: (n) => load(n), ready: null, glb,
    init(g) {
      G = g; T = g.three; U.uC.value = new T.Vector3(); U.uP.value = new T.Vector3(); U.uT.value = new T.Vector3(1, 1, 1); for (let i = 0; i < 10; i++) U.uS.value.push(new T.Vector4()); for (let i = 0; i < 12; i++) U.uL.value.push(new T.Vector4());
      const pm = new T.PMREMGenerator(G.renderer); env = pm.fromScene(new T.RoomEnvironment(), .04).texture;
      const names = [...new Set(Object.values(CAST))];
      Toy.ready = Promise.all(names.map(load)).then(() => { Object.keys(CAST).forEach(dress); });
      // 餐廳要等舊場景蓋完再換，才知道要藏哪些東西
      Toy.roomReady = new Promise((ok) => { const t = setInterval(() => { G.ensureEnhanced(); clearInterval(t); cafeteria().then(ok, (e) => { console.warn("餐廳模型載入失敗，沿用舊場景", e); ok(); }); }, 950); });
      Toy.setsReady = Toy.roomReady.then(() => Promise.all(["office", "studio", "plaza"].map((k) => loadSet(k).catch((e) => console.warn("場景載入失敗", k, e)))));
      Toy.ready.catch((e) => console.warn("人物模型載入失敗，沿用舊人物", e));
    },
    update(dt, t, dayF) {
      toys.forEach((toy) => { const g = toy.fig.group; if (!g.visible) return; const near = Math.abs(g.position.x - G.camera.position.x) < 17; toy.root.visible = near; if (near) sync(toy, dt); });
      if (room.root) {
        const near = Math.hypot(G.player.pos.x, G.player.pos.z) < 30;
        room.root.visible = near;
        const inside = !G.playing || inRoom();
        if (room.out) room.out.visible = inside;
        if (!window.WGPlay?.active) for (const c of room.awning) c.visible = !inside;
        const k = U.uWorld.value ? 1 : .55 + .45 * Math.min(1, dayF * 1.6);
        for (const m of room.mats) m.color.setRGB(k, k * .98 + .02, k * .9 + .1);
      }
    }
  };
  window.WGToy = Toy;
})();
