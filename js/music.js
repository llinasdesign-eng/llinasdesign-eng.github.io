/* =====================================================================
   Música propia del sitio (audio/llinas-intro.m4a), en bucle.
   - 110 pulsos por minuto; el archivo empieza justo en un tiempo fuerte y
     dura 592 pulsos exactos, así el bucle no pierde el compás.
   - Volumen y silencio con un GainNode (funciona también en iPhone).
   - MUSIC.beat(now) da el pulso exacto de la canción: el juego, el inicio
     y el círculo laten con él.
   ===================================================================== */
window.BEAT = {
  bpm: 0, t0: 0, synced: false, k0: 0, src: null,
  set(bpm, t0, synced) { this.bpm = bpm; this.t0 = t0; this.synced = synced; this.src = null; },
  useMusic(k0) { this.bpm = MUSIC.bpm; this.k0 = k0; this.synced = true; this.src = now => MUSIC.beat(now); },
  at(now) { if (this.src) return this.src(now) - this.k0; return this.bpm ? (now - this.t0) * this.bpm / 60000 : 0; },
  nudge(d) { if (!this.src && this.bpm) this.t0 -= d * 60000 / this.bpm; },
};

window.MUSIC = (() => {
  const C = window.CONFIG.music;
  const audio = new Audio();
  audio.loop = true; audio.preload = 'none'; audio.src = C.file;
  let ctx = null, gain = null, analyser = null, fbuf = null, state = 'idle', listeners = [], muted = false, volume = 0.8;
  let loops = 0, lastCT = 0, anchorT = 0, anchorPerf = 0, triedBlob = false;
  try { const v = parseFloat(localStorage.getItem('llinas-vol')); if (!isNaN(v)) volume = v; muted = localStorage.getItem('llinas-mute') === '1'; } catch (e) {}

  const bandState = { bass: 0, low: 0 };
  const emit = () => listeners.forEach(f => f(api));
  const applyGain = () => {
    const v = muted ? 0 : volume;
    if (gain) gain.gain.setTargetAtTime(v, ctx.currentTime, 0.05); else audio.volume = v;
    document.body.classList.toggle('music-muted', muted || volume === 0);
  };
  function graph() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const node = ctx.createMediaElementSource(audio);
      gain = ctx.createGain(); node.connect(gain); gain.connect(ctx.destination);
      // Analizador después del volumen: si está en silencio, no late (no está sonando)
      analyser = ctx.createAnalyser(); analyser.fftSize = 2048; analyser.smoothingTimeConstant = 0.55;
      gain.connect(analyser); fbuf = new Uint8Array(analyser.frequencyBinCount);
    } catch (e) { ctx = null; gain = null; }
    applyGain();
  }
  audio.addEventListener('playing', () => { state = 'playing'; document.body.classList.add('music-on'); emit(); });
  audio.addEventListener('pause', () => { if (state !== 'failed') state = 'paused'; document.body.classList.remove('music-on'); emit(); });
  audio.addEventListener('waiting', () => { state = 'loading'; emit(); });
  audio.addEventListener('error', async () => {
    // Si el servidor no deja leer el archivo directo, se intenta cargarlo completo (blob).
    if (!triedBlob) {
      triedBlob = true;
      try { const b = await (await fetch(C.file)).blob(); audio.src = URL.createObjectURL(b); if (want) play(); return; } catch (e) {}
    }
    state = 'failed'; document.body.classList.remove('music-on'); emit();
  });
  let want = false;
  async function play() {
    want = true;
    graph(); applyGain();   // vuelve al volumen guardado (por si el paso a Ecos lo dejó en 0)
    if (ctx && ctx.state === 'suspended') { try { await ctx.resume(); } catch (e) {} }
    if (audio.preload === 'none') audio.preload = 'auto';
    state = state === 'playing' ? 'playing' : 'loading'; emit();
    try { await audio.play(); } catch (e) { if (state !== 'playing') { state = 'blocked'; emit(); } }
  }
  function pause() { want = false; audio.pause(); }

  // Pulso exacto (sin saltos): tiempo del audio + interpolación con el reloj del navegador.
  function songTime(now) {
    const ct = audio.currentTime;
    if (ct < lastCT - 1) loops++;                 // dio la vuelta al bucle
    if (ct !== lastCT || audio.paused) { lastCT = ct; anchorT = loops * (audio.duration || 0) + ct; anchorPerf = now; }
    return audio.paused ? anchorT : anchorT + (now - anchorPerf) / 1000;
  }
  // Efectos del juego (recompensa al tomar un círculo): mismo volumen y silencio que la música,
  // pero no pasan por el analizador (el círculo de música no late con ellos).
  let sfxGain = null; const sfxBuf = {}, sfxEl = {};
  function sfxInit(name, url) {
    graph();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (ctx && !sfxGain) { sfxGain = ctx.createGain(); sfxGain.connect(ctx.destination); }
    if (!name || sfxBuf[name] || sfxEl[name]) return;
    sfxEl[name] = new Audio(url); sfxEl[name].preload = 'auto';
    if (ctx) fetch(url).then(r => r.arrayBuffer()).then(b => new Promise((ok, ko) => ctx.decodeAudioData(b, ok, ko))).then(buf => { sfxBuf[name] = buf; }).catch(() => {});
  }
  // Monedita de arcade: dos notas de onda cuadrada (si → mi, la segunda más aguda y que se apaga)
  function coin(v) {
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const t = ctx.currentTime + 0.005, o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 7000;
    o.frequency.setValueAtTime(987.77, t);            // si (B5)
    o.frequency.setValueAtTime(1318.51, t + 0.075);   // mi (E6)
    const peak = 0.16 * v;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    g.gain.setValueAtTime(peak, t + 0.075);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(lp); lp.connect(g); g.connect(sfxGain || ctx.destination);
    if (sfxGain) sfxGain.gain.value = 1;
    o.start(t); o.stop(t + 0.52);
    return true;
  }
  function sfx(name) {
    const v = muted ? 0 : volume * 0.75;
    if (!v) return;
    if (name === 'coin') { coin(v); return; }
    if (ctx && sfxBuf[name]) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      sfxGain.gain.value = v;
      const s = ctx.createBufferSource(); s.buffer = sfxBuf[name]; s.connect(sfxGain); s.start();
    } else if (sfxEl[name]) { try { const a = sfxEl[name].cloneNode(); a.volume = v; a.play().catch(() => {}); } catch (e) {} }
  }
  // Al volver con «atrás» desde Ecos la página se restaura tal como quedó (música apagada): se recupera el volumen.
  addEventListener('pageshow', e => { if (e.persisted && gain) applyGain(); });
  const api = {
    bpm: C.bpm,
    sfxInit, sfx,
    play, pause,
    toggle() { (state === 'playing' ? pause : play)(); },
    // Vuelve al principio del tema (el logo LLINAS reinicia toda la experiencia)
    restart() { const was = state === 'playing'; try { audio.currentTime = 0; } catch (e) {} loops = 0; lastCT = 0; anchorT = 0; anchorPerf = performance.now(); if (was) play(); },
    // Paso a Ecos de olvido: la música del portafolio baja según se desliza la bolita (f = 1 → 0)
    // y luego se apaga del todo. Sin filtros ni efectos.
    duck(f) {
      const v = (muted ? 0 : volume) * Math.max(0, Math.min(1, f));
      if (gain) { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(v, ctx.currentTime, 0.04); } else audio.volume = v;
    },
    fadeOut(ms = 800) {
      if (gain) { const now = ctx.currentTime; gain.gain.cancelScheduledValues(now); gain.gain.setValueAtTime(gain.gain.value, now); gain.gain.linearRampToValueAtTime(0, now + ms / 1000); }
      else audio.volume = 0;
      setTimeout(() => { if (state === 'playing') pause(); }, ms + 60);
    },
    get playing() { return state === 'playing'; },
    get state() { return state; },
    get volume() { return volume; },
    get muted() { return muted; },
    setVolume(v) { volume = Math.max(0, Math.min(1, v)); if (volume > 0) muted = false; applyGain(); try { localStorage.setItem('llinas-vol', volume); localStorage.setItem('llinas-mute', muted ? '1' : '0'); } catch (e) {} emit(); },
    setMuted(m) { muted = m; applyGain(); try { localStorage.setItem('llinas-mute', m ? '1' : '0'); } catch (e) {} emit(); },
    beat() { return songTime(performance.now()) * C.bpm / 60; },   // siempre con el reloj real (el juego puede estar en pausa)
    // Energía en tiempo real de dos bandas (0 a 1, con golpes marcados):
    // bajos = 30–110 Hz (bombo, sub) · graves = 120–320 Hz (línea de bajo)
    bands() {
      if (!analyser || state !== 'playing') { bandState.bass *= 0.85; bandState.low *= 0.85; return bandState; }
      analyser.getByteFrequencyData(fbuf);
      const hz = ctx.sampleRate / analyser.fftSize, avg = (a, b) => { let s = 0, n = 0; for (let i = Math.max(1, Math.round(a / hz)); i <= Math.round(b / hz); i++) { s += fbuf[i]; n++; } return n ? s / n / 255 : 0; };
      for (const [k, v] of [['bass', avg(30, 110)], ['low', avg(120, 320)]]) {
        const sl = bandState['s' + k] = (bandState['s' + k] ?? v) * 0.96 + v * 0.04;   // nivel medio lento
        const hit = Math.min(1, Math.max(0, v - sl) / 0.16 + Math.max(0, v - 0.35) * 0.6);
        bandState[k] = Math.max(hit, bandState[k] * 0.86);                         // ataque rápido, caída suave
      }
      return bandState;
    },
    on(f) { listeners.push(f); },
  };
  applyGain();
  return api;
})();
