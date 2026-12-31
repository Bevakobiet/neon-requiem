// Neon Requiem v6, 9bed3bd. See README.md for module provenance.

const MAX_EFFECT_VOICES = 12;
const CONTACT_RATIOS = [1, 0.963, 1.028, 0.986, 1.042];

// A struck plate has unevenly spaced resonances. Bake them into one reusable
// voice, damping the upper partials first. No device samples or game state.
function makePlate(ctx) {
  const rate = 24000;
  const plate = ctx.createBuffer(1, rate * 0.7, rate);
  const data = plate.getChannelData(0);
  for (const [hz, amplitude, damping] of [
    [640, 0.42, 0], [647, 0.16, 2], [996, 0.31, 5], [1731, 0.24, 13],
    [2615, 0.16, 28], [3452, 0.11, 49],
  ]) {
    const speed = 2 * Math.PI * hz / rate;
    const decay = Math.exp(-damping / rate);
    let level = amplitude;
    for (let i = 0; i < data.length; i++) {
      data[i] += Math.sin(speed * i) * level;
      level *= decay;
    }
  }
  return plate;
}

class b1 {
  ctx = null;
  master;
  sfxBus;
  musicBus;
  ambBus;
  noiseBuf = null;
  plate = null;
  effects = new Set();
  contact = 0;
  limiter;
  ambStarted = !1;
  travelling = false;
  wheels = null;
  mood = "menu";
  danger = !1;
  echoId = "isolde";
  bondTier = 1;
  step = 0;
  nextStepAt = 0;
  schedTimer = null;
  layerGains = {};
  arpFilter = null;
  settings = { master: 0.8, music: 0.5, sfx: 0.9, ambience: 0.6, calm: !1, muted: !1 };
  enabled = !0;
  duck = 1;
  configure(settings, enabled) {
    const playing = this.effectsEnabled;
    this.settings = settings;
    this.enabled = enabled;
    if (playing && !this.effectsEnabled) this.stopEffects();
    if (this.ctx) this.applyGains();
  }
  applyGains(initial = false) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const setLevel = (node, value, fade) => {
      // GainNodes default to unity. A fade *from* unity leaks audio on a muted first tap.
      if (initial || value === 0) node.gain.setValueAtTime(value, now);
      else node.gain.setTargetAtTime(value, now, fade);
    };
    setLevel(this.master, this.audible ? this.settings.master * 0.9 : 0, 0.05);
    setLevel(this.sfxBus, this.settings.sfx * (this.settings.calm ? 0.55 : 1), 0.05);
    setLevel(this.musicBus, this.settings.music * 0.5 * this.duck, 0.3);
    setLevel(this.ambBus, this.settings.ambience * this.duck, 0.3);
    if (this.wheels) setLevel(this.wheels, this.travelling ? (this.settings.calm ? 0.46 : 1) : 0, 0.24);
  }
  // Jointed rail: two axles crossing uneven gaps in wet steel. Render the
  // impacts once into a short noise loop, with no timer or extra effect voices.
  setTram(travelling) {
    this.travelling = travelling;
    const ctx = this.ctx;
    if (!ctx || (!this.wheels && !travelling)) return;
    if (!this.wheels) {
      const rate = ctx.sampleRate;
      const buffer = ctx.createBuffer(1, Math.ceil(5.8 * rate), rate);
      const samples = buffer.getChannelData(0);
      for (const joint of [0.04, 0.83, 1.57, 2.27, 3.05, 3.38, 4.19, 4.9]) {
        for (let axle = 0; axle < 2; axle++) {
          const start = Math.round((joint + axle * 0.123) * rate);
          const level = (axle ? 0.06 : 0.085) * (0.8 + 0.2 * Math.random());
          let low = 0;
          for (let i = 0; i < 0.22 * rate; i++) {
            const time = i / rate;
            const grit = Math.random() * 2 - 1;
            low += Math.min(1, 2500 / rate) * (grit - low);
            const tread = 1.8 * low * Math.exp(-time * 24);
            const click = 0.18 * grit * Math.exp(-time * 156);
            samples[start + i] += level * Math.min(1, time * 600) * (tread + click);
          }
        }
      }
      const track = ctx.createBufferSource();
      track.buffer = buffer;
      track.loop = true;
      this.wheels = ctx.createGain();
      this.wheels.gain.value = 0;
      track.connect(this.wheels);
      this.wheels.connect(this.ambBus);
      track.start();
    }
    this.wheels.gain.setTargetAtTime(travelling ? (this.settings.calm ? 0.46 : 1) : 0, ctx.currentTime, 0.18);
  }
  setCombat(e) {
    ((this.duck = e ? 0.45 : 1), this.applyGains());
  }
  setMood(e) {
    if (e !== this.mood) ((this.mood = e), this.applyMood());
  }
  setDanger(e) {
    if (e === this.danger) return;
    if (((this.danger = e && !this.settings.calm), this.ctx && this.arpFilter))
      this.arpFilter.frequency.setTargetAtTime(this.danger ? 3200 : 1100, this.ctx.currentTime, 0.25);
  }
  setEcho(e, t) {
    ((this.echoId = e), (this.bondTier = t));
  }
  motif(e = this.echoId, level = 0.055) {
    let t = Jh[e] ?? Jh.isolde;
    t.notes.forEach((a, n) => this.tone(a, 0.5, t.type, level, n * 0.16));
  }
  // Share the signal path with offline rendering, without starting a device or timers.
  connectMix(e) {
    this.ctx = e;
    let t = e.createBiquadFilter();
    ((t.type = "highpass"), (t.frequency.value = 55));
    let a = e.createDynamicsCompressor();
    ((a.threshold.value = -18),
      (a.ratio.value = 4),
      (a.attack.value = 0.004),
      (a.release.value = 0.18),
      (this.master = e.createGain()));
    let n = e.createDynamicsCompressor();
    this.limiter = n;
    ((n.threshold.value = -3),
      (n.ratio.value = 20),
      (n.attack.value = 0.001),
      (n.release.value = 0.1),
      t.connect(a),
      a.connect(this.master),
      this.master.connect(n),
      n.connect(e.destination));
    let i = () => {
      let d = e.createGain();
      return (d.connect(t), d);
    };
    ((this.sfxBus = i()), (this.musicBus = i()), (this.ambBus = i()));
    let s = e.sampleRate * 2;
    this.noiseBuf = e.createBuffer(1, s, e.sampleRate);
    let o = this.noiseBuf.getChannelData(0),
      c = 0;
    for (let d = 0; d < s; d++) {
      let f = Math.random() * 2 - 1;
      ((c = (c + 0.02 * f) / 1.02), (o[d] = (c * 3 + f * 0.35) * 0.7));
    }
    this.plate = makePlate(e);
    this.applyGains(true);
  }
  unlock() {
    if (globalThis.document?.hidden) return;
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return;
    }
    try {
      this.connectMix(new AudioContext());
      this.startAmbience();
      this.setTram(this.travelling);
      this.startMusic();
      this.ctx.addEventListener?.("statechange", () => {
        if (!this.effectsClock) this.stopEffects();
      });
      document.addEventListener("visibilitychange", () => {
        if (!this.ctx) return;
        this.applyGains();
        if (document.hidden) {
          // Drop delayed latch clicks and rings before the audio clock freezes.
          this.stopEffects();
          this.ctx.suspend().catch(() => {});
        } else this.ctx.resume().catch(() => {});
      });
    } catch {
      // A partial Web Audio implementation can fail after construction.
      // Keep the game playable and allow the next interaction to retry.
      if (this.schedTimer !== null) window.clearInterval(this.schedTimer);
      this.ctx?.close?.().catch(() => {});
      this.ctx = this.schedTimer = this.noiseBuf = this.plate = this.arpFilter = null;
      this.layerGains = {};
      this.wheels = null;
      this.ambStarted = false;
    }
  }
  startAmbience() {
    if (!this.ctx || !this.noiseBuf || this.ambStarted) return;
    this.ambStarted = !0;
    let e = this.ctx,
      t = e.createBufferSource();
    ((t.buffer = this.noiseBuf), (t.loop = !0));
    let a = e.createBiquadFilter();
    ((a.type = "lowpass"), (a.frequency.value = 1400));
    let n = e.createGain();
    ((n.gain.value = 0.05), t.connect(a), a.connect(n), n.connect(this.ambBus), t.start());
    let i = e.createBufferSource();
    ((i.buffer = this.noiseBuf), (i.loop = !0), (i.playbackRate.value = 0.4));
    let s = e.createBiquadFilter();
    ((s.type = "lowpass"), (s.frequency.value = 380));
    let o = e.createGain();
    o.gain.value = 0.035;
    let c = e.createOscillator();
    c.frequency.value = 0.09;
    let d = e.createGain();
    ((d.gain.value = 0.015),
      c.connect(d),
      d.connect(o.gain),
      i.connect(s),
      s.connect(o),
      o.connect(this.ambBus),
      i.start(),
      c.start());
    let f = e.createOscillator();
    ((f.type = "sawtooth"), (f.frequency.value = 120));
    let w = e.createBiquadFilter();
    ((w.type = "lowpass"), (w.frequency.value = 300));
    let k = e.createGain();
    ((k.gain.value = 0.006), f.connect(w), w.connect(k), k.connect(this.ambBus), f.start());
    for (let [x, S] of [
      [73.42, 0.028],
      [110, 0.018],
      [146.83, 0.012],
      [220, 0.006],
    ]) {
      let B = e.createOscillator();
      ((B.type = "triangle"), (B.frequency.value = x));
      let N = e.createGain();
      N.gain.value = S;
      let M = e.createBiquadFilter();
      ((M.type = "lowpass"), (M.frequency.value = 700));
      let p = e.createOscillator();
      p.frequency.value = 0.05 + x / 4000;
      let y = e.createGain();
      ((y.gain.value = S * 0.4),
        p.connect(y),
        y.connect(N.gain),
        B.connect(M),
        M.connect(N),
        N.connect(this.musicBus),
        B.start(),
        p.start());
    }
  }
  startMusic() {
    if (!this.ctx || this.schedTimer !== null) return;
    let e = this.ctx;
    for (let t of ["pad", "bass", "arp", "pluck", "hat", "kick"]) {
      let a = e.createGain();
      ((a.gain.value = 0), a.connect(this.musicBus), (this.layerGains[t] = a));
    }
    ((this.arpFilter = e.createBiquadFilter()),
      (this.arpFilter.type = "lowpass"),
      (this.arpFilter.frequency.value = 1100),
      this.arpFilter.connect(this.layerGains.arp),
      this.applyMood(),
      (this.nextStepAt = e.currentTime + 0.1),
      (this.schedTimer = window.setInterval(() => this.schedule(), 120)));
  }
  applyMood() {
    if (!this.ctx) return;
    let e = M5[this.mood],
      t = this.ctx.currentTime;
    for (let [a, n] of Object.entries(this.layerGains)) n.gain.setTargetAtTime(e[a] ?? 0, t, 0.8);
  }
  schedule() {
    if (!this.audible || this.ctx.state !== "running") return;
    let e = this.ctx,
      a = 60 / (this.mood === "boss" ? 104 : this.mood === "combat" ? 96 : 80) / 2;
    // After a long mute or OS interruption, resume without replaying every missed step.
    this.nextStepAt = Math.max(this.nextStepAt, e.currentTime);
    while (this.nextStepAt < e.currentTime + 0.35)
      (this.playStep(this.step, Math.max(0, this.nextStepAt - e.currentTime)),
        (this.step = (this.step + 1) % 64),
        (this.nextStepAt += a));
  }
  layerTone(e, t, a, n, i, s) {
    if (!this.ctx) return;
    let o = this.ctx,
      c = o.currentTime + s,
      d = o.createOscillator();
    ((d.type = n), (d.frequency.value = t));
    let f = o.createGain();
    (f.gain.setValueAtTime(0, c),
      f.gain.linearRampToValueAtTime(i, c + 0.02),
      f.gain.exponentialRampToValueAtTime(0.0001, c + a),
      d.connect(f),
      f.connect(e === "arp" && this.arpFilter ? this.arpFilter : (this.layerGains[e] ?? this.musicBus)),
      d.start(c),
      d.stop(c + a + 0.05));
  }
  playStep(e, t) {
    let a = Math.floor(e / 16) % 4,
      i = [73.42, 65.41, 87.31, 98][a],
      s = [1, 1.125, 1.2, 1.3333333333333333, 1.5, 1.6666666666666667, 1.8, 2];
    if (e % 16 === 0)
      (this.layerTone("pad", i * 2, 3.2, "triangle", 0.05, t),
        this.layerTone("pad", i * 3, 3.2, "sine", 0.028, t),
        this.layerTone("pad", i * 4 * 1.2, 3, "sine", 0.018, t));
    if (e % 8 === 0) this.layerTone("bass", i, 0.9, "sine", 0.11, t);
    if (e % 8 === 6) this.layerTone("bass", i * 1.5, 0.5, "sine", 0.07, t);
    let o = [0, 2, 4, 7, 4, 2, 5, 4];
    if (e % 2 === 0) {
      let c = o[(e / 2) % 8];
      this.layerTone("arp", i * 4 * (s[c] ?? 1), 0.34, "triangle", 0.032, t);
    }
    if (this.bondTier >= 3 && e === 32) {
      let c = Jh[this.echoId];
      if (c) c.notes.forEach((d, f) => this.layerTone("arp", d * 2, 0.5, c.type, 0.03, t + f * 0.18));
    }
    if (e % 16 === 10 && (this.mood === "explore" || this.mood === "shop" || this.mood === "menu"))
      this.layerTone("pluck", i * 4 * (s[(a + 2) % 8] ?? 1), 0.8, "sine", 0.045, t);
    if (this.noiseBuf && e % 4 === 2) {
      let c = this.ctx.createBufferSource();
      ((c.buffer = this.noiseBuf), (c.loop = !0));
      let d = this.ctx.createBiquadFilter();
      ((d.type = "highpass"), (d.frequency.value = 6000));
      let f = this.ctx.createGain(),
        w = this.ctx.currentTime + t;
      (f.gain.setValueAtTime(0.05, w),
        f.gain.exponentialRampToValueAtTime(0.0001, w + 0.05),
        c.connect(d),
        d.connect(f),
        f.connect(this.layerGains.hat ?? this.musicBus),
        c.start(w, Math.random()),
        c.stop(w + 0.08));
    }
    if (e % 8 === 0) this.layerTone("kick", 58, 0.22, "sine", 0.16, t);
    if (this.danger && !this.settings.calm && e % 16 === 8)
      (this.layerTone("kick", 52, 0.18, "sine", 0.12, t),
        this.layerTone("kick", 52, 0.18, "sine", 0.09, t + 0.16));
  }
  get voices() {
    return this.effects.size;
  }
  track(source) {
    this.effects.add(source);
    source.onended = () => this.effects.delete(source);
  }
  stopEffects() {
    for (const source of this.effects) source.stop();
    this.effects.clear();
  }
  // An offline renderer is intentionally suspended while the next event is
  // scheduled. A suspended live clock must never collect a backlog of hits.
  get effectsClock() {
    return this.ctx?.state === "running" ||
      (this.ctx?.state === "suspended" && typeof this.ctx.startRendering === "function");
  }
  scheduleEffect(source, start, duration, level, attack,
                 { output = this.sfxBus, filter, offset, friction } = {}) {
    const volume = this.ctx.createGain();
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(level, start + attack);
    // A short shoulder gives a moving scrape time to separate from the strike.
    if (friction) volume.gain.exponentialRampToValueAtTime(level * 0.76, start + duration * 0.19);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    if (filter) source.connect(filter);
    (filter ?? source).connect(volume);
    volume.connect(output);
    this.track(source);
    if (offset === undefined) source.start(start);
    else source.start(start, offset);
    source.stop(start + duration + 0.005);
  }
  tone(hz, duration, wave = "sine", level = 0.08, delay = 0, endHz, output = this.sfxBus,
       { attack = 0.008, glide = duration } = {}) {
    if (!this.effectsClock || this.voices >= MAX_EFFECT_VOICES || globalThis.document?.hidden) return;
    if (output === this.sfxBus && !this.effectsEnabled) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + delay;
    const source = ctx.createOscillator();
    source.type = wave;
    source.frequency.setValueAtTime(hz * (1 + (Math.random() - 0.5) * 0.012), start);
    if (endHz) source.frequency.exponentialRampToValueAtTime(Math.max(30, endHz), start + glide);
    this.scheduleEffect(source, start, duration, level, attack, { output });
  }
  noise(duration, hz, level = 0.1, delay = 0, q = 0.8, type = "bandpass", sweepHz) {
    if (!this.effectsEnabled || !this.noiseBuf || this.voices >= MAX_EFFECT_VOICES) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuf;
    source.loop = true;
    source.playbackRate.value = 0.9 + Math.random() * 0.2;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(hz, start);
    if (sweepHz) filter.frequency.exponentialRampToValueAtTime(sweepHz, start + duration * 0.48);
    filter.Q.value = q;
    this.scheduleEffect(source, start, duration, level, sweepHz ? 0.003 : 0.01,
      { filter, offset: Math.random(), friction: !!sweepHz });
  }
  ring(hz, duration, level, delay = 0) {
    if (!this.effectsEnabled || this.voices >= MAX_EFFECT_VOICES) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = this.plate;
    source.playbackRate.value = hz / 640;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = this.settings.calm ? 1820 : 4500;
    this.scheduleEffect(source, start, duration, level, 0.0015, { filter });
  }
  // Hard contact has a 2 ms leading edge and loses tension early. The
  // remaining resonance keeps a midrange component for smaller speakers.
  strike(hz, endHz, duration, level, delay = 0, wave = "triangle") {
    this.tone(hz, duration, wave, level, delay, endHz, this.sfxBus,
      { attack: 0.002, glide: duration * 0.22 });
  }
  impact(hz, endHz, duration, level, textureHz, textureLevel) {
    // Vary the apparent contact point, independently of the campaign seed.
    const ratio = CONTACT_RATIOS[this.contact];
    this.contact = (this.contact + 1) % CONTACT_RATIOS.length;
    this.strike(hz * ratio, endHz * ratio, duration, level);
    this.noise(duration * 0.93, textureHz * ratio, textureLevel, 0, 0.4, "bandpass", textureHz * 0.32);
    return ratio;
  }
  reward(output = this.sfxBus) {
    [587, 740, 880].forEach((a, n) => this.tone(a, 0.3, "triangle", 0.055, n * 0.07, undefined, output));
  }
  test() {
    // Only the Settings preview may bypass mute. Never unmute the whole mix.
    this.unlock();
    if (!this.ctx || globalThis.document?.hidden) return;
    const preview = this.ctx.createGain();
    const { master, sfx, calm } = this.settings;
    preview.gain.value = (master || 0.8) * 0.9 * (sfx || 0.9) * (calm ? 0.55 : 1);
    preview.connect(this.limiter);
    this.reward(preview);
  }
  get audible() {
    return !!this.ctx && this.ctx.state !== "closed" && !globalThis.document?.hidden &&
      this.enabled && !this.settings.muted && this.settings.master > 0;
  }
  get effectsEnabled() {
    return this.audible && this.effectsClock && this.settings.sfx > 0;
  }
  play(e) {
    if (!this.effectsEnabled) return;
    let t = this.settings.calm;
    switch (e) {
      case "rail-board":
        // Air brake, wheel friction, then the two halves of the door catch.
        this.noise(0.48, 1570, 0.11, 0, 0.55);
        this.tone(248, 0.36, "triangle", 0.037, 0, 74);
        this.noise(0.065, 2860, 0.09, 0.26);
        this.tone(172, 0.14, "sine", 0.075, 0.32, 81);
        break;
      case "rail-ring":
        // A clapper rocks between two small, inharmonic brass cups.
        for (const [index, cup] of [938, 1164, 938, 1164].entries()) {
          const delay = index * 0.085;
          this.tone(cup, 0.26, "sine", 0.031, delay);
          if (!t) this.tone(2453, 0.09, "sine", 0.008, delay, 2390);
        }
        break;
      case "rail-patch":
        this.noise(0.05, 3480, 0.095);
        this.tone(376, 0.065, "triangle", 0.05, 0.037, 131);
        this.tone(114, 0.21, "sine", 0.048, 0.054, 119);
        break;
      case "rail-cut":
        this.noise(0.09, 2650, 0.12, 0, 0.65);
        this.tone(466, 0.36, "triangle", 0.04, 0.018, 51);
        this.noise(0.16, 470, 0.06, 0.035, 0.7, "lowpass");
        break;
      case "rail-air":
        // Radio squelch opens onto a narrow carrier, then breaks up.
        this.noise(0.085, 700, 0.1);
        this.noise(0.54, 2190, 0.115, 0.04, 0.65);
        this.tone(865, 0.31, "sine", 0.023, 0.086, 1021);
        this.noise(0.11, 1540, 0.08, 0.315, 1.2);
        break;
      case "rail-guard":
        this.tone(141, 0.13, "triangle", 0.075, 0, 74);
        this.noise(0.066, 1930, 0.12, 0.016);
        this.tone(632, 0.065, "triangle", 0.036, 0.09, 214);
        break;
      case "ready":
        this.ring(689, 0.097, 0.035);
        this.noise(0.071, 1130, 0.068, 0, 0.48, "bandpass", 440);
        break;
      case "acquire":
        // Stamp the choice first, then let the small glass seal ring.
        const seal = this.impact(323, 129, 0.167, 0.074, 1800, 0.169);
        this.ring(882 * seal, 0.368, 0.061, 0.031);
        if (!t) this.ring(1318 * seal, 0.198, 0.029, 0.081);
        break;
      case "tap":
        this.tone(660, 0.06, "sine", 0.035);
        break;
      case "confirm":
        (this.tone(523, 0.1, "triangle", 0.06), this.tone(784, 0.14, "triangle", 0.05, 0.05));
        break;
      case "back":
        this.tone(440, 0.09, "sine", 0.04, 0, 330);
        break;
      case "toggle":
        this.tone(880, 0.07, "triangle", 0.05);
        break;
      case "flip":
        this.noise(0.12, 2400, 0.05);
        break;
      case "reward":
        this.reward();
        break;
      case "reroll":
        [0, 0.05, 0.1, 0.16].forEach((a) => this.noise(0.07, 2000 + a * 4000, 0.05, a));
        break;
      case "slash":
        this.impact(372, 142, 0.164, 0.078, 3420, 0.19);
        this.ring(1062, 0.099, 0.036, 0.002);
        if (!t) this.noise(0.134, 4850, 0.071, 0.016, 0.52, "bandpass", 1220);
        break;
      case "crit":
        // A deeper cut, then a sliver of metal snaps free.
        this.impact(409, 104, 0.225, 0.11, 3900, 0.19);
        this.ring(1276, 0.274, 0.076, 0.012);
        if (!t) this.ring(1690, 0.126, 0.042, 0.049);
        break;
      case "guard":
        // The brace is deliberately lighter than the blow it can absorb.
        this.impact(317, 186, 0.125, 0.056, 1470, 0.133);
        break;
      case "catch": {
        const point = this.impact(530, 301, 0.135, 0.068, 2240, 0.19);
        this.ring(715 * point, 0.275 * point, 0.077, 0.003);
        break;
      }
      case "triple":
      case "double": {
        // One damage total. Short, uneven contacts mark the actual hit count.
        const point = this.impact(235, 119, 0.105, 0.074, 1110, 0.139);
        if (e === "triple") this.strike(297 * point, 130, 0.074, 0.061, 0.045);
        this.strike(193 * point, 80, 0.131, 0.09, e === "triple" ? 0.092 : 0.064);
        break;
      }
      case "hurt":
        this.impact(224, 92, 0.193, 0.094, 980, 0.152);
        break;
      case "heavy":
        this.impact(201, 72, 0.282, 0.116, 592, 0.177);
        this.strike(434, 156, 0.14, 0.049, 0.032);
        break;
      case "mark":
        this.ring(518, 0.092, 0.054);
        this.noise(0.085, 1670, 0.113, 0.037, 1.1);
        break;
      case "burn":
        this.noise(0.226, 1510, 0.148, 0, 0.62);
        this.strike(539, 248, 0.074, 0.037, 0.023);
        if (!t) this.noise(0.061, 2580, 0.104, 0.067);
        break;
      case "stun":
        this.strike(1220, 541, 0.071, 0.044);
        this.noise(0.093, 1400, 0.125, 0.029, 0.5, "bandpass", 3220);
        this.strike(683, 402, 0.064, 0.032, 0.049);
        break;
      case "warning":
        (this.tone(220, 0.16, "triangle", 0.07), this.tone(220, 0.16, "triangle", 0.07, 0.2));
        break;
      case "dissolve":
        (this.noise(0.6, 1600, 0.07, 0, 0.5), this.tone(880, 0.55, "sine", 0.045, 0, 220));
        break;
      case "heal":
        this.noise(0.263, 905, 0.122, 0, 0.92, "bandpass", 2200);
        this.tone(375, 0.34, "sine", 0.042, 0, 456, this.sfxBus, { attack: 0.021, glide: 0.149 });
        this.tone(729, 0.297, "sine", 0.027, 0.066, 832);
        break;
      case "coin":
        (this.tone(1568, 0.1, "triangle", 0.055), this.tone(2093, 0.16, "triangle", 0.045, 0.045));
        break;
      case "sold":
        (this.tone(180, 0.12, "triangle", 0.1, 0, 110), this.noise(0.06, 1200, 0.05));
        break;
      case "debt":
        (this.tone(146.83, 0.9, "sine", 0.09), this.tone(220, 0.7, "sine", 0.04, 0.01));
        break;
      case "win":
        this.impact(247, 121, 0.206, 0.073, 1180, 0.146);
        this.ring(625, 0.33, 0.079, 0.015);
        break;
      case "victory":
        // The boss leaves a longer bronze resonance behind the same seal.
        this.impact(247, 108, 0.316, 0.089, 1480, 0.139);
        this.ring(625, 0.589, 0.088, 0.015);
        this.ring(934, 0.434, 0.063, 0.091);
        break;
      case "defeat":
        [293.66, 261.63, 220, 146.83].forEach((a, n) => this.tone(a, 0.8, "triangle", 0.06, n * 0.18));
        break;
      case "phase2":
        // Pressure builds, the housing buckles, a second latch drops.
        this.noise(0.36, 642, 0.163, 0, 0.54, "bandpass", 2450);
        this.tone(132, 0.47, "triangle", 0.082, 0, 69);
        this.strike(279, 111, 0.262, 0.094, 0.104);
        this.noise(0.237, 1620, 0.163, 0.102, 0.71, "bandpass", 247);
        break;
      case "sever":
        this.impact(436, 161, 0.159, 0.085, 2480, 0.151);
        this.ring(1444, 0.193, 0.063, 0.009);
        break;
      case "ember":
        this.impact(293, 105, 0.188, 0.069, 840, 0.16);
        this.noise(0.254, 2130, 0.124, 0.031, 0.57);
        break;
      case "aegis": {
        // A sliding counterweight locks into place. Use a duller lower
        // resonance than a catch so the brace and the block read separately.
        const point = this.impact(287, 147, 0.231, 0.073, 915, 0.15);
        this.ring(465 * point, 0.245 * point, 0.052, 0.016);
        if (!t) this.noise(0.135, 650, 0.101, 0.007, 1.05, "bandpass", 2790 * point);
        break;
      }
      case "ledger":
        this.ring(883, 0.169, 0.085);
        this.strike(303, 172, 0.143, 0.069, 0.038);
        break;
      case "static":
        this.impact(356, 124, 0.134, 0.078, 2100, 0.116);
        this.strike(508, 1025, 0.082, 0.033, 0.018);
        this.noise(0.093, 870, 0.129, 0.039, 0.66, "bandpass", 2760);
        break;
      case "debtbell":
        (this.tone(1174.66, 1.1, "sine", 0.09),
          this.tone(1760, 0.8, "sine", 0.04, 0.01),
          this.tone(587.33, 1.2, "triangle", 0.05, 0.02));
        break;
      case "collector":
        ([220, 207.65, 196].forEach((a, n) => this.tone(a, 0.4, "sawtooth", 0.05, n * 0.14)),
          this.noise(0.2, 400, 0.06, 0, 0.7, "lowpass"));
        break;
      case "bond":
        // Leave the pitch and the foreground to the companion's motif.
        this.strike(156, 87, 0.259, 0.075, 0, "sine");
        this.strike(187, 98, 0.262, 0.051, 0.148, "sine");
        this.noise(0.315, 488, 0.096, 0, 0.63, "bandpass", 1362);
        break;
      case "keepsake":
        // A small metal object falls against another, then settles.
        this.noise(0.123, 2150, 0.134, 0, 0.52, "bandpass", 519);
        this.ring(704, 0.46, 0.089);
        this.strike(352, 163, 0.183, 0.062, 0.056);
        if (!t) this.ring(1261, 0.191, 0.042, 0.084);
        break;
      case "resonance":
        // A single, larger ringing body for two pieces locking together.
        this.noise(0.384, 573, 0.159, 0, 0.78, "bandpass", 2358);
        this.ring(458, 0.61, 0.086);
        this.strike(252, 92, 0.314, 0.071, 0.063);
        if (!t) this.ring(918, 0.426, 0.052, 0.096);
        break;
      case "route":
        (this.noise(0.25, 900, 0.05, 0, 0.6), this.tone(440, 0.2, "sine", 0.04, 0.05, 660));
        break;
      case "signature":
        (this.motif(this.echoId, 0.026), this.tone(146.83, 0.9, "sine", 0.054, 0.05));
        break;
      case "bell":
        (this.tone(659.25, 1.4, "sine", 0.09),
          this.tone(1318.5, 1, "sine", 0.035, 0.01),
          this.tone(329.63, 1.5, "triangle", 0.05, 0.02));
        break;
    }
  }
}
var Mt = new b1();
function v1(e) {
  if (e.includes("Static")) return "static";
  if (e.includes("Ember")) return "ember";
  if (e.includes("Aegis")) return "aegis";
  if (e.includes("Ledger")) return "ledger";
  if (e.includes("Mend")) return "heal";
  return "sever";
}
var M5 = {
    menu: { pad: 0.9, bass: 0.25, arp: 0, pluck: 0.5, hat: 0, kick: 0 },
    explore: { pad: 0.8, bass: 0.6, arp: 0.25, pluck: 0.7, hat: 0.15, kick: 0 },
    combat: { pad: 0.55, bass: 0.85, arp: 0.9, pluck: 0.2, hat: 0.7, kick: 0.55 },
    boss: { pad: 0.7, bass: 1, arp: 1, pluck: 0, hat: 0.85, kick: 1 },
    shop: { pad: 0.85, bass: 0.45, arp: 0.15, pluck: 0.9, hat: 0.1, kick: 0 },
    victory: { pad: 1, bass: 0.4, arp: 0.4, pluck: 0.8, hat: 0, kick: 0 },
    defeat: { pad: 0.7, bass: 0.3, arp: 0, pluck: 0.3, hat: 0, kick: 0 },
  },
  Jh = {
    isolde: { notes: [880, 1108.73, 1318.51], type: "sine" },
    bram: { notes: [146.83, 220, 293.66], type: "triangle" },
    pip: { notes: [659.25, 987.77, 1318.51], type: "square" },
    silt: { notes: [392, 587.33, 783.99], type: "sine" },
    juno: { notes: [739.99, 880, 1174.66], type: "triangle" },
  };

export { Mt, v1 };
