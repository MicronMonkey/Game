/* 音效與音樂：全部即時合成，不需要下載音檔 */
(function () {
  let ac, master, music, muted = false, timer = null, step = 0, next = 0, fast = false;
  try { muted = localStorage.getItem('findChairman.mute') === '1'; } catch (e) {}
  function init() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C(); const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination);
      master = ac.createGain(); master.gain.value = muted ? 0 : .8; master.connect(comp);
      music = ac.createGain(); music.gain.value = .3; music.connect(master);
    }
    if (ac.state !== 'running') ac.resume();
  }
  function tone(f0, f1, d, o = {}) {
    if (!ac) return; const t = (o.at || ac.currentTime) + (o.dl || 0), os = ac.createOscillator(), g = ac.createGain();
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(f0, t); if (f1 !== f0) os.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
    const v = o.v || .2; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.a || .006)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    os.connect(g); g.connect(o.out || master); os.start(t); os.stop(t + d + .02);
  }
  let nb;
  function noise(d, f0, f1, o = {}) {
    if (!ac) return; if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const a = nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const t = (o.at || ac.currentTime) + (o.dl || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true;
    f.type = o.type || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.v || .2, t + (o.a || .01)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(f); f.connect(g); g.connect(o.out || master); s.start(t); s.stop(t + d + .02);
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  const SFX = {
    tap() { tone(520, 780, .07, { v: .12 }); },
    boing() { tone(190, 520, .13, { type: 'triangle', v: .3 }); tone(520, 230, .2, { type: 'triangle', v: .2, dl: .12 }); },
    pop() { tone(300, 1100, .09, { v: .3 }); noise(.05, 2500, 900, { v: .12 }); },
    thud() { tone(170, 55, .18, { v: .5 }); noise(.08, 500, 150, { v: .2, type: 'lowpass' }); },
    rustle() { for (let i = 0; i < 4; i++) noise(.08, 3500 + i * 500, 2200, { v: .16, dl: i * .055, q: .7 }); },
    clank() { tone(1250, 900, .12, { type: 'square', v: .05 }); tone(330, 120, .16, { v: .3, dl: .16 }); tone(1500, 1100, .1, { type: 'square', v: .04, dl: .2 }); },
    knock() { for (let i = 0; i < 3; i++) { tone(230, 120, .07, { v: .4, dl: i * .1 }); noise(.03, 900, 400, { v: .15, dl: i * .1 }); } },
    horn() { tone(415, 415, .13, { type: 'square', v: .07 }); tone(523, 523, .13, { type: 'square', v: .07 }); tone(415, 415, .2, { type: 'square', v: .07, dl: .17 }); tone(523, 523, .2, { type: 'square', v: .07, dl: .17 }); },
    meow() { tone(620, 980, .16, { type: 'sawtooth', v: .07, a: .04 }); tone(980, 520, .3, { type: 'sawtooth', v: .07, dl: .15, a: .02 }); },
    gotcha() { noise(.3, 300, 5000, { v: .16 }); [67, 72, 76, 79, 84].forEach((n, i) => { tone(N(n), N(n), .28, { type: 'triangle', v: .24, dl: i * .065 }); tone(N(n + 12), N(n + 12), .2, { v: .08, dl: i * .065 }); }); tone(110, 45, .35, { v: .5 }); },
    whoosh() { noise(.55, 400, 4200, { v: .3, q: .8 }); tone(260, 1700, .5, { v: .14 }); },
    poof() { noise(.35, 1500, 200, { v: .4, type: 'lowpass' }); tone(420, 90, .22, { v: .2 }); },
    slip() { tone(1300, 260, .42, { type: 'triangle', v: .22 }); tone(150, 60, .2, { v: .45, dl: .4 }); },
    sneeze() { noise(.2, 700, 1600, { v: .1 }); noise(.22, 4500, 900, { v: .5, dl: .26 }); tone(480, 170, .2, { type: 'sawtooth', v: .12, dl: .26 }); },
    swat() { tone(700, 180, .09, { type: 'square', v: .09 }); noise(.07, 2600, 700, { v: .3 }); },
    ding() { [79, 84, 91].forEach((n, i) => tone(N(n), N(n), .3, { v: .22, dl: i * .07 })); },
    buzz() { tone(150, 120, .16, { type: 'sawtooth', v: .13 }); tone(150, 105, .24, { type: 'sawtooth', v: .13, dl: .18 }); },
    blast() { noise(.7, 200, 5200, { v: .45, q: .6 }); tone(90, 40, .5, { v: .6 }); tone(300, 2400, .8, { type: 'triangle', v: .2 }); },
    ting() { for (const n of [96, 103]) tone(N(n), N(n), .9, { v: .2, dl: .1 }); },
    rain() { for (let i = 0; i < 9; i++) noise(1.1, 5200, 4200, { v: .09, dl: i * .8, a: .3, q: .4 }); tone(70, 40, .9, { v: .4, dl: .2 }); },
    off() { tone(420, 60, .5, { type: 'sawtooth', v: .16 }); noise(.05, 3000, 900, { v: .3 }); },
    bell() { for (let i = 0; i < 8; i++) tone(i % 2 ? 1568 : 1319, i % 2 ? 1568 : 1319, .1, { type: 'square', v: .05, dl: i * .09 }); },
    mail() { [88, 83, 88].forEach((n, i) => tone(N(n), N(n), .13, { type: 'triangle', v: .22, dl: i * .1 })); noise(.2, 3000, 800, { v: .2 }); },
    beep() { [81, 81, 88].forEach((n, i) => tone(N(n), N(n), .08, { type: 'square', v: .06, dl: i * .11 })); },
    drum() { tone(160, 50, .3, { v: .6 }); noise(.1, 900, 200, { v: .25, type: 'lowpass' }); tone(200, 70, .2, { v: .4, dl: .2 }); },
    tick() { tone(1100, 1100, .04, { type: 'square', v: .05 }); },
    lose() { [64, 63, 62, 61].forEach((n, i) => tone(N(n - 7), N(n - 7.4), i === 3 ? .8 : .26, { type: 'sawtooth', v: .12, dl: i * .28 })); },
    win() { [60, 64, 67, 72, 67, 72, 76].forEach((n, i) => { for (const u of [0, 7]) tone(N(n + u), N(n + u), i === 6 ? 1 : .2, { type: 'triangle', v: .17, dl: i * .13 }); }); for (let i = 0; i < 12; i++) noise(.15, 1200 + i * 100, 700, { v: .1, dl: .8 + i * .09 }); }
  };
  // 嘰哩咕嚕的說話聲
  function talk(pitch, n) { if (!ac) return; for (let i = 0; i < Math.min(n, 9); i++) { const f = pitch * (1 + (Math.random() - .45) * .35); tone(f, f * (.85 + Math.random() * .35), .075, { type: i % 2 ? 'triangle' : 'square', v: i % 2 ? .13 : .045, dl: i * .07 }); } }
  // 背景音樂：撥弦小偵探進行曲
  const BASS = [48, 55, 48, 55, 45, 52, 45, 52, 50, 57, 50, 57, 43, 50, 43, 47];
  const MEL = [76, 0, 72, 74, 76, 0, 79, 0, 72, 0, 69, 71, 72, 0, 76, 0, 77, 0, 74, 76, 77, 81, 79, 77, 74, 71, 0, 67, 71, 74, 0, 0];
  const CH = [[60, 64, 67], [57, 60, 64], [57, 62, 65], [55, 59, 65]];
  function sched() {
    if (!ac || ac.state !== 'running') return; const s8 = fast ? .145 : .19;
    if (next < ac.currentTime) next = ac.currentTime + .05;
    while (next < ac.currentTime + .25) {
      const s = step % 32, bar = s >> 3, at = next, rep = (step >> 5) % 4;
      if (s % 2 === 0) tone(N(BASS[s >> 1]), N(BASS[s >> 1]), .24, { type: 'triangle', v: .5, at, out: music });
      if (s % 4 === 2) CH[bar].forEach(n => tone(N(n), N(n), .1, { type: 'triangle', v: .14, at, out: music }));
      const m = MEL[s]; if (m && rep !== 3) { tone(N(m), N(m), .2, { v: .32, at, out: music }); tone(N(m + 12), N(m + 12), .09, { type: 'triangle', v: .09, at, out: music }); }
      else if (rep === 3 && s % 3 === 0) tone(N(CH[bar][s % 3] + 24), N(CH[bar][s % 3] + 24), .15, { v: .2, at, out: music });
      noise(.03, 8000, 6000, { v: s % 2 ? .1 : .05, at, out: music }); if (s % 8 === 4) noise(.09, 1900, 900, { v: .22, at, out: music });
      next += s8 * (s % 2 ? .88 : 1.12); step++;
    }
  }
  window.Sound = {
    init, combo(n) { if (ac && !muted) { const q = [0, 2, 4, 7, 9][n % 5] + 12 * (n / 5 | 0); tone(N(72 + q), N(72 + q), .16, { type: 'triangle', v: .3 }); tone(N(84 + q), N(84 + q), .1, { v: .12 }); } }, play(n) { if (ac && !muted && SFX[n]) SFX[n](); }, talk(p, n) { if (!muted) talk(p, n); },
    start() { init(); if (!timer) timer = setInterval(sched, 60); }, stop() { clearInterval(timer); timer = null; }, fast(v) { fast = v; },
    duck(v) { if (music) music.gain.setTargetAtTime(v ? .08 : .3, ac.currentTime, .08); },
    get muted() { return muted; }, toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .8; try { localStorage.setItem('findChairman.mute', muted ? '1' : '0'); } catch (e) {} return muted; },
    pause() { if (ac) ac.suspend(); }, resume() { if (ac) ac.resume(); }
  };
})();
