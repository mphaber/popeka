// Popeka! • Original procedural score, tactile effects and optional haptics.
(function () {
  'use strict';
  function ambient() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'ambient';
    } catch (_) {}
  }
  ambient();

  const prefs = {sfx: true, music: true, haptics: true};
  let supported = false;
  try { supported = typeof navigator.vibrate === 'function'; } catch (_) {}
  const sources = {sfx: new Set(), music: new Set()};
  const samples = new Map();
  let configured = false, ctx, interacted = false, away = false, unlocked = false;
  let world = 0, timer = null, step = 0, next = 0, pending = [], resuming = 0, lastPulse = 0;
  const visible = () => !away && !document.hidden;
  const enabled = () => interacted && visible() && (prefs.music || prefs.sfx);
  function vibrate(ms) {
    if (!supported || !interacted) return;
    const now = Date.now();
    if (ms && (!prefs.haptics || !visible() || now - lastPulse < 48)) return;
    if (!ms && !lastPulse) return;
    try { navigator.vibrate(ms); } catch (_) {}
    lastPulse = ms ? now : 0;
  }
  function silence(channel) {
    if (channel === 'music') {
      clearTimeout(timer);
      timer = null;
      next = 0;
    } else pending = [];
    for (const src of sources[channel]) {
      try { src.stop(); } catch (_) {}
      try { src.disconnect(); } catch (_) {}
    }
    sources[channel].clear();
  }
  function quiet() {
    silence('music');
    silence('sfx');
    vibrate(0);
  }
  function ready(c) {
    if (ctx !== c || !enabled() || c.state !== 'running') return;
    unlocked = true;
    if (prefs.music && timer === null) score();
    const queued = pending;
    pending = [];
    for (const item of queued) if (Date.now() - item.at < 160 && prefs.sfx) item.fn();
  }
  function wake(gesture) {
    ambient();
    if (!enabled()) return;
    try {
      if (!ctx || ctx.state === 'closed') {
        if (!gesture) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        silence('music');
        silence('sfx');
        samples.clear();
        unlocked = false;
        ambient();
        const fresh = new AC();
        ctx = fresh;
        fresh.onstatechange = function () {
          if (fresh !== ctx) return;
          if (fresh.state === 'running') ready(fresh);
          else {
            unlocked = false;
            quiet();
          }
        };
      }
      const c = ctx;
      // A first tap can reach an already running context. Also unlock on Safari.
      if (gesture && (!unlocked || c.state !== 'running')) {
        try {
          const prime = c.createBufferSource();
          prime.buffer = c.createBuffer(1, 1, c.sampleRate);
          prime.connect(c.destination);
          prime.onended = () => prime.disconnect();
          ambient();
          prime.start(0);
        } catch (_) {}
      }
      if (c.state === 'running') {
        ready(c);
      } else if (gesture || Date.now() - resuming > 450) {
        // Gestures may always retry, even after a failed or hung resume promise.
        resuming = Date.now();
        ambient();
        Promise.resolve(c.resume()).then(() => ready(c)).catch(() => {});
      }
    } catch (_) {} // No audio device, or a transient creation/resume failure.
  }
  function tap(event) {
    ambient();
    if (!configured || event?.isTrusted === false) return;
    interacted = true;
    wake(true);
  }
  for (const name of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown']) {
    window.addEventListener(name, tap, {capture: true, passive: true});
  }
  window.addEventListener('pagehide', () => { away = true; quiet(); });
  window.addEventListener('pageshow', () => { away = false; wake(false); });
  document.addEventListener('visibilitychange', () => visible() ? wake(false) : quiet());

  // Short, reusable mono samples synthesized on demand. Pitch and pan vary per play.
  const sin = t => Math.sin(t * Math.PI * 2);
  const rise = (t, d) => 1 - Math.exp(-t / d);
  const tail = (t, d) => Math.exp(-t / d);
  const secs = {press:.19, drop:.13, thud:.41, slide:.24, glass:2.35, wood:1.22,
    piano:2.48, bell:3.1, space:4.6, bass:4, drum:.59, shaker:.095};
  const prepared = new Map();
  function synth(name) {
    const rate = ({bass:8000, space:8000, glass:12000, bell:12000, piano:12000, wood:16000})[name] || 24000;
    const len = Math.ceil(secs[name] * rate), wave = new Float32Array(len);
    let seed = 1061, prev = 0, low = 0;
    for (let i = 0; i < len; i++) {
      const t = i / rate, p = 440 * t, noise = (seed = Math.imul(seed, 16807) | 0) / 2147483648;
      const hiss = noise - prev;
      prev = noise;
      low += .22 * (noise - low);
      let v = 0;
      if (name === 'drop') {
        const q = 516*t - 2.76*rise(t,.01) + .21*rise(t,.0009);
        v = rise(t,.00068)*tail(t,.023)*(sin(q) + .23*sin(2.02*q)*tail(t,.012))
          + (.19*noise + .42*low)*tail(t,.0035);
      } else if (name === 'thud' || name === 'drum') {
        const q = 94*t + 1.45*rise(t,.012);
        v = rise(t,.0014)*tail(t,name === 'drum' ? .096 : .061)*
          (sin(q)+.35*sin(2*q+.08)+.17*sin(3*q)*tail(t,.024));
      } else if (name === 'press') {
        const q = 114*t+.78*rise(t,.004);
        v = rise(t,.0005)*tail(t,.021)*(sin(q)+.41*sin(313*t)+.33*low)
          + .24*tail(t,.003)*noise + .18*sin(160*t-150*t*t+1200*t*t*t)*sin(t/.38)**2;
      } else if (name === 'slide') {
        v = sin(t/.48)**2*(.8*low+.12*noise+.21*sin(395*t-530*t*t));
      } else if (name === 'shaker') {
        v = hiss*tail(t,.016)*rise(t,.001);
      } else if (name === 'bass' || name === 'space') {
        const q = (name === 'bass' ? 147 : 440)*t + .014*sin(.32*t);
        v = rise(t,name === 'bass' ? .18 : .31)*tail(t,1.67)*
          (.68*sin(q)+.32*sin(q*1.003)+.19*sin(2*q)+.071*sin(3*q+.3));
      } else if (name === 'wood') {
        v = rise(t,.0018)*tail(t,.17)*(sin(p)+.32*sin(3.98*p)*tail(t,.042)+.12*low*tail(t,.013));
      } else if (name === 'piano') {
        v = rise(t,.003)*tail(t,.52)*(.7*sin(p)+.3*sin(1.0019*p)+
          tail(t,.23)*(.47*sin(2.003*p)+.24*sin(3.008*p)+.11*sin(4.017*p))+.19*low*tail(t,.012));
      } else {
        const q = p+.053*rise(t,.019)+.009*sin(4*t);
        v = rise(t,.0022)*tail(t,name === 'bell' ? .58 : .39)*
          (sin(q)+.18*sin(1.003*q)+.28*sin(2.003*q)*tail(t,.32)
            + .11*sin(3.01*q)*tail(t,.17)+.06*sin(4.096*q)*tail(t,.09));
        if (name === 'bell') v += .31*rise(t,.003)*tail(t,.29)*sin(2.76*q);
      }
      wave[i] = v * Math.min(1, (len-1-i)/Math.min(len*.14, rate*.125));
    }
    return {wave,rate};
  }
  // Precompute one waveform at a time on spare frames, without opening an audio device.
  const warmList = ['press','drop','thud','slide','wood','bass','space','glass','piano','bell','drum','shaker'];
  function warm() {
    if ((!prefs.sfx && !prefs.music) || !warmList.length) return;
    const name = warmList.shift();
    if (!samples.has(name)) prepared.set(name,synth(name));
    if (warmList.length) {
      if (window.requestIdleCallback) window.requestIdleCallback(warm);
      else if (window.requestAnimationFrame) window.requestAnimationFrame(warm);
    }
  }
  if (window.requestAnimationFrame) window.requestAnimationFrame(warm);
  function sample(name) {
    if (samples.has(name)) return samples.get(name);
    const {wave,rate} = prepared.get(name) || synth(name);
    const buf = ctx.createBuffer(1, wave.length, rate);
    buf.getChannelData(0).set(wave);
    samples.set(name, buf);
    prepared.delete(name);
    return buf;
  }
  function play(channel, name, delay, rate, amplitude, pan = 0) {
    if (!enabled() || !prefs[channel] || !ctx || ctx.state !== 'running') return;
    try {
      const src = ctx.createBufferSource(), level = ctx.createGain();
      src.buffer = sample(name);
      src.playbackRate.value = rate;
      level.gain.value = 1.18 * amplitude;
      src.connect(level);
      let out = level;
      if (pan && ctx.createStereoPanner) {
        out = ctx.createStereoPanner();
        out.pan.value = pan;
        level.connect(out);
      }
      out.connect(ctx.destination);
      src.onended = () => {
        sources[channel].delete(src);
        src.disconnect();
        level.disconnect();
        if (out !== level) out.disconnect();
      };
      ambient();
      src.start(ctx.currentTime + Math.max(delay, 0));
      sources[channel].add(src);
    } catch (_) {}
  }
  function effect(fn) {
    if (!enabled() || !prefs.sfx) return;
    if (ctx && ctx.state === 'running') fn();
    else if (ctx && ctx.state !== 'closed') {
      pending = pending.slice(-3);
      pending.push({at: Date.now(), fn});
      wake(false);
    }
  }
  // Tempo, transposition, lead, reply, melody in D. Zero is a rest.
  const songs = [
    [.425, 0, 'wood', 'glass', [74,0,81,0,78,76,0,0,71,0,74,78,0,0,0,0]],
    [.495, 5, 'piano', 'piano', [66,69,0,74,0,71,0,0,69,0,66,0,62,64,0,0]],
    [.322, 3, 'wood', 'wood', [74,0,0,78,0,81,76,0,0,71,0,69,0,0,0,0]],
    [.54, 1, 'bell', 'glass', [69,0,0,0,76,0,0,74,0,0,66,0,0,71,0,0]],
    [.60, -5, 'space', 'glass', [81,0,0,0,0,88,0,0,90,0,0,0,86,0,0,0]]
  ];
  const chords = [[50,57,64],[43,57,62],[45,57,64],[50,57,66],
    [47,54,62],[43,57,64],[45,57,62],[50,57,64]];
  const ratio = note => 2 ** ((note + songs[world][1] - 69) / 12);
  function score() {
    timer = null;
    if (!enabled() || !prefs.music || !ctx || ctx.state !== 'running') return;
    ambient();
    const [beat,,a,b,melody] = songs[world];
    if (!next || next < ctx.currentTime - .07) next = ctx.currentTime + .115;
    while (next - ctx.currentTime < .21) {
      const when = Math.max(0,next-ctx.currentTime), pos = step%8;
      const bar = Math.floor(step/8)%8, chord = chords[bar];
      if (!pos) {
        play('music','bass',when,ratio(chord[0])*440/147,world===4 ? .066 : .043);
        play('music',world===1 ? 'piano' : 'space',when+.03,ratio(chord[2]),.030,.3);
      }
      if (pos === 3 || (world === 1 && pos === 5)) {
        play('music',world===4 ? 'space' : a,when,ratio(chord[1]+(world===1 ? 0 : 12)),.032,-.3);
      }
      const m = melody[step%16];
      if (m && (step<16 || step%16===0 || Math.random()>.19)) {
        const pitch = bar>3 && pos===0 ? chord[2]+12 : m;
        const voice = step%16===0 || pos%3 ? a : b;
        play('music',voice,when,ratio(pitch),voice==='wood' ? .058 : .039,.32*sin(step*.264));
      }
      if (world===2) {
        if (pos===0 || pos===5) play('music','drum',when,pos ? 1.54 : 1.18,.060);
        if (pos===2 || pos===6 || pos===7) play('music','shaker',when,1,.021,.26);
      }
      next += beat;
      step = (step+1)%128;
    }
    timer = setTimeout(score,135);
  }
  const fx = (name,d,r,a,p) => play('sfx',name,d,r,a,p);
  function chime(notes,interval,amp,at=0) {
    notes.forEach((m,i) => {
      const d = at + interval*i, p = .27*sin(.39+i*.58);
      fx('glass',d,ratio(m),amp,p);
      fx(i===notes.length-1 ? 'space' : 'wood',d+.016,ratio(m-12),amp*.43,-p);
    });
  }
  function press(n=2) {
    if (n>1) vibrate(n>=10 ? 8 : 5);
    effect(() => fx('press',0,n>8 ? .9 : 1.2,n>1 ? .192 : .098));
  }
  function pop(n,durationSeconds,kind,mergeCount=0) {
    n = Math.max(1,Math.min(64,Math.round(n)||1));
    const span = Math.max(0,Math.min(.8,Number(durationSeconds)||0));
    const size = Math.min(n,21), big = n>=12;
    const base = ({Y:240,B:196,R:282,G:208})[kind] || 228;
    vibrate(big ? 15 : 8);
    effect(() => {
      fx('thud',0,big ? .91 : 1.11,big ? .236 : .155);
      const count = Math.min(size,1+Math.ceil(span/.016));
      for (let i=0;i<count;i++) {
        const u = count===1 ? 0 : i/(count-1), pan = (i%2 ? 1 : -1)*(.11+.43*u);
        const t = span*u+(i&&i<count-1 ? Math.sin(i*4.92)*.004 : 0);
        const pitch = Math.round(u*(big ? 25 : 11+size*.66));
        const rate = Math.min(4.15,base/240*2**(pitch/12))*(.98+Math.random()*.04);
        fx('drop',t,rate,(i%4===0 ? .35 : .26)*(1-u*.34),pan);
      }
      fx('slide',span,1,mergeCount ? .077 : .043);
      if (big) {
        fx('thud',span+.014,.8,.31);
        [74,78,81,86].forEach((m,i)=>fx('wood',span*i/3,ratio(m),.078));
      }
    });
  }
  function land(mergeSize=0) {
    if (mergeSize) vibrate(mergeSize>=12 ? 15 : 9);
    effect(() => {
      fx('thud',0,1.19,.135);
      fx('drop',0,.81,.162,-.1);
      fx('drop',.048,1.28,.085,.16);
      if (mergeSize) chime(mergeSize>=18 ? [69,74,83] : [74,81],.131,.115,.037);
    });
  }
  function win(isDiscovery=false) {
    vibrate(isDiscovery ? 21 : 13);
    effect(() => {
      chime([69,71,74],.29,.164,.075);
      if (isDiscovery) [81,86,90,93].forEach((m,i)=>fx('glass',.88+i*.16,ratio(m),.044,-.5+i*.31));
    });
  }
  function ui() {
    effect(() => fx('wood',0,ratio(76),.097));
  }
  function setWorld(index) {
    index = Math.max(0,Math.min(4,index|0));
    if (index===world) return;
    world = index;
    step = 0;
    silence('music');
    wake(false);
  }
  function configure(settings={}) { configured = true;
    ambient();
    for (const key of Object.keys(prefs)) {
      if (typeof settings[key] === 'boolean') prefs[key] = settings[key];
    }
    if (!prefs.haptics) vibrate(0);
    if (!prefs.sfx) silence('sfx');
    if (!prefs.music) silence('music');
    if (enabled()) wake(true); // Unmute may be the first audible gesture.
  }
  window.sound = {tap, press, pop, land, win, ui, setWorld, configure, supported};
})();
