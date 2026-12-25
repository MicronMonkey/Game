/* 微光成炬：說服玩法（聽出真心話 → 挑回應 → 專屬最後一關）、隊友能力、道具、音樂、精簡介面。
   改文字和難度：改最上面的 TUNE、ABILITY、ITEMS、LEVELS。 */
(function () {
  "use strict";
  const TUNE = { hold: .55, need: 3, spawn: .95, life: 5.2, max: 5, badTap: 3, missTruth: 2, wrongAnswer: 6, caught: 4, smudge: 4, truthBonus: 3, whisper: 6.2 };
  const ABILITY = {
    an: { n: "看穿真心話", d: "真心話的泡泡會發出金光" },
    hao: { n: "擋掉失誤", d: "每次說服，第一次失誤不算" },
    mei: { n: "時間加長", d: "每次說服多 10 秒" },
    wu: { n: "氣氛變慢", d: "泡泡停留得比較久" },
    zhe: { n: "刪掉錯的", d: "挑回應時先刪掉一個錯的" },
    lin: { n: "多聽一句", d: "真心話更常出現" }
  };
  const ITEMS = {
    coffee: { e: "☕", n: "咖啡", d: "時間 +8 秒" }, onigiri: { e: "🍙", n: "御飯糰", d: "一次撥開所有場面話" },
    egg: { e: "🥚", n: "茶葉蛋", d: "泡泡放慢 6 秒" }, tea: { e: "🧋", n: "珍奶", d: "下一次說錯話不扣時間" }
  };
  const ORDER = ["an", "hao", "lin", "mei", "zhe", "wu"];
  // seat：同事的位置；me：主角的位置；set：場景；last：專屬最後一關；mod：泡泡的節奏（life 停留、spawn 間隔、cover 口是心非的比例）
  const LEVELS = {
    lin: {
      name: "小林", model: "lin", set: "office", seat: [-1.2, 1.2], me: [-1.2, 4.5], time: 48, last: "sort", pitch: 330,
      open: "學長姊，你有空嗎？我有件事想問……又怕問了很笨。", why: "剛進公司，很多事不敢問出口。", they: "他", mod: { cover: .75 },
      small: ["我還在學啦", "應該是我想太多", "學長姊決定就好", "我菜鳥而已", "這個影印機好難用", "我先去倒水", "主管說很快就好", "我午餐還沒買", "沒關係沒關係"],
      cover: ["我沒有問題！", "我都懂，真的", "你們去就好啦"],
      truth: [{ t: "申請填了，錢也繳了欸。", v: "inner-lin-1.mp3" }, { t: "證書還沒下來，這樣我算會員嗎？", v: "inner-lin-2.mp3" }, { t: "家裡叫我別管，可是我想去。", v: "new-lin-t3.mp3" }],
      sum: "他不確定的是：<b>自己到底算不算會員</b>", ask: "翻資料夾，把證明留下來",
      sort: [["加入申請書", 1], ["繳費收據", 1], ["會員名冊", 1], ["便當訂購單", 0], ["停車證", 0], ["尾牙抽獎券", 0], ["咖啡集點卡", 0], ["印壞的報表", 0], ["健檢通知", 0]],
      win: "原來卡關的是證書，不是我。那天我去，坐你旁邊。", winV: "new-lin-win.mp3"
    },
    mei: {
      name: "阿美姊", model: "mei", set: "cafe", seat: [1.0, -8.3], dy: .25, me: [.75, -5.0], time: 46, last: "serve", clock: "午餐尖峰", dz: .7, pitch: 460, stand: 1, allyAt: [.95, -.05],
      open: "來來來，要吃什麼？後面還有人在排喔！", why: "中午最忙的人。她想講話，但手停不下來。", they: "她", mod: { life: .8, spawn: .8 },
      small: ["湯要不要加？", "滷蛋今天很入味", "後面的往前！", "小心燙喔", "飯自己盛", "筷子在旁邊", "今天雞腿賣完了", "多吃一點啦", "找你十五塊"],
      cover: ["我很好，忙習慣了", "我只是煮飯的啦"],
      truth: [{ t: "大家最近都吃得好快。", v: "inner-mei-0.mp3" }, { t: "我一走開，餐就出不來。", v: "new-mei-t2.mp3" }, { t: "家裡也怕我惹事……", v: "new-mei-t3.mp3" }],
      sum: "她卡在：<b>走不開，家裡也擔心</b>", ask: "照單子的順序幫她出餐，讓她空出手簽名",
      serve: [2, 3, 3, 4], win: "好啦，我簽。湯多給你一碗，帶去給大家。", winV: "new-mei-win.mp3"
    },
    zhe: {
      name: "阿哲", model: "zhe", set: "studio", seat: [-1.2, 1.2], me: [-1.2, 4.5], time: 48, last: "quiet", clock: "今晚", pitch: 270, sky: "#24366b", tint: 0xd8c4cc,
      open: "喔……你來了。等我一下，這份快弄好了。", why: "連續熬夜整理文件，咖啡已經第四杯。", they: "他", mod: { cover: .7, spawn: .9 },
      small: ["再五分鐘就好", "我先存個檔", "咖啡還有嗎？", "這個字好像打錯", "群組又跳訊息了", "資料夾放哪去了", "你先坐", "螢幕好亮", "檔名叫最終版五"],
      cover: ["我不累啊", "我可以的，沒問題"],
      truth: [{ t: "好累……但還不能放著不管。", v: "inner-zhe-1.mp3" }, { t: "來源有標好，我才敢放上去。", v: "inner-zhe-0.mp3" }, { t: "整理錯一份，大家就不信了。", v: "new-zhe-t3.mp3" }],
      sum: "他放不下的是：<b>怕自己一休息就出錯</b>", ask: "幫他擋住跳出來的通知，讓他睡著",
      ping: ["新訊息", "檔案更新", "有人標記你", "留言 +12", "來電", "信件"], win: "今晚換我先睡一下。", winV: "inner-zhe-2.mp3"
    },
    wu: {
      name: "老吳", model: "wu", set: "plaza", seat: [-1.2, -3.2], me: [-.2, .2], time: 54, last: "walk", clock: "下班路上", pitch: 200, stand: 1, allyAt: [-1.05, -.7], sky: "#ffcf9a", tint: 0xf4e2d2,
      open: "少年仔，下班啦？陪我巡一圈。", why: "看過太多風波。要他開口，得先慢下來。", they: "他", mod: { cover: .8, life: 1.15, spawn: 1.1 },
      small: ["今天風有點大", "那棵樹開花了", "你吃飽沒？", "年輕人走路都好快", "這盞燈修好了", "晚上要記得關門", "以前這裡是田", "我膝蓋還可以啦", "貓又跑進來了"],
      cover: ["我老了，不懂啦", "你們年輕人去就好"],
      truth: [{ t: "看過太多風波，會怕。", v: "new-wu-t1.mp3" }, { t: "我只想平安退休。", v: "new-wu-t2.mp3" }, { t: "慢慢走，安全第一。", v: "inner-wu-1.mp3" }],
      sum: "他在意的是：<b>不想被推到最前面</b>", ask: "圈圈合起來時踩下去，跟上他的步調",
      win: "一張紙，應該的。天氣變了，記得加外套。", winV: "new-wu-win.mp3"
    },
    an: {
      name: "林小安", model: "an", set: "cafe", they: "她", seat: [-2.2, 1.78], me: [-2.2, 5.02], sit: 1, time: 48, last: "whisper", pitch: 520,
      open: "你也坐這桌喔？湯很好喝欸。", why: "她有話想說，但是一直用場面話帶過。",
      small: ["湯很好喝欸", "我沒差啦", "大家決定就好", "最近比較忙", "再看看吧", "你先吃嘛", "今天好冷喔", "應該沒事吧", "我不太懂啦", "下次再說好了"],
      cover: ["我沒事啦，真的", "我都可以呀"],
      truth: [{ t: "那篇留言，我不敢按讚。", v: "inner-an-1.mp3" }, { t: "被自己人先簽掉，真的很難吞。", v: "inner-an-3.mp3" }, { t: "我怕被知道、被貼標籤……", v: "new-an-t3.mp3" }],
      sum: "她怕的是：<b>表態會被認出來</b>", ask: "趁沒人看的時候，小聲告訴她",
      whisper: "投票是無記名的，票不會連回是誰投的。", win: "無記名……好，那天我自己去。親眼看。", winV: "new-an-win.mp3"
    },
    hao: {
      name: "陳志豪", model: "hao", set: "cafe", they: "他", seat: [2.2, 1.78], me: [2.2, 5.02], sit: 1, time: 46, last: "form", pitch: 250, ally: "an",
      open: "（打哈欠）夜班剛下班……你要聊什麼？", why: "他很想幫忙，可是有件事卡住了。",
      small: ["我先補眠啦", "都行都行", "你們年輕人去就好", "我只是路過吃飯", "聽說而已啦", "哈……好睏", "改天再聊", "公司會處理吧", "我投了也一樣"],
      cover: ["沒差，我習慣了", "我很好，沒事"],
      truth: [{ t: "夜班下班還要回群組。", v: "inner-hao-1.mp3" }, { t: "委託書要找誰簽比較安心……", v: "inner-hao-0.mp3" }, { t: "我那天夜班，去了也來不及。", v: "new-hao-t3.mp3" }],
      sum: "他卡在：<b>人到不了，又怕委託書填錯</b>", ask: "他快睡著了，陪他把委託書填完",
      form: [["委託人", "陳志豪"], ["受託人", "林小安"], ["日期", "1／10"], ["簽名", "志豪"]], win: "交給小安。夜班下班，我睡醒等結果。", winV: "new-hao-win.mp3"
    }
  };

  let G, T, S = null, root, played = {};
  const $ = (q) => root.querySelector(q), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.random() * a.length | 0];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  /* ================= 聲音：分層音樂＋音效 ================= */
  const Snd = {
    ctx: null, step: 0, next: 0, lv: 0, hush: 0, on: false,
    start() {
      if (!G.settings.sound) return;
      if (!this.ctx) {
        const C = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.out = C.createGain(); const lim = C.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; this.out.connect(lim).connect(C.destination);
        this.mus = C.createGain(); this.lp = C.createBiquadFilter(); this.lp.type = "lowpass"; this.lp.frequency.value = 7000; this.mus.connect(this.lp).connect(this.out);
        this.fx = C.createGain(); this.fx.connect(this.out);
        this.L = [0, 1, 2, 3].map(() => { const g = C.createGain(); g.gain.value = 0; g.connect(this.mus); return g; });
        const b = this.noise = C.createBuffer(1, C.sampleRate, C.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      this.ctx.resume && this.ctx.resume(); try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}      // iPhone 靜音鍵不擋音樂
      const v = (k, q) => clamp(G.settings[k] == null ? q : G.settings[k], 0, 1);
      this.out.gain.value = v("volume", .9); this.mus.gain.value = v("musicVolume", .75) * .55; this.fx.gain.value = v("sfxVolume", .8) * .75;
      this.on = true; this.step = 0; this.next = this.ctx.currentTime + .08; this.level(0);
    },
    stop() { this.on = false; if (this.ctx) this.L.forEach((g) => g.gain.setTargetAtTime(0, this.ctx.currentTime, .3)); },
    level(n) { this.lv = n; if (this.ctx) this.L.forEach((g, i) => g.gain.setTargetAtTime(i <= n ? 1 : 0, this.ctx.currentTime, .4)); },
    dim(k) { if (this.ctx) this.lp.frequency.setTargetAtTime(k ? 620 : 7000, this.ctx.currentTime, .18); },
    note(f, at, len, vol, type, dest, slide) {
      const C = this.ctx, o = C.createOscillator(), g = C.createGain(); o.type = type || "triangle"; o.frequency.setValueAtTime(f, at); if (slide) o.frequency.exponentialRampToValueAtTime(slide, at + len);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .008); g.gain.exponentialRampToValueAtTime(.0008, at + len); o.connect(g).connect(dest || this.fx); o.start(at); o.stop(at + len + .02);
    },
    hiss(at, len, vol, f, q, dest, type) {
      const C = this.ctx, s = C.createBufferSource(), b = C.createBiquadFilter(), g = C.createGain(); s.buffer = this.noise; b.type = type || "bandpass"; b.frequency.value = f; b.Q.value = q || 1;
      g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.0008, at + len); s.connect(b).connect(g).connect(dest || this.fx); s.start(at, Math.random() * .5); s.stop(at + len + .02);
    },
    tick() {
      if (!this.on || !this.ctx) return; const C = this.ctx, B = 60 / 94 / 4; if (this.next < C.currentTime - .3) this.next = C.currentTime + .05;
      const CH = [[174.6, 220, 261.6, 329.6], [196, 246.9, 293.7, 329.6], [164.8, 196, 246.9, 293.7], [220, 261.6, 329.6, 392]];       // F△ G6 Em7 Am7
      const MEL = [[7, 0, 6, 4, 0, 2, 0, 4], [5, 0, 4, 2, 0, 1, 2, 0], [4, 0, 2, 4, 0, 6, 0, 4], [5, 4, 2, 0, 1, 0, 0, 0]], SC = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3];
      while (this.next < C.currentTime + .18) {
        const s = this.step % 64, bar = s >> 4, q = s % 16, c = CH[bar], t = this.next + (q % 2 ? B * .16 : 0), L = this.L;
        if (q === 0) c.forEach((f, i) => this.note(f, t + i * .012, 2.3, .05, "sine", L[0]));
        if (q === 0 || q === 6 || q === 10) this.note(c[0] / 2, t, .42, .2, "triangle", L[0]);
        if ([0, 3, 6, 8, 11, 14].includes(q)) this.note(c[(q * 3 + bar) % 4] * 2, t, .28, .06, "triangle", L[1]);
        if (q % 8 === 0) this.note(120, t, .17, .34, "sine", L[2], 44);
        if (q % 8 === 4) { this.hiss(t, .11, .15, 1900, .8, L[2]); this.note(210, t, .07, .07, "triangle", L[2]); }
        if (q % 2 === 0) this.hiss(t, .035, q % 4 === 2 ? .055 : .028, 8500, 1, L[2], "highpass");
        if (q % 2 === 0) { const m = MEL[bar][q >> 1]; if (m) { this.note(SC[m] * 2, t, .36, .055, "square", L[3]); this.note(SC[m] * 2, t, .5, .05, "sine", L[3]); } }
        this.step++; this.next += B;
      }
    },
    blip(n) { if (!G.settings.sound) return; if (!this.ctx) { this.start(); this.stop(); } const o = this.on; this.on = true; this.play("truth", n % 3); this.on = o; },
    play(k, n) {
      if (!this.on || !this.ctx) return; const t = this.ctx.currentTime, P = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568];
      if (k === "pop") { const f = P[clamp(n | 0, 0, 8)]; this.note(f, t, .13, .24, "triangle", null, f * 1.5); this.hiss(t, .05, .2, 2600, 1); }
      else if (k === "truth") [0, 2, 4, 5].forEach((i, j) => { this.note(P[i + (n | 0)] || 1568, t + j * .07, .7, .15, "sine"); this.note((P[i + (n | 0)] || 1568) * 2, t + j * .07, .4, .05, "sine"); });
      else if (k === "charge") this.note(330 + n * 420, t, .08, .07, "sine");
      else if (k === "bad") { this.note(196, t, .28, .24, "sawtooth", null, 98); this.hiss(t, .12, .16, 500, 1); }
      else if (k === "alert") { this.note(1175, t, .1, .22, "square"); this.note(1568, t + .1, .2, .2, "square"); }
      else if (k === "talk") this.note((n || 400) * rnd(.86, 1.16), t, .055, .07, "triangle");
      else if (k === "ok") { this.note(784, t, .14, .2, "triangle"); this.note(1175, t + .08, .3, .2, "triangle"); }
      else if (k === "tick") this.note(1400, t, .03, .1, "square");
      else if (k === "win") { [523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => { this.note(f, t + i * .085, 1.3 - i * .1, .17, "triangle"); this.note(f / 2, t + i * .085, .9, .1, "sine"); }); this.hiss(t, .9, .14, 5200, .5); this.note(60, t, .5, .5, "sine", null, 34); }
      else if (k === "lose") [392, 349.2, 311.1, 261.6].forEach((f, i) => this.note(f, t + i * .2, .45, .17, "triangle"));
    }
  };

  /* ================= 演出：姿勢用彈簧，像公仔一樣有彈性 ================= */
  const POSE = {
    sit: { aL: [-.72, .02], aR: [-.72, -.02], f: -.75, h: [.04, 0, 0], t: .03 },
    worry: { aL: [-.95, .30], aR: [-.95, -.30], f: -1.15, h: [.17, 0, .05], t: .10 },
    scared: { aL: [-1.55, .28], aR: [-1.55, -.28], f: -1.35, h: [.24, 0, 0], t: -.10 },
    talk: { aL: [-.85, -.1], aR: [-1.15, .18], f: -.95, h: [-.02, 0, .05], t: .02 },
    listen: { aL: [-.8, .1], aR: [-.8, -.1], f: -.9, h: [-.06, 0, -.09], t: .13 },
    cheer: { aL: [-2.9, -.32], aR: [-2.9, .32], f: -.15, h: [-.16, 0, 0], t: -.05 },
    sleepy: { aL: [-.75, .2], aR: [-.75, -.2], f: -1.0, h: [.34, 0, .14], t: .16 },
    write: { aL: [-.85, .1], aR: [-1.05, -.22], f: -.85, h: [.26, 0, .05], t: .15 },
    stand: { aL: [0, 0], aR: [0, 0], f: 0, h: [0, 0, 0], t: 0 },
    behind: { aL: [.35, .15], aR: [.35, -.15], f: -.35, h: [.02, 0, 0], t: 0 },
    peek: { aL: [.45, .15], aR: [.45, -.15], f: -.35, h: [.08, 0, 0], t: .30 },
    asleep: { aL: [-1.25, .42], aR: [-1.25, -.42], f: -1.5, h: [.36, 0, .22], t: .20 },
    serve: { aL: [-1.25, -.05], aR: [-1.25, .05], f: -.55, h: [.05, 0, 0], t: .12 },
    hold: { aL: [-.55, .10], aR: [-1.22, -.22], f: -.95, h: [.12, 0, -.06], t: .05 },
    lamp: { aL: [-.1, .06], aR: [-2.75, .16], f: -.12, h: [-.12, 0, -.04], t: -.03 },
    point: { aL: [-.1, 0], aR: [-1.7, -.3], f: -.1, h: [0, 0, .08], t: .02 }
  };
  class Actor {
    constructor(toy, seated) { this.toy = toy; this.seated = seated; this.p = "sit"; this.v = {}; this.x = {}; this.look = 0; this.bounce = 0; this.bv = 0; this.ph = Math.random() * 6; this.face("normal"); }
    face(f, hold) { this.fc = f; this.toy.setFace(f); this.fHold = hold || 0; this.fNext = hold ? this.base || "normal" : null; }
    pose(p, face) { this.p = p; if (face) { this.base = face; this.face(face); } }
    hop(k) { this.bv = 3.2 * (k || 1); }
    sp(k, to, dt, st) { const s = st || 95, v = this.v[k] || 0, x = this.x[k] == null ? to : this.x[k], nv = (v + (to - x) * s * dt) * Math.exp(-11 * dt); this.v[k] = nv; return (this.x[k] = x + nv * dt); }
    update(dt, t) {
      const P = POSE[this.p], b = this.toy.b, m = this.toy.model, w = Math.sin(t * 1.9 + this.ph);
      let sw = 0; if (this.p === "cheer") sw = Math.sin(t * 13 + this.ph) * .22; if (this.p === "talk") sw = Math.sin(t * 7 + this.ph) * .16;
      for (const s of "LR") {
        const a = P["a" + s]; b["arm" + s].rotation.set(this.sp("a" + s, a[0] + w * .03 + sw * (s === "L" ? 1 : -1), dt), 0, this.sp("z" + s, a[1], dt)); b["fore" + s].rotation.x = this.sp("f" + s, P.f, dt);
        const sit = this.seated ? 1 : 0; b["leg" + s].rotation.x = sit ? -1.5 : this.leg ? this.leg * (s === "L" ? 1 : -1) : 0; b["knee" + s].rotation.x = sit ? 1.32 + Math.sin(t * 2.3 + this.ph + (s === "L" ? 0 : 2)) * .12 : 0;
      }
      b.head.rotation.set(this.sp("hx", P.h[0] + w * .02, dt), this.sp("hy", this.look, dt, 60), this.sp("hz", P.h[2] + Math.sin(t * .8 + this.ph) * .03, dt));
      if (this.run != null) {      // 跑步：手腳大擺動
        const r = this.run, k = Math.sin(r); for (const s of "LR") { const q = s === "L" ? 1 : -1; b["leg" + s].rotation.x = -k * q * 1.05; b["knee" + s].rotation.x = Math.max(0, Math.sin(r + (q > 0 ? 2.2 : 5.3))) * 1.5; b["arm" + s].rotation.x = k * q * 1.0 - .25; b["fore" + s].rotation.x = -1.35; }
        b.head.rotation.set(-.14, 0, (this.lean || 0) * .6);
      }
      b.torso.rotation.x = this.sp("t", this.run != null ? .24 : P.t, dt); b.torso.rotation.z = this.run != null ? -(this.lean || 0) : 0; b.torso.scale.y = 1 + w * .012;
      this.bounce += this.bv * dt; this.bv -= this.bounce * 260 * dt; this.bv *= Math.exp(-7 * dt); const q = clamp(this.bounce, -.12, .2);
      m.scale.set(1 - q * .55, 1 + q, 1 - q * .55); m.position.y = (this.seated ? .07 : 0) + Math.max(0, q) * .5 + (this.p === "cheer" ? Math.abs(Math.sin(t * 6.5 + this.ph)) * .07 : 0);
      if (this.fHold > 0 && (this.fHold -= dt) <= 0) this.toy.setFace(this.fc = this.fNext);
      if (this.talkT > 0) { this.talkT -= dt; this.toy.setFace(Math.sin(t * 19) > 0 ? "talk" : this.fc); if (this.talkT <= 0) this.toy.setFace(this.fc); }
      this.toy.blink(dt);
    }
  }

  /* ---------- 紙花與微光粒子 ---------- */
  const FX = {
    owns(c) { return c === this.m || this.s.some((q) => q.s === c); },
    n: 170, p: [], i: 0,
    init() {
      this.m = new T.InstancedMesh(new T.PlaneGeometry(1, 1.5), new T.MeshBasicMaterial({ side: T.DoubleSide, toneMapped: false }), this.n); this.m.frustumCulled = false; this.m.visible = false; G.scene.add(this.m);
      this.o = new T.Object3D(); this.o.scale.setScalar(0); this.o.updateMatrix(); for (let i = 0; i < this.n; i++) { this.p.push({ l: 0 }); this.m.setMatrixAt(i, this.o.matrix); this.m.setColorAt(i, new T.Color("#fff")); }
      const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,244,205,1)"); r.addColorStop(.25, "rgba(255,206,110,.75)"); r.addColorStop(1, "rgba(255,170,60,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
      const tx = new T.CanvasTexture(c); this.s = [];
      for (let i = 0; i < 26; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: tx, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); s.visible = false; G.scene.add(s); this.s.push({ s, l: 0 }); }
    },
    burst(x, y, z, n, up) {
      this.m.visible = true; const C = ["#ff6f59", "#ffc93c", "#57b6c9", "#ff8fa3", "#83cf7c", "#a98be0", "#ffffff"];
      for (let k = 0; k < n; k++) { const p = this.p[this.i], a = rnd(0, 6.28), v = rnd(.6, 2.6); Object.assign(p, { l: rnd(1.6, 2.8), x, y, z, vx: Math.cos(a) * v, vy: rnd(.6, 1) * (up || 5), vz: Math.sin(a) * v, r: rnd(0, 6), rv: rnd(-9, 9), s: rnd(.035, .065) }); this.m.setColorAt(this.i, new T.Color(pick(C))); this.i = (this.i + 1) % this.n; }
      this.m.instanceColor.needsUpdate = true;
    },
    glow(x, y, z, n) { let k = 0; for (const q of this.s) { if (q.l > 0) continue; Object.assign(q, { l: rnd(1.2, 2.2), m: 2.2, vx: rnd(-.35, .35), vy: rnd(.5, 1.2), vz: rnd(-.35, .35), k: rnd(.10, .26) }); q.s.position.set(x + rnd(-.4, .4), y + rnd(-.3, .3), z + rnd(-.3, .3)); q.s.visible = true; if (++k >= n) break; } },
    update(dt, t) {
      let any = false; const o = this.o;
      if (this.m.visible) { this.p.forEach((p, i) => { if (p.l <= 0) return; p.l -= dt; any = true; p.vy -= 7 * dt; const d = Math.exp(-1.6 * dt); p.vx *= d; p.vz *= d; if (p.vy < -1.1) p.vy = -1.1; p.x += p.vx * dt; p.y = Math.max(.04, p.y + p.vy * dt); p.z += p.vz * dt; p.r += p.rv * dt; o.position.set(p.x, p.y, p.z); o.rotation.set(p.r, p.r * .7, p.r * .3); o.scale.setScalar(p.s * Math.min(1, Math.max(0, p.l * 3))); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); }); this.m.instanceMatrix.needsUpdate = true; if (!any) this.m.visible = false; }
      for (const q of this.s) { if (q.l <= 0) continue; q.l -= dt; q.s.position.x += (q.vx + Math.sin(t * 3 + q.vx * 9) * .2) * dt; q.s.position.y += q.vy * dt; q.s.position.z += q.vz * dt; q.s.material.opacity = clamp(q.l * 1.4, 0, 1); q.s.scale.setScalar(q.k * (1 + .2 * Math.sin(t * 8 + q.k * 40))); if (q.l <= 0) q.s.visible = false; }
    }
  };

  /* ================= 一場說服 ================= */
  const HTML = `
  <div class="pz-top"><div class="pz-time"><i>午休</i><div class="bar"><u></u></div><b></b></div><div class="pz-goal"><span></span><em></em></div></div>
  <div class="pz-bubs"></div><div class="pz-say"></div><div class="pz-eye"><b></b></div><div class="pz-combo"></div><div class="pz-plus"></div>
  <div class="pz-low"><div class="pz-tip"></div><div class="pz-act"></div><div class="pz-items"></div></div>
  <button class="pz-x" aria-label="離開">✕</button><div class="pz-card"></div>`;

  function team() { return G.trial ? Object.keys(played) : G.persuadedIds(); }
  const has = (id) => S && S.id !== id && team().includes(id);
  function stock() { return G.trial ? S.stock : G.state.items; }

  function put(name, x, y, z, ry) {   // 放一隻公仔進場景，附腳下的影子
    const t = window.WGToy.make(name); t.root.position.set(x, y, z); t.root.rotation.y = ry || 0;
    const sh = new T.Mesh(new T.CircleGeometry(.42, 24), new T.MeshBasicMaterial({ color: 0x2a1410, transparent: true, opacity: .26, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .06; t.root.add(sh);
    G.scene.add(t.root); S.extra.push(t.root); return t;
  }
  function start(id) {
    const L = LEVELS[id], Toy = window.WGToy; if (!L || S || !Toy || !Toy.glb[L.model] || !Toy.glb.hero) return false;
    const room = L.set === "cafe" ? Toy.room.root : Toy.sets[L.set]; if (!room) return false;
    G.stopInnerVoice(); G.modalOpen = true; document.body.classList.add("pz-on"); root.classList.add("on");
    S = { id, L, room, ph: "intro", t: 0, max: L.time + (has2(id, "mei") ? 10 : 0), bad: 0, combo: 0, best: 0, last: -9, got: [], bubs: [], q: [], spawn: 0, slow: 0, shield: false, guard: has2(id, "hao"), shake: 0, extra: [], hid: new Set(), oz: 0, stock: (S0 || { coffee: 1, onigiri: 1, tea: 1, egg: 1 }), R: .01, Rto: .01, cam: { p: new T.Vector3(), l: new T.Vector3() }, tut: !team().length };
    S0 = S.stock; S.time = S.max; const [x, z] = L.seat, y = L.dy || 0;
    S.npc = new Actor(put(L.model, x, y, z), !L.stand); S.npc.pose(L.stand ? "stand" : "sit", id === "hao" || id === "zhe" ? "sleepy" : "normal");
    S.me = new Actor(put("hero", L.me[0], 0, L.me[1], Math.PI), !!L.sit); S.me.pose("sit", "normal");
    const mates = team().filter((k) => k !== id && Toy.glb[k]), al = mates.includes(L.ally) ? L.ally : mates[mates.length - 1];
    if (al) { const at = L.allyAt || [.92, -.85]; S.ally = new Actor(put(al, x + at[0], y, z + at[1], -.2 * Math.sign(at[0])), false); S.ally.pose("stand", "glad"); S.ally.id = al; }
    // 只畫這一場的場景；餐廳裡其他吃飯的人留著
    const keepG = new Set(L.set === "cafe" ? ["an", "hao", "mei", "walker1"].filter((k) => k !== id && k !== al).map((k) => G.figures.get(k)).filter(Boolean).map((f) => f.group) : []);
    const hide = (o) => { if (o.visible) { o.visible = false; S.hid.add(o); } }, fx = new Set(FX.s.map((q) => q.s)); room.visible = true;
    S.solo = () => { for (const c of G.scene.children) if (c.visible && !c.isLight && c !== room && !keepG.has(c) && c !== FX.m && !fx.has(c) && !S.extra.includes(c)) hide(c); for (const g of keepG) for (const c of g.children) if (c.visible && !c.isGroup && !(c.geometry && c.geometry.type === "CircleGeometry")) hide(c); }; S.solo();
    S.sky = L.sky ? new T.Color(L.sky) : null; Toy.tint(L.tint);
    cam("intro", true); Snd.start(); Snd.level(0); G.oneshot("chair", .4); $(".pz-top").style.display = ""; $(".pz-time i").textContent = L.clock || "午休";
    hud(); intro(); return true;
  }
  const has2 = (me, id) => me !== id && team().includes(id);
  let S0 = null;

  /* ---- 鏡頭 ---- */
  function cam(k, now) {
    S.ck = k; const x = S.L.seat[0], z = S.L.seat[1] + S.oz, dy = S.L.dy || 0, q = x < 0 ? 1 : -1, wide = innerWidth > innerHeight, C = {
      intro: [[x + q * .5, 1.75, z + (wide ? 3 : 3.3)], [x + (wide ? .7 : 0), wide ? 1.1 : .62, z]],
      two: [[x + q * .9, 1.9, z + 3.5], [x, .85, z]], listen: [[x + q * .28, 1.88, z + (wide ? 2.75 : 3.05)], [x + q * .04, wide ? 1.42 : 1.44, z]],
      close: [[x + q * .5, 1.55, z + 2.0], [x, 1.32, z]], whisper: [[x + q * .55, 1.95, z + 3.5], [x + q * .16, wide ? 1.2 : .72, z - .3]], form: [[x + q * .3, 1.9, z + 3.3], [x + q * .1, wide ? 1.1 : .66, z]], walk: [[x + .95, 1.95, z + (wide ? 3.4 : 4.4)], [x + .48, wide ? 1.05 : .62, z]], desk: [[x + q * .3, 1.95, z + 3.3], [x + q * .05, wide ? 1.1 : .6, z]],
      win: [[x + q * 1.25, 2.5, z + 5.65], [x + q * .02, wide ? 1.1 : .92, z + 1.3]]
    }[k];
    S.want = [new T.Vector3(C[0][0], C[0][1] + dy, C[0][2] + (k === "win" ? 0 : S.L.dz || 0)), new T.Vector3(C[1][0], C[1][1] + dy, C[1][2])]; if (now) { S.cam.p.copy(S.want[0]); S.cam.l.copy(S.want[1]); }
  }
  const v3 = () => new T.Vector3();
  function screen(actor, dy) { const p = v3(); actor.toy.b.head.getWorldPosition(p); p.y += dy == null ? .4 : dy; p.project(G.camera); return [(p.x * .5 + .5) * innerWidth, (-p.y * .5 + .5) * innerHeight]; }

  /* ---- 介面小工具 ---- */
  function hud() {
    $(".pz-items").innerHTML = Object.entries(ITEMS).map(([k, i]) => `<button data-i="${k}" ${stock()[k] ? "" : "disabled"}><b>${i.e}</b><span>${i.d}</span><i>${stock()[k] || 0}</i></button>`).join("");
    const own = team().filter((k) => k !== S.id && ABILITY[k]); let a = $(".pz-ab"); if (!a) { a = document.createElement("div"); a.className = "pz-ab"; $(".pz-top").append(a); }
    a.innerHTML = own.map((k) => `<span class="${own.length > 2 ? "mini" : ""}">${face(k)}${own.length > 2 ? "" : ABILITY[k].n}</span>`).join("");
  }
  function goal(t) { $(".pz-goal span").innerHTML = t; }
  function hearts() { $(".pz-goal em").innerHTML = S.ph === "listen" || S.ph === "intro" ? [0, 1, 2].map((i) => `<i class="${i < S.got.length ? "on" : ""}"></i>`).join("") : ""; }
  function tip(t, cls) { const e = $(".pz-tip"); if (e.dataset.t === t) return; e.dataset.t = t; e.className = "pz-tip " + (cls || ""); e.innerHTML = t; void e.offsetWidth; if (t) e.classList.add("go"); }
  function re(e, c) { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); }
  function plus(v) { S.time = clamp(S.time + v, 0, S.max); const e = $(".pz-plus"); e.textContent = (v > 0 ? "+" : "−") + Math.abs(v) + " 秒"; e.classList.toggle("bad", v < 0); re(e, "go"); }
  function say(actor, txt, dur, pitch) {
    const e = $(".pz-say"); e.innerHTML = txt; re(e, "go"); S.sayA = actor; S.sayT = dur || Math.max(1.6, txt.length * .13); actor.talkT = Math.min(S.sayT * .7, txt.length * .11);
    const n = Math.min(12, txt.length); for (let i = 0; i < n; i++) setTimeout(() => S && Snd.play("talk", pitch || S.L.pitch), i * 85);
  }
  function hit(ok) {
    if (!ok) { S.combo = 0; $(".pz-combo").className = "pz-combo"; return; }
    S.combo = S.t - S.last < 1.9 ? S.combo + 1 : 1; S.last = S.t; S.best = Math.max(S.best, S.combo); const e = $(".pz-combo");
    if (S.combo > 1) { e.innerHTML = `<b>${S.combo}</b> 連擊`; e.className = "pz-combo c" + Math.min(4, S.combo >> 1); re(e, "go"); }
  }
  function oops(sec, txt, pose) {
    if (S.guard) { S.guard = false; buzz(20); Snd.play("ok"); tip("志豪幫你擋掉了，這次不算！", "good"); if (S.ally) S.ally.hop(1); return; }
    S.bad++; hit(false); buzz([40, 30, 40]); S.shake = .11; S.npc.hop(1); S.npc.pose(pose || "scared"); S.npc.face("shock", .8); setTimeout(() => S && S.ph !== "win" && S.npc.pose(S.ph === "listen" || S.ph === "answer" || S.ph === "whisper" ? "worry" : S.rest || "write"), 850);
    Snd.play("bad"); if (S.shield) { S.shield = false; tip("🧋 珍奶的面子，這次不扣時間", "good"); } else plus(-sec); if (txt) say(S.npc, txt);
  }
  function face(k) { const u = Face.url[k]; return u ? `<img src="${u}" alt="">` : `<u>${(G.NPCS.find((n) => n.id === k) || { name: "?" }).name.slice(-1)}</u>`; }

  /* ---- 0 開場 ---- */
  function intro() {
    const L = S.L; goal(L.name); hearts(); tip(""); $(".pz-act").innerHTML = "";
    say(S.npc, L.open, 4);
    card(`<div class="who">${face(S.id)}<div><h3>${L.name}</h3><p>${L.why}</p></div></div>
      <div class="get"><small>說服成功</small><b>${L.they}會加入你，並給你能力</b><strong>${ABILITY[S.id].n}</strong><span>${ABILITY[S.id].d}</span><em>動員 +620 人</em></div>`, [["開始聽", () => { $(".pz-card").classList.remove("on"); listen(); }, "go"]], "low");
  }
  function card(html, btns, cls) {
    const e = $(".pz-card"); e.className = "pz-card on " + (cls || ""); e.innerHTML = `<div class="in">${html}<div class="row"></div></div>`;
    for (const [t, fn, c] of btns) { const b = document.createElement("button"); b.innerHTML = t; b.className = c || ""; b.onclick = () => { Snd.play("ok"); buzz(12); fn(); }; e.querySelector(".row").append(b); }
  }

  /* ---- 1 聽出真心話 ---- */
  const SLOT = [[25, 27], [73, 25], [50, 19], [20, 42], [80, 41], [28, 34], [70, 34]];
  function listen() {
    S.ph = "listen"; S.t = 0; cam("listen"); goal(`聽出 ${TUNE.need} 句真心話`); hearts(); S.npc.pose("worry", S.id === "hao" || S.id === "zhe" ? "sleepy" : "worry");
    S.truth = S.L.truth.map((x, i) => ({ ...x, i })); S.small = shuffle(S.L.small); S.cover = shuffle(S.L.cover); S.spawn = .3; S.gap = 0; S.wait = S.tut ? 1 : 0; tip("點一下，撥開場面話", "hand");
    if (!S.tut) tip(has("an") ? "發金光的就是真心話，按住它" : "點掉場面話，按住真心話"); $(".pz-low").classList.add("play");
  }
  const mod = (k) => (S.L.mod && S.L.mod[k]) || 1;
  function freeSlot() { const used = S.bubs.map((b) => b.s); const f = SLOT.map((_, i) => i).filter((i) => !used.includes(i) && !(i === 5 && (used.includes(0) || used.includes(3))) && !(i === 6 && (used.includes(1) || used.includes(4))) && !(i === 0 || i === 3 ? used.includes(5) : i === 1 || i === 4 ? used.includes(6) : false)); return f.length ? pick(f) : -1; }
  function spawn() {
    const s = freeSlot(); if (s < 0) return; const onT = S.bubs.some((b) => b.k !== "s"); let k = "s";
    if (S.wait === 1) k = "s"; else if (S.wait === 3) k = "t";
    else if (!onT && S.truth.length && (S.gap >= (has("lin") ? 1 : 2) + (Math.random() < .5 ? 1 : 0))) k = S.got.length && S.cover.length && Math.random() < (mod("cover") === 1 ? .6 : mod("cover")) ? "c" : "t";
    let d; if (k === "s") { if (!S.small.length) S.small = shuffle(S.L.small); d = { t: S.small.pop() }; S.gap++; } else { d = S.truth.shift(); S.gap = 0; }
    bubble(k, d, s);
  }
  function bubble(k, d, s) {
    const e = document.createElement("button"), b = { k, d, s, e, a: 0, life: TUNE.life * mod("life") * (has("wu") ? 1.35 : 1) * (k === "s" ? 1 : 1.25), h: 0, down: false, ph: rnd(0, 6) }; e.type = "button";
    const paint = () => { e.className = "bub " + (b.k === "t" ? "true" + (has("an") ? " gold" : "") : b.k === "c" ? "cover" + (has("an") ? " gold" : "") : ""); e.innerHTML = `<span>${b.k === "c" ? b.cover : d.t}</span>`; };
    if (k === "c") b.cover = S.cover.pop(); paint(); b.paint = paint;
    e.addEventListener("pointerdown", (ev) => {
      ev.preventDefault(); if (b.dead || S.ph !== "listen") return; if (S.lock > S.t) return;
      if (b.k === "s") { pop(b, true); if (S.wait === 1) { S.wait = 2; S.spawn = .5; } return; }
      if (b.k === "c") { b.k = "t"; b.life = Math.max(b.life - b.a, 0) + b.a + 3; paint(); re(e, "crack"); Snd.play("tick"); G.playSfxFile("paper", { vol: .5 }); buzz(18); hit(true); tip("場面話底下還有一句，按住它"); return; }
      b.down = true; b.h = 0; try { e.setPointerCapture(ev.pointerId); } catch (x) {} e.classList.add("hold");
    });
    const up = () => { if (!b.down || b.dead) return; b.down = false; e.classList.remove("hold"); if (b.h < TUNE.hold) { b.h = 0; e.style.setProperty("--h", 0); if (S.wait) { tip("按住不要放，聽完", "hand"); return; } kill(b, "scare"); S.truth.push(b.d); oops(TUNE.badTap, S.id === "hao" ? "……沒事，當我沒說。" : "……沒有啦，我亂講的。"); tip("真心話要按住聽完"); } };
    e.addEventListener("pointerup", up); e.addEventListener("pointercancel", up); e.addEventListener("contextmenu", (x) => x.preventDefault());
    $(".pz-bubs").append(e); S.bubs.push(b); Snd.play("talk", S.L.pitch); S.npc.talkT = .35;
  }
  // 縮放消失時以自己的中心為準，不會飄走
  function pivot(e) { const r = e.getBoundingClientRect(); e.style.transformOrigin = `${r.x + r.width / 2 - e.offsetLeft}px ${r.y + r.height / 2 - e.offsetTop}px`; }
  function kill(b, c) { b.dead = true; pivot(b.e); b.e.classList.add(c); setTimeout(() => b.e.remove(), 420); S.bubs.splice(S.bubs.indexOf(b), 1); }
  function pop(b, me) { kill(b, "pop"); if (me) { hit(true); Snd.play("pop", S.combo - 1); buzz(12); S.npc.hop(.25); } }
  function caught(b) {
    kill(b, "got"); hit(true); S.got.push(b.d); hearts(); Snd.play("truth", S.got.length - 1); buzz([20, 30, 50]); S.lock = S.t + (b.d.v ? .9 : .5); S.wait = 0; S.spawn = 1.1; if (S.time < S.max) plus(TUNE.truthBonus);
    const [x, z] = S.L.seat; FX.glow(x, 1.35 + (S.L.dy || 0), z + .3, 10); S.Rto = S.got.length * .85 + .5; Snd.level(S.got.length); S.npc.hop(.7); S.npc.face(S.id === "hao" ? "flat" : "worry"); S.npc.pose("talk"); setTimeout(() => S && S.ph === "listen" && S.npc.pose("worry"), 1500);
    if (b.d.v) G.voice(b.d.v, S.id); say(S.npc, `<b>${b.d.t}</b>`, 2.6); S.sayK = 1; tip("聽到了！", "good");
    if (S.got.length >= TUNE.need) { S.ph = "between"; S.bubs.slice().forEach((q) => pop(q)); setTimeout(() => S && answer(), 1700); }
  }

  /* ---- 2 挑回應 ---- */
  function answer() {
    S.ph = "answer"; S.t = 0; cam("close"); goal(S.L.sum); hearts(); tip("你要怎麼回？"); $(".pz-low").classList.remove("play");
    const p = G.PERSUADE[S.id], ks = shuffle(["law", "experience", "endorse"]), box = $(".pz-act"); box.innerHTML = "";
    const cut = has("zhe") ? pick(ks.filter((k) => k !== p.correct)) : null;
    ks.forEach((k, i) => {
      const b = document.createElement("button"); b.className = "ans"; b.style.animationDelay = i * .09 + "s"; b.dataset.ok = k === p.correct ? 1 : 0; b.textContent = p.approaches[k].replace(/^(出示法條|分享經驗|找背書|對照紀錄)：/, "").replace(/^「|」$/g, "");
      if (k === cut) { b.disabled = true; b.classList.add("cut"); }
      b.onclick = () => {
        if (S.ph !== "answer") return;
        if (k === p.correct) { S.ph = "between"; hit(true); b.classList.add("yes"); Snd.play("truth", 2); buzz(30); S.npc.hop(.8); S.npc.pose("listen", "normal"); S.Rto = 3.6; tip("說中了！", "good"); setTimeout(() => S && FINAL[S.L.last](), 1050); }
        else { b.disabled = true; b.classList.add("no"); oops(TUNE.wrongAnswer, (p.wrong[k] || "嗯……不是這樣。").replace(/^[^「]*「|」$/g, "")); tip("再想想剛剛聽到的三句話"); }
      }; box.append(b);
    });
  }

  /* ---- 3A 小安：趁沒人看時說悄悄話 ---- */
  function whisper() {
    S.ph = "whisper"; S.t = 0; S.p = 0; S.hold = false; cam("whisper"); goal(S.L.ask); hearts(); tip("按住說話，主管看過來就放開", "hand"); $(".pz-low").classList.add("play");
    const txt = S.L.whisper; $(".pz-act").innerHTML = `<div class="wh"><p>${[...txt].map((c) => `<i>${c}</i>`).join("")}</p><button class="mic"><b>按住</b><span>小聲說</span></button></div>`;
    const m = $(".mic"), dn = (e) => { e.preventDefault(); if (S.ph !== "whisper" || S.stun > S.t) return; S.hold = true; m.classList.add("on"); try { m.setPointerCapture(e.pointerId); } catch (x) {} }, up = () => { if (!S) return; S.hold = false; m.classList.remove("on"); };
    m.addEventListener("pointerdown", dn); m.addEventListener("pointerup", up); m.addEventListener("pointercancel", up); m.addEventListener("contextmenu", (x) => x.preventDefault());
    S.boss = new Actor(put("zhou", S.L.seat[0] - 5, 0, .72), false); S.boss.pose("behind", "normal"); S.w = { m: "walk", t: 0, dir: 1, x: S.L.seat[0] - 4.2, stop: pickStop(true) }; S.sw = 0;
    
  }
  // 主管的走法：走過去、停下來盯、走過頭又突然回頭
  function pickStop(first) { const c = S.L.seat[0]; return first ? c + .55 : Math.random() < .22 ? null : c + rnd(-.75, .85); }
  function watch(dt, t) {
    const w = S.w, b = S.boss, r = b.toy.root; w.t += dt; const eye = $(".pz-eye"), cx = S.L.seat[0];
    if (w.m === "walk") {
      const v = 1.75 + Math.min(.8, S.p); w.x += w.dir * v * dt; r.rotation.y += (w.dir * Math.PI / 2 - r.rotation.y) * Math.min(1, dt * 9); b.leg = Math.sin(w.x * 5.2) * .6; b.look = 0; r.position.y = Math.abs(Math.cos(w.x * 5.2)) * .04;
      const st = Math.floor(w.x * 5.2 / Math.PI); if (st !== w.st) { w.st = st; if (Math.abs(w.x - cx) < 3) Snd.hiss && Snd.ctx && Snd.hiss(Snd.ctx.currentTime, .07, .10 * (1 - Math.abs(w.x - cx) / 3.4), 240, .8, null, "lowpass"); }
      if (w.stop != null && (w.x - w.stop) * w.dir > 0) { w.m = "warn"; w.t = 0; b.leg = 0; b.pose("behind", "flat"); b.hop(.8); Snd.play("alert"); buzz(25); eye.className = "pz-eye warn"; }
      else if ((w.x - cx) * w.dir > 2.5) { w.dir *= -1; w.stop = pickStop(); }
    } else if (w.m === "warn") { r.rotation.y += (0 - r.rotation.y) * Math.min(1, dt * 8); if (w.t > .62) { w.m = "stare"; w.t = 0; w.len = rnd(1.0, 1.9); b.pose("peek", "flat"); eye.className = "pz-eye stare"; Snd.dim(1); S.npc.pose("sit"); S.npc.face("flat"); } }
    else { b.look = Math.sin(t * 2.2) * .12;
      if (S.hold && !w.hit) { w.hit = true; const g = S.guard; S.hold = false; $(".mic").classList.remove("on"); if (g) { w.t = w.len; b.face("shock", .7); } else { S.stun = S.t + .7; S.p = Math.max(0, S.p - .2); } oops(TUNE.caught, "噓！有人在看啦！"); if (!g) tip("看到驚嘆號就放開"); }
      if (w.t >= w.len) { w.m = "walk"; w.hit = false; b.pose("behind", "normal"); w.stop = null; if (Math.random() < .3) { w.dir *= -1; } Snd.dim(0); eye.className = "pz-eye"; S.npc.pose("listen", "normal"); }
    }
    r.position.x = w.x; const p = screen(b, .95); eye.style.transform = `translate(${clamp(p[0], 40, innerWidth - 40)}px,${Math.max(120, p[1])}px)`; b.update(dt, t);
    if (S.hold && S.ph === "whisper") { S.p += dt / TUNE.whisper; S.sw += dt; if (S.sw > .12) { S.sw = 0; Snd.play("talk", 300); } S.npc.look = 0; S.npc.p = "listen"; if (Math.random() < dt * 4) FX.glow(cx, 1.2, S.L.seat[1] + .5, 1); }
    const n = Math.floor(S.p * S.L.whisper.length); if (n !== S.wn) { S.wn = n; root.querySelectorAll(".wh i").forEach((i, k) => i.classList.toggle("on", k < n)); }
    if (S.p >= 1 && S.ph === "whisper") { eye.className = "pz-eye"; Snd.dim(0); win(); }
  }

  /* ---- 3B 志豪：陪他填委託書 ---- */
  function form() {
    S.ph = "form"; S.t = 0; cam("form"); goal(S.L.ask); hearts(); S.fi = 0; S.fx = 0; S.npc.pose("write", "sleepy"); tip("筆尖進到金色格子時，點一下", "hand"); $(".pz-low").classList.add("play"); G.playSfxFile("paper", { vol: .7 });
    $(".pz-act").innerHTML = `<div class="fm"><h4>委託書</h4>${S.L.form.map(([a, b]) => `<p><span>${a}</span><b data-v="${b}"></b></p>`).join("")}<div class="tr"><i></i><u></u></div></div>`; zone();
    $(".fm").addEventListener("pointerdown", (e) => { e.preventDefault(); stroke(); });
  }
  function zone() { S.zw = [.24, .20, .17, .14][S.fi]; S.zx = rnd(.12, .88 - S.zw); S.fv = [.62, .78, .92, 1.08][S.fi] * (S.slow > 0 ? .6 : 1); const i = $(".tr i"); i.style.left = S.zx * 100 + "%"; i.style.width = S.zw * 100 + "%"; root.querySelectorAll(".fm p").forEach((p, k) => p.classList.toggle("now", k === S.fi)); }
  function stroke() {
    if (S.ph !== "form" || S.stun > S.t) return; const x = S.pen;
    if (x > S.zx - .015 && x < S.zx + S.zw + .015) {
      const p = root.querySelectorAll(".fm p")[S.fi], b = p.querySelector("b"); b.textContent = b.dataset.v; p.classList.add("ok"); S.fi++; hit(true); Snd.play("pop", 2 + S.fi); G.playSfxFile("paper", { vol: .45, rate: 1.1 }); buzz(20); S.npc.hop(.5); S.npc.face(S.fi > 2 ? "glad" : "normal"); S.Rto = 3.6 + S.fi * .5; if (S.ally) { S.ally.hop(.7); S.ally.face("happy", .7); }
      if (S.fi >= S.L.form.length) { G.playSfxFile("thud", { vol: .8 }); $(".fm").classList.add("done"); S.ph = "between"; setTimeout(() => S && win(), 650); } else { tip(["", "很好，下一格", "越來越順了", "最後一格，簽名！"][S.fi], "good"); zone(); }
    } else { S.stun = S.t + .55; re($(".fm"), "miss"); oops(TUNE.smudge, "啊，寫歪了……", "sleepy"); tip("等筆尖碰到金色再點"); }
  }

  /* ---- 3C 小林：翻資料夾 ---- */
  function sort() {
    S.ph = "sort"; S.t = 0; S.rest = "listen"; cam("desk"); goal(S.L.ask); hearts(); S.npc.pose("listen", "normal"); $(".pz-low").classList.add("play"); tip("有用的往右留，沒用的往左丟", "hand"); S.deck = shuffle(S.L.sort); if (S.deck[0][1]) S.deck.push(S.deck.shift()); S.keep = 0;
    $(".pz-act").innerHTML = `<div class="so"><div class="slots">${S.L.sort.filter((c) => c[1]).map(() => "<i></i>").join("")}</div><div class="deck"></div><div class="lr"><button data-k="0">丟掉</button><button data-k="1">留下</button></div></div>`;
    root.querySelectorAll(".lr button").forEach((b) => b.addEventListener("pointerdown", (e) => { e.preventDefault(); toss(+b.dataset.k); })); deal();
  }
  function deal() {
    const d = $(".deck"); d.innerHTML = S.deck.slice(0, 3).reverse().map((c, i, a) => `<div class="pp ${i === a.length - 1 ? "top" : ""}" style="--i:${a.length - 1 - i}"><b>${c[0]}</b><u></u><u></u><u></u></div>`).join(""); const t = $(".pp.top"); if (!t) return; let x0 = null, dx = 0;
    t.addEventListener("pointerdown", (e) => { e.preventDefault(); x0 = e.clientX; try { t.setPointerCapture(e.pointerId); } catch (x) {} });
    t.addEventListener("pointermove", (e) => { if (x0 == null) return; dx = e.clientX - x0; t.style.transform = `translateX(${dx}px) rotate(${dx * .06}deg)`; t.dataset.d = dx > 40 ? "r" : dx < -40 ? "l" : ""; });
    const up = () => { if (x0 == null) return; x0 = null; if (Math.abs(dx) > 55) toss(dx > 0 ? 1 : 0); else t.style.transform = ""; }; t.addEventListener("pointerup", up); t.addEventListener("pointercancel", up);
  }
  function toss(k) {
    if (S.ph !== "sort" || !S.deck.length || S.stun > S.t) return; const c = S.deck.shift(), t = $(".pp.top");
    if (k === c[1]) {
      t.classList.add(k ? "goR" : "goL"); hit(true); buzz(14); G.playSfxFile("paper", { vol: .5, rate: k ? 1.15 : .9 }); Snd.play("pop", S.combo - 1);
      if (k) { const i = root.querySelectorAll(".slots i")[S.keep++]; i.className = "on"; i.textContent = c[0]; S.npc.hop(.7); S.npc.face("glad", .9); S.Rto = 3.6 + S.keep * .6; Snd.play("truth", S.keep - 1); tip(["", "有申請，就有依據", "對，這個也是證明", "三樣都齊了！"][S.keep], "good"); }
    } else { S.deck.push(c); S.stun = S.t + .5; t.classList.add("back"); oops(TUNE.smudge, k ? "這個……好像跟會員沒關係欸。" : "等等，那個是我的證明！", "scared"); }
    setTimeout(() => { if (!S || S.ph !== "sort") return; if (S.keep >= 3) { S.ph = "between"; setTimeout(() => S && win(), 500); } else deal(); }, 210);
  }

  /* ---- 3D 阿美姊：照單出餐 ---- */
  const DISH = [["🍚", "飯"], ["🍲", "湯"], ["🥦", "青菜"], ["🍗", "雞腿"]];
  function serve() {
    S.ph = "serve"; S.t = 0; S.rest = "serve"; S.rd = 0; cam("desk"); goal(S.L.ask); hearts(); S.npc.pose("serve", "normal"); $(".pz-low").classList.add("play"); tip("照單子由左到右點", "hand");
    $(".pz-act").innerHTML = `<div class="sv"><div class="tk"></div><div class="ds">${DISH.map((d, i) => `<button data-i="${i}"><b>${d[0]}</b><span>${d[1]}</span></button>`).join("")}</div></div>`; order();
    root.querySelectorAll(".ds button").forEach((b) => b.addEventListener("pointerdown", (e) => { e.preventDefault(); dish(+b.dataset.i, b); }));
  }
  function order() { const n = S.L.serve[S.rd]; S.od = []; for (let i = 0; i < n; i++) { let d; do d = Math.random() * 4 | 0; while (i && d === S.od[i - 1]); S.od.push(d); } S.oi = 0; $(".tk").innerHTML = `<em>第 ${S.rd + 1} 單</em>` + S.od.map((d) => `<i>${DISH[d][0]}</i>`).join(""); re($(".tk"), "in"); Snd.play("talk", 500); }
  function dish(i, b) {
    if (S.ph !== "serve" || S.stun > S.t) return; re(b, "hit");
    if (S.od[S.oi] === i) {
      root.querySelectorAll(".tk i")[S.oi].className = "ok"; S.oi++; hit(true); buzz(12); Snd.play("pop", S.combo - 1); S.npc.hop(.35);
      if (S.oi >= S.od.length) { G.oneshot("ding", .5); G.oneshot("clink", .4); S.rd++; S.npc.face("glad", .8); S.Rto = 3.6 + S.rd * .5; FX.glow(S.L.seat[0], 1.5, S.L.seat[1] + .6, 5); $(".tk").classList.add("out"); S.stun = S.t + .32; if (S.rd >= S.L.serve.length) { S.ph = "between"; tip("沒有人在排隊了！", "good"); setTimeout(() => S && win(), 650); } else { tip(["", "出餐！下一單", "手腳真快", "最後一單"][S.rd], "good"); setTimeout(() => S && S.ph === "serve" && order(), 300); } }
    } else { S.stun = S.t + .45; S.oi = 0; root.querySelectorAll(".tk i").forEach((q) => { q.className = ""; }); re($(".tk"), "bad"); oops(TUNE.smudge, "欸欸，順序錯了啦！", "serve"); tip("從第一樣重新來"); }
  }

  /* ---- 3E 阿哲：擋通知，讓他睡著 ---- */
  const PING = [[22, 24], [76, 23], [50, 17], [17, 40], [83, 40], [30, 55], [72, 55]];
  function quiet() {
    S.ph = "quiet"; S.t = 0; S.rest = "sleepy"; S.p = 0; S.pg = []; S.spawn = .5; cam("desk"); goal(S.L.ask); hearts(); S.npc.pose("sleepy", "sleepy"); $(".pz-low").classList.add("play"); tip("通知一跳出來就點掉，夢泡泡不要碰", "hand");
    $(".pz-act").innerHTML = '<div class="zz"><span>睡意</span><div><u></u></div></div>'; Snd.dim(1);
  }
  function ping() {
    const used = S.pg.map((q) => q.s), f = PING.map((_, i) => i).filter((i) => !used.includes(i)); if (!f.length) return; const s = pick(f), z = S.t > 2.5 && Math.random() < .24, e = document.createElement("button"), o = { s, z, e, a: 0, life: z ? 2.1 : Math.max(1.25, 2.1 - S.p * .8) };
    e.className = "pg" + (z ? " z" : ""); e.style.left = PING[s][0] + "%"; e.style.top = PING[s][1] + "%"; e.innerHTML = z ? "<b>Z</b>" : `<b>!</b><span>${pick(S.L.ping)}</span>`; if (!z) { Snd.play("tick"); if (Math.random() < .4) G.playSfxFile("notify", { vol: .16 }); }
    e.addEventListener("pointerdown", (ev) => { ev.preventDefault(); if (o.dead || S.ph !== "quiet") return; gone(o, "pop"); if (z) { S.p = Math.max(0, S.p - .1); oops(3, "嗯？……我沒睡喔。", "sit"); } else { S.p += .085; hit(true); buzz(12); Snd.play("pop", S.combo - 1); } });
    $(".pz-bubs").append(e); S.pg.push(o);
  }
  function gone(o, c) { o.dead = true; o.e.classList.add(c); setTimeout(() => o.e.remove(), 350); S.pg.splice(S.pg.indexOf(o), 1); }
  function quietTick(dt) {
    S.spawn -= dt * (S.slow > 0 ? .55 : 1); if (S.spawn < 0 && S.pg.length < 4) { ping(); S.spawn = Math.max(.42, .95 - S.p * .45) * rnd(.8, 1.2); }
    for (const o of S.pg.slice()) { o.a += dt * (S.slow > 0 ? .55 : 1); o.e.style.setProperty("--a", Math.min(1, o.a / o.life)); if (o.a > o.life) { gone(o, "fade"); if (o.z) S.p += .05; else { S.p = Math.max(0, S.p - .1); oops(3, "啊，有訊息……", "sit"); tip("漏掉一則，他又醒了"); } } }
    $(".zz u").style.width = Math.min(1, S.p) * 100 + "%"; S.Rto = 3.6 + S.p * 2; if (S.p > .55 && S.npc.p === "sleepy") { S.rest = "asleep"; S.npc.pose("asleep", "shut"); }
    if (S.p >= 1) { S.ph = "between"; S.pg.slice().forEach((o) => gone(o, "pop")); S.npc.pose("asleep", "shut"); tip("睡著了……", "good"); Snd.dim(0); setTimeout(() => S && win(), 1300); }
  }

  /* ---- 3F 老吳：跟著步調散步 ---- */
  const BEAT = 60 / 94 * 2, STEPS = 8;
  const clockNow = () => (Snd.on && Snd.ctx && Snd.ctx.state === "running" ? Snd.ctx.currentTime : S.t);
  function walk() {
    S.ph = "walk"; S.t = 0; S.rest = "stand"; S.n = 0; cam("walk"); goal(S.L.ask); hearts(); S.npc.pose("stand", "normal"); S.me.pose("stand", "normal"); S.me.toy.root.rotation.y = 0; S.me.toy.root.position.set(S.L.seat[0] + .98, 0, S.L.seat[1] + .15); $(".pz-low").classList.add("play"); tip("圈圈合起來的瞬間，踩亮起來的那隻腳", "hand"); Snd.level(3);
    // 對齊音樂的重拍
    const B = 60 / 94 / 4, base = Snd.on && Snd.ctx ? Snd.next + ((8 - Snd.step % 8) % 8) * B : S.t; S.beat = base + BEAT; while (S.beat < clockNow() + 1.6) S.beat += BEAT; S.stepT = 9;
    $(".pz-act").innerHTML = `<div class="ft"><div class="dots">${"<i></i>".repeat(STEPS)}</div><button data-f="0"><u></u><b>左</b></button><button data-f="1"><u></u><b>右</b></button></div>`;
    root.querySelectorAll(".ft button").forEach((b) => b.addEventListener("pointerdown", (e) => { e.preventDefault(); foot(+b.dataset.f, b); }));
  }
  function foot(f, b) {
    if (S.ph !== "walk" || S.stun > S.t) return; const d = clockNow() - S.beat, w = (S.slow > 0 ? .34 : .24); re(b, "hit");
    if (f === S.n % 2 && Math.abs(d) < w) { root.querySelectorAll(".dots i")[S.n].className = "on"; S.n++; S.beat += BEAT; S.stepT = 0; hit(true); S.last = S.t; buzz(18); Snd.play("pop", 1 + S.n); G.playSfxFile("footstep", { vol: .5, rate: .9 }); S.npc.hop(.35); S.me.hop(.35); if (S.ally) S.ally.hop(.3); S.Rto = 3.6 + S.n * .3; tip(Math.abs(d) < .1 ? "剛剛好！" : "跟上了", "good"); if (S.n >= STEPS) { S.ph = "between"; setTimeout(() => S && win(), 900); } }
    else { S.stun = S.t + .4; oops(3, f !== S.n % 2 ? "換腳啦，會跌倒喔。" : d < 0 ? "走太快了，慢慢來。" : "欸，等等我。", "stand"); while (S.beat < clockNow() + .5) S.beat += BEAT; }
  }
  function walkTick(dt) {
    const now = clockNow(); if (now - S.beat > .34) { S.beat += BEAT; if (S.n) { oops(2, "欸，等等我。", "stand"); } while (S.beat < now + .3) S.beat += BEAT; }
    S.stepT += dt; const k = clamp((S.beat - now) / BEAT, 0, 1), bs = root.querySelectorAll(".ft button"); bs.forEach((b, i) => { const on = i === S.n % 2; b.classList.toggle("on", on); b.firstChild.style.transform = `scale(${on ? 1 + k * 1.1 : 1})`; b.firstChild.style.opacity = on ? 1 : 0; });
    stride(dt);
  }
  function stride(dt) { const to = S.n * .56; S.oz += (to - S.oz) * (1 - Math.exp(-dt * 4.5)); const m = to - S.oz, L = Math.min(.62, m * 1.6) * (S.n % 2 ? 1 : -1); for (const a of [S.npc, S.me, S.ally]) if (a) a.leg = L; const z = S.L.seat[1] + S.oz; S.npc.toy.root.position.z = z; S.me.toy.root.position.z = z + .15; if (S.ally) S.ally.toy.root.position.z = z + S.L.allyAt[1]; }
  const FINAL = { whisper, form, sort, serve, quiet, walk };

  /* ---- 4 成功：微光擴散 ---- */
  function win() {
    const L = S.L, x = L.seat[0], z = L.seat[1] + S.oz, first = G.trial ? !played[S.id] : !G.persuadedIds().includes(S.id); S.ph = "win"; S.t = 0; S.hold = false; S.before = G.trial ? 1856 + Object.keys(played).length * 620 : G.mobilizeCount();
    $(".pz-low").classList.remove("play"); $(".pz-act").innerHTML = ""; tip(""); goal(""); $(".pz-eye").className = "pz-eye"; $(".pz-combo").className = "pz-combo"; if (L.last === "walk") { for (const a of [S.npc, S.me, S.ally]) if (a) a.leg = 0; } else S.me.toy.root.position.z = L.me[1];
    cam("win"); Snd.level(3); Snd.play("win"); G.playSfxFile("quest", { vol: .6 }); buzz([40, 40, 90]); S.shake = .08; S.R = .3; S.Rto = 17; window.WGToy.U.uGlow.value = 1.5; flash();
    S.npc.pose("cheer", "happy"); S.npc.hop(1.4); S.me.pose("cheer", "happy"); S.me.hop(1.2); if (S.ally) S.ally.pose("cheer", "happy"); if (S.boss) { S.boss.toy.root.visible = false; }
    FX.burst(x, 1.7, z + .5, 80, 5.5); FX.glow(x, 1.2, z + .6, 24); setTimeout(() => S && FX.burst(x + rnd(-1, 1), 2.2, z + 1.6, 60, 4), 420);
    setTimeout(() => { if (!S) return; say(S.npc, L.win, 3.4); G.voice(L.winV, S.id); }, 750);
    const r = S.time / S.max; S.rank = S.bad === 0 && r > .3 ? "S" : S.bad <= 2 && r > .12 ? "A" : "B"; const best = played[S.id]; played[S.id] = "SAB".indexOf(best) >= 0 && "SAB".indexOf(best) < "SAB".indexOf(S.rank) ? best : S.rank; if (G.trial) keepTrial();
    if (!G.trial && first) G.persuadeSuccess(S.id); S.first = first; setTimeout(() => S && result(), 4300);
  }
  function flash() { const f = document.createElement("div"); f.className = "pz-flash"; root.append(f); setTimeout(() => f.remove(), 700); }
  function result() {
    const id = S.id, L = S.L, B = [], next = ORDER.find((k) => !team().includes(k)), after = G.trial ? S.before + (S.first ? 620 : 0) : G.mobilizeCount();
    if (!G.trial) B.push(["回去繼續走走", quit, "go"]);
    else { if (next) B.push([`下一位：${LEVELS[next].name}`, () => again(next), "go"]); else B.push(["六位都到齊了", () => finale(), "go"]); B.push(["選其他同事", () => { clean(); picker(); }]); }
    B.push(["再挑戰一次", () => again(id)]);
    card(`<div class="rank r${S.rank}">${S.rank}</div><h3>${L.name}加入了！</h3><div class="join">${face(id)}<div><strong>${ABILITY[id].n}</strong><span>${ABILITY[id].d}</span></div></div>
      <div class="mob"><small>動員人數</small><b data-a="${S.before}" data-b="${after}">${S.before.toLocaleString()}</b><div><u style="width:${S.before / G.MOBILIZE_GOAL * 100}%"></u></div></div>
      <p class="st">最高 ${S.best} 連擊・剩 ${Math.ceil(S.time)} 秒・${S.bad ? "失誤 " + S.bad + " 次" : "零失誤"}</p>`, B, "res");
    const b = $(".mob b"), t0 = performance.now(); setTimeout(() => { const u = $(".mob u"); if (u) u.style.width = after / G.MOBILIZE_GOAL * 100 + "%"; }, 350);
    (function run() { if (!b.isConnected) return; const k = clamp((performance.now() - t0 - 350) / 900, 0, 1); b.textContent = Math.round(S0n(+b.dataset.a, +b.dataset.b, k)).toLocaleString(); if (k < 1) requestAnimationFrame(run); })();
  }
  const S0n = (a, b, k) => a + (b - a) * (1 - Math.pow(1 - k, 3));
  function lose() {
    S.ph = "lose"; S.hold = false; S.bubs.slice().forEach((q) => kill(q, "pop")); $(".pz-act").innerHTML = ""; tip(""); $(".pz-eye").className = "pz-eye"; $(".pz-low").classList.remove("play"); Snd.play("lose"); Snd.level(0); Snd.dim(0); S.npc.pose("sit", "flat"); S.me.pose("worry", "worry"); cam("two");
    card(`<h3>時間到了</h3><p>差一點就聽懂了。${S.got.length < 3 ? "會發抖的泡泡才是真心話，要按住聽完。" : { whisper: "看到驚嘆號就先放開。", form: "等筆尖進到金色格子再點。", sort: "跟會員身分有關的才留下。", serve: "照單子由左到右點。", quiet: "通知要在圈圈走完前點掉。", walk: "等圈圈合起來再踩。" }[S.L.last]}</p>`, [["再試一次", () => again(S.id), "go"], ["輕鬆模式（時間不會倒數）", () => { const id = S.id; again(id); S.easy = true; }], ["先離開", G.trial ? () => { clean(); picker(); } : quit]]);
  }
  function again(id) { clean(); start(id); }
  function finale() {   // 試玩版結尾：用原本的配音收尾
    $(".pz-card").classList.remove("on"); S.ph = "fin"; S.t = 0; cam("win"); S.me.pose("listen", "glad"); say(S.me, "你們……都還在喔。", 3, 330); G.voice("story-b04b-hero.mp3", "hero", () => {
      if (!S) return; const a = S.ally || S.npc; a.pose("talk", "glad"); say(a, "在啊。委託書我填好了，你的呢？", 7, 520); G.voice("story-b04b-an2.mp3", "an"); });
    setTimeout(() => { if (!S || S.ph !== "fin") return; $(".pz-say").className = "pz-say"; S.sayT = 0; card(`<div class="six">${ORDER.map(face).join("")}</div><h3>六位都在你這邊了</h3><p>1／10，大家一起去。</p>`, [["再選一位玩", () => { clean(); picker(); }, "go"], ["回標題", () => { clean(); quit(); }]]); }, 9500);
  }
  /* ---- 選人（從首頁的小遊戲進來） ---- */
  const keepTrial = () => { try { localStorage.setItem("wg-persuade", JSON.stringify(played)); } catch (e) {} };
  function picker() {
    root.classList.add("on"); document.body.classList.add("pz-on"); window.WGOpen?.title(); $(".pz-top").style.display = "none";
    card(`<h3>說服同事</h3><p>每說服一位，就多一個隊友能力。</p><div class="pk">${ORDER.map((k) => `<button data-k="${k}" class="${played[k] ? "on" : ""}">${face(k)}<b>${LEVELS[k].name}</b><span>${ABILITY[k].n}</span>${played[k] ? `<i>${played[k]}</i>` : ""}</button>`).join("")}</div>`, [["回標題", quit]], "pick");
    root.querySelectorAll(".pk button").forEach((b) => { b.onclick = () => { $(".pz-card").classList.remove("on"); if (!start(b.dataset.k)) { picker(); } }; });
  }
  function clean() {
    if (!S) return; Snd.dim(0); G.stopVoice(); S.extra.forEach((o) => { G.scene.remove(o); o.traverse((q) => q.skeleton && q.skeleton.dispose()); }); if (S.L.set !== "cafe") S.room.visible = false; S.hid.forEach((o) => { o.visible = true; }); window.WGToy.tint();
    $(".pz-bubs").innerHTML = ""; $(".pz-act").innerHTML = ""; $(".pz-card").className = "pz-card"; $(".pz-say").className = "pz-say"; $(".pz-eye").className = "pz-eye"; $(".pz-combo").className = "pz-combo"; $(".pz-low").classList.remove("play"); tip("");
    S = null; const U = window.WGToy.U; U.uCool.value = 0; U.uR.value = 999; U.uGlow.value = 0;
  }
  function quit() {
    const id = S && S.id, tr = G.trial; clean(); Snd.stop(); $(".pz-card").className = "pz-card"; root.classList.remove("on"); document.body.classList.remove("pz-on"); G.modalOpen = false; S0 = null;
    if (tr) { window.WGOpen?.stop(true); return G.leaveTrial(); } if (!id) return; const a = G.NPC_APPROACH[id]; G.player.pos.set(a[0], 0, a[1]); G.camReset(); G.refreshHud();
  }
  const LIVE = ["listen", "answer", "whisper", "form", "sort", "serve", "quiet", "walk"];
  function useItem(k) {
    if (!S || !stock()[k] || !LIVE.includes(S.ph)) return; if (k === "onigiri" && !S.bubs.some((b) => b.k === "s")) { tip("現在沒有場面話可以撥"); return; } if (k === "egg" && ["answer", "whisper", "sort", "serve"].includes(S.ph)) { tip("這一段沒有東西可以放慢"); return; }
    stock()[k]--; Snd.play("ok"); G.oneshot("clink", .5); buzz(20);
    if (k === "coffee") plus(8); else if (k === "tea") { S.shield = true; tip("🧋 下一次說錯話不扣時間", "good"); } else if (k === "egg") { S.slow = 6; tip("🥚 慢慢來，6 秒", "good"); if (S.ph === "form") S.fv *= .6; } else { S.bubs.filter((b) => b.k === "s").forEach((b, i) => setTimeout(() => S && !b.dead && pop(b, true), i * 90)); if (S.wait === 1) { S.wait = 2; S.spawn = .5; } tip("🍙 嘴巴塞滿，沒空講場面話", "good"); }
    hud();
  }

  /* ---- 每一格 ---- */
  function update(dt, t) {
    if (!G) return; if (!window.WGOpen?.active) FX.update(dt, t); Hud.tick(dt); if (!S) return; S.t += dt; Snd.tick();
    window.WGToy.U.uLr.value = 3.6; window.WGToy.U.uN.value = 0; const U = window.WGToy.U, x = S.L.seat[0], z = S.L.seat[1] + S.oz; cam(S.ck); if (S.sky) G.scene.background = S.sky; U.uC.value.set(x, 0, z + .4); U.uCool.value += ((S.ph === "win" || S.ph === "fin" ? .85 : .8) - U.uCool.value) * Math.min(1, dt * 2.5);
    S.R += (S.Rto - S.R) * (1 - Math.exp(-dt * (S.ph === "win" ? 1.5 : 3))); U.uR.value = S.R; U.uGlow.value += ((S.ph === "win" || S.ph === "fin" ? 0 : .22) - U.uGlow.value) * Math.min(1, dt * 1.3);
    S.solo();
    // 鏡頭
    const k = 1 - Math.exp(-dt * 4.2), sh = S.shake = Math.max(0, S.shake - dt * .28); S.cam.p.lerp(S.want[0], k); S.cam.l.lerp(S.want[1], k); G.camera.position.copy(S.cam.p); if (sh && !G.settings.reduceMotion) G.camera.position.add(v3().set(rnd(-sh, sh), rnd(-sh, sh), 0)); G.camera.lookAt(S.cam.l); G.camera.updateMatrixWorld();
    S.me.toy.root.visible = ["win", "fin", "walk"].includes(S.ph) || (S.ph === "between" && S.L.last === "walk" && S.n > 0); S.npc.look = S.ph === "listen" ? Math.sin(t * .7) * .3 : 0; S.npc.update(dt, t); S.me.update(dt, t); if (S.ally) S.ally.update(dt, t);
    const live = LIVE.includes(S.ph);
    if (live && !S.wait && !S.easy) { S.time -= dt; if (S.time < 10 && Math.ceil(S.time) !== S.beep) { S.beep = Math.ceil(S.time); Snd.play("tick"); } if (S.time <= 0) { S.time = 0; lose(); } }
    $(".pz-time u").style.transform = `scaleX(${S.time / S.max})`; $(".pz-time b").textContent = S.easy ? "輕鬆" : Math.ceil(S.time); $(".pz-time").classList.toggle("low", live && !S.easy && S.time < 10);
    if (S.slow > 0) S.slow -= dt;
    if (S.ph === "listen") {
      const sp = S.slow > 0 ? .4 : 1; S.spawn -= dt * sp;
      if (S.wait === 1) { if (!S.bubs.length && S.spawn < 0) spawn(); } else if (S.wait === 2) { if (S.spawn < 0) { S.wait = 3; spawn(); tip("會發抖的是真心話——按住，聽完", "hand"); } } else if (!S.wait && S.spawn < 0 && S.bubs.length < TUNE.max) { spawn(); S.spawn = TUNE.spawn * mod("spawn") * rnd(.8, 1.25) * (1 - S.got.length * .09); }
      const [mx, my] = screen(S.npc, .22);
      for (const b of S.bubs.slice()) {
        b.a += dt * (b.down ? 0 : sp); const s = SLOT[b.s], q = Math.min(1, b.a / .5), e = 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2), tx = s[0] / 100 * innerWidth, ty = s[1] / 100 * innerHeight;
        const trem = b.k === "t" && !b.down ? Math.sin(t * 42) * 2.2 : b.k === "c" && Math.sin(t * 2.2 + b.ph) > .55 ? Math.sin(t * 40) * 1.6 : 0;
        b.e.style.transform = `translate(${mx + (tx - mx) * e + Math.sin(t * 1.3 + b.ph) * 5 + trem}px,${my + (ty - my) * e + Math.cos(t * 1.1 + b.ph) * 5}px) translate(-50%,-50%) scale(${Math.max(.05, e)})`; b.e.style.opacity = b.life - b.a < .8 && !S.wait ? .3 + (b.life - b.a) : 1;
        if (b.down) { b.h += dt; b.e.style.setProperty("--h", Math.min(1, b.h / TUNE.hold)); if ((b.h * 14 | 0) !== b.hh) { b.hh = b.h * 14 | 0; Snd.play("charge", b.h / TUNE.hold); } if (b.h >= TUNE.hold) { b.down = false; caught(b); } }
        else if (b.a > b.life && !S.wait) { if (b.k === "s") { kill(b, "fade"); } else { kill(b, "scare"); S.truth.push(b.d); if (!S.easy) plus(-TUNE.missTruth); hit(false); Snd.play("bad"); tip("漏掉一句真心話，她等等會再說"); S.cover.length || (S.cover = shuffle(S.L.cover)); } }
      }
    } else if (S.ph === "whisper") watch(dt, t);
    else if (S.ph === "quiet") quietTick(dt); else if (S.ph === "walk") walkTick(dt); else if (S.ph === "between" && S.n > 0) stride(dt);
    else if (S.ph === "form") { S.fx += dt * S.fv; const m = S.fx % 2; S.pen = m < 1 ? m : 2 - m; $(".tr u").style.left = S.pen * 100 + "%"; }
    if (S.sayT > 0) { S.sayT -= dt; const p = screen(S.sayA, S.ph === "win" || S.ph === "fin" ? 1.05 : .72), e = $(".pz-say"), w = e.offsetWidth / 2 + 10; e.style.transform = `translate(${clamp(p[0], w, innerWidth - w)}px,${Math.max(150, p[1])}px) translate(-50%,-100%)`; if (S.sayT <= 0) e.classList.remove("go"); }
  }

  /* ================= 頭像（直接拍 3D 模型） ================= */
  const Face = {
    url: {},
    more(l) { this.shoot(l.filter((k) => window.WGToy.glb[k]).map((k) => [k, "#ffe2b8"])); },
    shoot(list) {
      const R = G.renderer, sz = R.getSize(new T.Vector2()), pr = R.getPixelRatio(), sh = R.shadowMap.enabled; R.shadowMap.enabled = false; R.setPixelRatio(1); R.setSize(176, 176, false);
      const c = new T.PerspectiveCamera(24, 1, .1, 20), U = window.WGToy.U, r0 = U.uR.value; U.uR.value = 999;
      for (const [k, col] of list || [["hero", "#ffd76a"], ["heroN", "#33478f"], ["an", "#ffc2cc"], ["hao", "#a9dff0"], ["mei", "#ffe08a"], ["lin", "#d8c9ff"], ["zhe", "#bfe8cf"], ["wu", "#ffd2a8"]]) {
        const s = new T.Scene(); s.background = new T.Color(col); s.add(new T.HemisphereLight("#ffffff", "#ffcf9a", 2.2)); const l = new T.DirectionalLight("#fff0d2", 2.2); l.position.set(2, 3, 4); s.add(l);
        const y = window.WGToy.make(k === "heroN" ? "hero" : k); if (k === "heroN") { s.children.forEach((o) => { if (o.isLight) o.intensity *= .62; }); } y.root.rotation.y = -.2; y.setFace("glad"); s.add(y.root); c.position.set(0, 1.5, 3.1); c.lookAt(0, 1.4, 0); R.render(s, c); Face.url[k] = R.domElement.toDataURL("image/jpeg", .85);
      }
      U.uR.value = r0; R.shadowMap.enabled = sh; R.setPixelRatio(pr); R.setSize(sz.x, sz.y);
    }
  };

  /* ================= 走路時的介面：目標、隊友、道具 ================= */
  const Hud = {
    t: 0,
    build() {
      const h = document.createElement("div"); h.id = "wg-hud";
      h.innerHTML = `<div class="r1"><button id="wg-goal"><small>現在的目標</small><b></b><em></em></button><button id="wg-menu" aria-label="選單"><i></i><i></i><i></i><u></u></button></div>
        <div id="wg-team"></div><div id="wg-sheet"></div>`;
      document.querySelector("#hud").prepend(h); const it = document.createElement("div"); it.id = "wg-items"; h.append(it);
      h.querySelector("#wg-goal").onclick = () => { if (G.state.completed && !G.nextColleague()) G.walkTo(34, 3.4, "spot:lightUp"); else G.hintToObjective(); }; h.querySelector("#wg-menu").onclick = () => h.classList.toggle("open");
      const sh = h.querySelector("#wg-sheet"); for (const [id, n] of [["btn-quests", "任務"], ["btn-phone", "手機"], ["btn-bag", "背包"], ["minimap-btn", "地圖"], ["btn-ach", "成就"], ["btn-pause", "設定"]]) { const b = document.createElement("button"); b.textContent = n; b.dataset.k = id; b.onclick = () => { h.classList.remove("open"); document.getElementById(id).click(); }; sh.append(b); }
      this.h = h; document.body.classList.add("wg-ui");
    },
    tick(dt) {
      if ((this.t -= dt) > 0 || !this.h || !G.playing || S) return; this.t = .5; const st = G.currentStep(), h = this.h, g = h.querySelector("#wg-goal"), own = G.persuadedIds(), done = G.state.completed;
      let txt, em; const nx = done && G.nextColleague();
      if (st) { const q = G.TARGETS[st.target], d = q ? Math.round(Math.hypot(q.pos.x - G.player.pos.x, q.pos.z - G.player.pos.z)) : 0; txt = st.objective; em = `${d} 公尺・點這裡自動走過去`; }
      else if (nx) { txt = `說服${G.NPCS.find((n) => n.id === nx).name}，拿到「${ABILITY[nx].n}」`; em = "點這裡自動走過去"; } else { txt = "六位都到齊了，到廣場舉起手機燈"; em = "點這裡自動走過去"; }
      const m = G.mobilizeCount(), key = txt + em + m + own.join() + JSON.stringify(G.state.items); if (key === this.key) return; this.key = key;
      g.querySelector("b").textContent = txt; g.querySelector("em").textContent = em; g.style.setProperty("--m", m / G.MOBILIZE_GOAL);
      h.querySelector("#wg-team").innerHTML = `<span class="m"><b>${m.toLocaleString()}</b> / ${G.MOBILIZE_GOAL.toLocaleString()} 人</span>` + Object.keys(ABILITY).map((k) => `<button data-k="${k}" class="${own.includes(k) ? "on" : ""}">${face(k)}</button>`).join("");
      h.querySelectorAll("#wg-team button").forEach((b) => { b.onclick = () => { const k = b.dataset.k, n = G.NPCS.find((q) => q.id === k).name; G.toast(own.includes(k) ? `${n}在你這邊：${ABILITY[k].d}` : `還沒說服${n}。說服後得到「${ABILITY[k].n}」：${ABILITY[k].d}`, 3600); }; });
      const I = h.querySelector("#wg-items"), have = Object.keys(ITEMS).filter((k) => G.state.items[k] > 0); I.innerHTML = have.map((k) => `<button data-k="${k}">${ITEMS[k].e}<i>${G.state.items[k]}</i></button>`).join(""); I.querySelectorAll("button").forEach((b) => { b.onclick = () => G.toast(`${ITEMS[b.dataset.k].n}：說服同事時用，${ITEMS[b.dataset.k].d}`, 3000); });
      h.querySelector("#wg-menu u").className = [...document.querySelectorAll("#hud-buttons .tile-dot.show")].length ? "on" : "";
    }
  };

  window.WGPlay = {
    get active() { return !!S; }, start, update, LEVELS, ABILITY, ORDER, picker, now: clockNow, Snd, FX, Actor, get Face() { return Face; }, ITEMS, TUNE, get S() { return S; }, quit,
    init(g) {
      G = g; T = g.three; root = document.createElement("div"); root.id = "pz"; root.innerHTML = HTML; document.getElementById("app").append(root); FX.init(); Hud.build();
      $(".pz-items").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) useItem(b.dataset.i); }); $(".pz-x").onclick = quit;
      const b = document.getElementById("btn-trial"); if (!window.WGToy) return;
      window.WGToy.ready.then(() => window.WGToy.roomReady).then(() => window.WGToy.setsReady).then(() => { Face.shoot(); if (b) { b.disabled = false; b.querySelector("em").textContent = "開始"; } }).catch(() => { if (b) b.querySelector("em").textContent = "模型載入失敗，請重新整理"; });
      try { played = JSON.parse(localStorage.getItem("wg-persuade") || "{}"); } catch (e) {}
      const mg = document.getElementById("mini-games"), mb = document.getElementById("btn-mini"); if (mb) { const tog = (v) => { mg.classList.toggle("on", v); mb.setAttribute("aria-expanded", v); }; mb.onclick = () => tog(true); document.getElementById("btn-mini-close").onclick = () => tog(false); }
      if (b) b.onclick = () => { S0 = null; mg && mg.classList.remove("on"); G.enterTrial(); picker(); };
    }
  };
})();
