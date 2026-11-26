/* =====================================================================
   Juego: un túnel que se recorre al ritmo hasta una puerta.
   1) Entrada: el círculo naranja; cada toque suelta una onda y cada toque a
   tiempo deja un punto negro. Con 8 puntos empieza. Con música, el juego se
   engancha al pulso real (110 ppm) y cada sección de color empieza en una frase
   de la canción; sin música, toma el ritmo de los toques. 2) Cuenta de 4 pulsos.
   3) 96 pulsos con obstáculos en 6 secciones. 4) El camino se detiene, la
   puerta está pegada al muro derecho, la pelota entra y la puerta se cierra.
   Todo se mueve con el reloj BEAT, así el juego queda pegado al ritmo.
   ===================================================================== */
window.GAME = (() => {
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = $('#play'), cv = $('#cv'), ctx = cv.getContext('2d');
  const hint = $('#hint'), live = $('#playLive'), scoreEl = $('#score'), comboEl = $('#combo'), bar = $('#progress i');

  // Un carácter por pulso. B = bloque, T = alto, O = esfera, . = nada. Tocar EN el pulso marcado.
  const BARS = [
    '....B...B...B.O.',
    'B...B.O.B...B.B.',
    'B.B.T...B.O.T.B.',
    'BB..B.T.BB..T.O.',
    'B.T.B.BB.T.B.TB.',
    'BB.TB.BB.T.BBT..',
  ];
  const THEMES = [
    { bg: '#ffffff', ink: '#0a0a0b', ball: '#EA5B0C', tall: '#204B9B' },
    { bg: '#ffffff', ink: '#0a0a0b', ball: '#EA5B0C', tall: '#204B9B' },
    { bg: '#EA5B0C', ink: '#0a0a0b', ball: '#ffffff', tall: '#204B9B' },
    { bg: '#EA5B0C', ink: '#0a0a0b', ball: '#ffffff', tall: '#204B9B' },
    { bg: '#0a0a0b', ink: '#ffffff', ball: '#EA5B0C', tall: '#ffffff' },
    { bg: '#204B9B', ink: '#ffffff', ball: '#EA5B0C', tall: '#ffffff' },
  ];
  const RUN0 = 4, RUN_LEN = BARS.length * 16, FINAL = RUN0 + RUN_LEN + 3;

  let W = 0, H = 0, dpr = 1, stage = 'idle', withMusic = false, onDone = null, attempt = 0;
  let taps = [], events = [], doors = [], jumpAt = null, queued = false, raf = 0;
  let score = 0, combo = 0, perfect = 0, good = 0, hits = 0, orbs = 0;
  let waitFrom = 0, fx = [], shake = 0, lastSection = -1, calibTimer = 0, enter = null, frozenWb = 0;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
  }
  const geo = () => {
    const r = Math.max(13, Math.min(24, Math.min(W, H) * 0.032));
    const gy = H * 0.68, jh = r * 5.2;
    return { r, gy, jh, bx: W < 700 ? W * 0.22 : W * 0.3, ppb: Math.max(110, Math.min(300, W * 0.22)), cy: Math.max(70, gy - Math.max(jh + r * 4.5, H * 0.42)), dw: r * 3.4 };
  };

  function buildLevel() {
    events = [];
    BARS.forEach((b, s) => [...b].forEach((c, i) => { if (c !== '.') events.push({ b: RUN0 + s * 16 + i, t: c }); }));
    doors = [];   // una sola puerta: la del final
  }

  /* ---------- Entrada ---------- */
  const say = t => { live.textContent = t; };
  const setHint = t => { hint.textContent = t; hint.hidden = !t; };

  function tap() {
    if (paused) return;
    const now = clock();
    if (stage === 'calib') return calibTap(now);
    if (stage === 'await') return startShrink(now);          // tocar el círculo para empezar
    if (stage === 'tutorial') return tutorialJump(now);
    if (stage !== 'count' && stage !== 'run') return;
    const beat = BEAT.at(now);
    if (jumpAt === null || beat - jumpAt >= 1) jumpAt = beat; else if (jumpAt + 1 - beat < 0.22) queued = true;
    const k = Math.round(beat), e = beat - k;
    if (Math.abs(e) < 0.3) BEAT.nudge(-e * 0.15);          // el pulso sigue a los toques
    const ev = events.find(v => v.b === k);
    if (!ev || ev.judged) return;
    ev.judged = true;
    const a = Math.abs(e);
    if (a < 0.09) { perfect++; combo++; addScore(100); pop(I18N.t('Perfecto', 'Perfect')); }
    else if (a < 0.2) { good++; combo++; addScore(50); pop(I18N.t('Bien', 'Good')); }
    else { combo = 0; pop(e < 0 ? I18N.t('Antes', 'Early') : I18N.t('Tarde', 'Late')); }
    updHud();
  }
  const addScore = n => { score += n * Math.min(4, 1 + Math.floor(combo / 8)); };
  const pop = () => {};   // sin textos en pantalla: solo obstáculos y línea
  function updHud() {
    scoreEl.textContent = I18N.num(score);
    comboEl.textContent = combo > 1 ? '×' + Math.min(4, 1 + Math.floor(combo / 8)) + ' · ' + combo : '';
  }

  /* ---------- Entrada: el círculo naranja y los 8 toques a tiempo ---------- */
  // Cada toque suelta una onda. Solo los toques que caen en el pulso dejan un punto negro.
  const ring = [];                     // ondas: { t, ok }
  let dots = [], lastOkBeat = null;    // dots: tiempos en que apareció cada punto
  function calibTap(now) {
    let ok;
    if (withMusic && MUSIC.playing) {   // con música: cerca de un pulso real de la canción
      const b = MUSIC.beat(now), k = Math.round(b);
      ok = Math.abs(b - k) < 0.2 && k !== lastOkBeat;
      if (ok) lastOkBeat = k;
    } else {                            // sin música: constante respecto a tus toques anteriores
      const ok2 = taps.slice(-3), iv = ok2.slice(1).map((t, i) => t - ok2[i]);
      const ref = iv.length ? iv.reduce((a, c) => a + c, 0) / iv.length : 0, d = taps.length ? now - taps[taps.length - 1] : 0;
      ok = taps.length < 2 || (d > 250 && d < 1500 && Math.abs(d - ref) / ref < 0.25);
      if (!ok && d > 250 && d < 1500) { taps = [taps[taps.length - 1]]; ok = true; }   // reinicia el ritmo y lo cuenta
    }
    ring.push({ t: now, ok });
    if (!ok) { say(I18N.t('Fuera de ritmo', 'Off beat')); return; }
    taps.push(now); dots.push(now);
    say(I18N.t(`Punto ${dots.length} de 8`, `Dot ${dots.length} of 8`));
    $('#calibText').classList.add('faded');
    if (dots.length === 8) finishCalib(now);
  }
  // Después de los 8 puntos: el círculo los absorbe, aparece la animación de toque
  // encima y, al tocarlo, se encoge hasta ser la pelota; luego viene el mini tutorial.
  let readyT = 0, shrinkT = 0, tutT = 0, tutDoneT = 0, tapBpm = 0;
  const tapHint = $('#tapHint'), tut = $('#tut');
  function finishCalib(now) {
    readyT = now; stage = 'absorb';
    const iv = taps.slice(1).map((t, i) => t - taps[i]);
    tapBpm = iv.length ? 60000 / (iv.reduce((a, c) => a + c, 0) / iv.length) : CONFIG.defaultBpm;
    while (tapBpm < 80) tapBpm *= 2; while (tapBpm > 170) tapBpm /= 2;
    say(I18N.t('¡Completo! Toca el círculo para empezar.', 'Complete! Tap the circle to start.'));
  }
  function placeHint() {
    const R = Math.min(W, H) * 0.2;
    tapHint.style.left = W / 2 + 'px'; tapHint.style.top = H * 0.46 + 'px'; tapHint.style.setProperty('--r', R + 'px');
  }
  function startShrink(now) { shrinkT = now; stage = 'shrink'; tapHint.hidden = true; }
  function startTutorial(now) {
    stage = 'tutorial'; tutT = now; tutDoneT = 0; jumpAt = null; queued = false;
    if (withMusic && MUSIC.playing) BEAT.useMusic(Math.floor(MUSIC.beat(now)));   // saltos al pulso de la canción
    else BEAT.set(withMusic ? CONFIG.defaultBpm : tapBpm, now, false);
    tut.classList.remove('done'); tut.hidden = false;
    say(I18N.t('Tutorial: salta con un toque, un clic o la barra espaciadora. Pruébalo una vez.', 'Tutorial: jump with a tap, a click or the space bar. Try it once.'));
  }
  function tutorialJump(now) {
    const beat = BEAT.at(now);
    if (jumpAt === null || beat - jumpAt >= 1) jumpAt = beat;
    if (!tutDoneT) { tutDoneT = now; tut.classList.add('done'); say(I18N.t('¡Así! Empieza el juego.', 'That’s it! The game begins.')); }
  }
  function beginGame(now) {
    tut.hidden = true;
    if (withMusic && MUSIC.playing) {
      // Cada sección de color empieza en una frase de la canción (16 pulsos)
      const B = MUSIC.beat(now);
      let P = Math.ceil(B / 16) * 16;
      if (P - RUN0 - B < 1.5) P += 16;
      BEAT.useMusic(P - RUN0);
    } else if (withMusic) { stage = 'wait'; waitFrom = now; return; }
    else BEAT.set(tapBpm || CONFIG.defaultBpm, now + 2 * 60000 / (tapBpm || CONFIG.defaultBpm), false);
    startCount();
  }
  function startCalib() {
    stage = 'calib'; taps = []; dots = []; lastOkBeat = null; ring.length = 0; setHint('');
    const c = $('#calibText'); c.hidden = false; c.classList.remove('faded');
    c.textContent = I18N.t('Toca al ritmo', 'Tap to the beat');
  }
  function startCount() {
    $('#calibText').hidden = true; setHint('');
    stage = 'count'; buildLevel(); jumpAt = null; queued = false; enter = null;
    score = combo = perfect = good = hits = orbs = 0; lastSection = -1; fx = []; updHud();
    root.classList.add('running');
  }

  /* ---------- Bucle ---------- */
  /* ---------- Pausa: congela el reloj del juego (y la música, si suena) ---------- */
  let paused = false, pausedAt = 0, pauseTotal = 0, pausedMusic = false;
  const clock = () => performance.now() - pauseTotal;
  const pauseBtn = $('#pauseBtn'), pauseOv = $('#pauseOv');
  const canPause = () => stage === 'count' || stage === 'run';
  function setPause(on) {
    if (on === paused || (on && !canPause())) return;
    paused = on;
    if (on) {
      pausedAt = performance.now();
      pausedMusic = MUSIC.playing; if (pausedMusic) MUSIC.pause();
      say(I18N.t('Juego en pausa', 'Game paused'));
    } else {
      pauseTotal += performance.now() - pausedAt;
      if (pausedMusic) MUSIC.play();
    }
    root.classList.toggle('paused', on); pauseOv.hidden = !on;
    pauseBtn.setAttribute('aria-pressed', String(on));
    if (on) $('#resumeBtn').focus({ preventScroll: true }); else root.focus({ preventScroll: true });
  }
  function clearPause() { paused = false; pauseOv.hidden = true; root.classList.remove('paused'); }
  pauseBtn.addEventListener('click', e => { e.stopPropagation(); setPause(!paused); });
  $('#resumeBtn').addEventListener('click', e => { e.stopPropagation(); setPause(false); });
  $('#pauseOv .pause-skip').addEventListener('click', e => { e.preventDefault(); clearPause(); stop(); onDone && onDone(null, true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && !root.hidden) setPause(true); });   // si cambias de pestaña, se pausa solo

  function frame() {
    raf = requestAnimationFrame(frame);
    if (paused) return;
    const now = clock();
    root.classList.toggle('can-pause', canPause());
    if (stage === 'wait' && (MUSIC.playing || now - waitFrom > 9000 || MUSIC.state === 'failed')) {
      if (MUSIC.playing) beginGame(now); else { withMusic = false; beginGame(now); }
    }
    if (stage === 'absorb' && now - readyT > 1150) { stage = 'await'; placeHint(); tapHint.hidden = false; }
    if (stage === 'shrink' && now - shrinkT > (reduce ? 50 : 900)) startTutorial(now);
    if (stage === 'tutorial' && tutDoneT && now - tutDoneT > 1300) beginGame(now);
    const beat = ['calib', 'idle', 'wait', 'menu', 'absorb', 'await', 'shrink'].includes(stage) ? 0 : BEAT.at(now);
    if (stage === 'count' && beat >= RUN0) { stage = 'run'; say(I18N.t('¡Ya! Salta en cada marca naranja.', 'Go! Jump on every orange mark.')); }
    if (jumpAt !== null && beat - jumpAt >= 1) { if (queued) { jumpAt += 1; queued = false; } else jumpAt = null; }
    paintCue(beat);
    draw(now, beat);
  }
  // «¡Salta!» + íconos mientras la pelota avanza sin obstáculos; late con cada pulso y
  // se va dos pulsos antes del primer obstáculo.
  const cue = $('#jumpCue'), FIRST = RUN0 + BARS[0].search(/[^.]/);
  let cueOn = false;
  function paintCue(beat) {
    const on = (stage === 'count' || stage === 'run') && beat < FIRST - 2;
    if (on !== cueOn) { cueOn = on; cue.hidden = !on; if (on) cue.classList.remove('out'); }
    if (!on) { if (!cue.hidden) cue.hidden = true; return; }
    const ph = ((beat % 1) + 1) % 1;                       // fase dentro del pulso (0 = golpe)
    cue.style.setProperty('--hit', Math.max(0, 1 - ph * 3.2).toFixed(3));
    cue.style.setProperty('--ph', ph.toFixed(3));
    cue.classList.toggle('out', beat > FIRST - 3);           // último pulso: se desvanece
  }
  const themeAt = wb => {
    const s = Math.max(0, Math.min(THEMES.length - 1, Math.floor((wb - RUN0) / 16)));
    return { s, th: THEMES[s], prev: THEMES[Math.max(0, s - 1)], t: wb - RUN0 - s * 16 };
  };

  // Terreno con subidas y bajadas suaves; plano al inicio, cerca de cada puerta y al final.
  const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
  const terr = () => 0;   // suelo recto

  const mix = (hex, to, k) => { const h = hex.replace('#', ''), c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); return `rgb(${c.map((v, i) => Math.round(v + (to[i] - v) * k)).join(',')})`; };
  // Pelota plana: un solo color, sin brillos ni sombreado
  function sphere(x, y, rx, ry, color, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
  }
  let trail = [], plops = [];
  // «DESIGN» que salta como un plop al tocar una esfera
  function drawPlops(now, r) {
    plops = plops.filter(p => now - p.t < 900);
    for (const p of plops) {
      const k = (now - p.t) / 900;
      const s = k < 0.25 ? 1.25 * Math.sin((k / 0.25) * Math.PI / 2) : 1.25 - 0.25 * Math.min(1, (k - 0.25) / 0.2);   // crece, rebota y se asienta
      ctx.save(); ctx.globalAlpha = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
      ctx.translate(p.x, p.y - r * 1.2 - k * r * 2.2); ctx.scale(s, s);
      ctx.fillStyle = p.c;                                   // relleno sólido, sin contorno
      ctx.font = `${Math.round(r * 2.1)}px Anton, Impact, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('DESIGN', 0, 0);
      ctx.restore();
    }
  }

  // Puerta negra abierta (hueco naranja). close: 0 = abierta, 1 = cerrada.
  function drawDoor(x, base, g, th, final, close, part) {
    const { r, dw } = g, dh = r * 7.2, L = x - dw / 2, fw = Math.max(5, r * 0.36);
    if (part !== 'leaf') {
      if (final) { ctx.fillStyle = '#0a0a0b'; ctx.fillRect(L + dw + fw, 0, W, base + 3); }   // muro derecho
      ctx.fillStyle = '#EA5B0C'; ctx.fillRect(L, base - dh, dw, dh);
      ctx.fillStyle = '#0a0a0b';
      ctx.fillRect(L - fw, base - dh - fw, dw + fw * 2, fw); ctx.fillRect(L - fw, base - dh, fw, dh); ctx.fillRect(L + dw, base - dh, fw, dh);
      if (th.bg === '#0a0a0b') { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.strokeRect(L - fw, base - dh - fw, dw + fw * 2, dh + fw); }
    }
    if (part === 'frame') return;
    const k = smooth(close), hx = L - fw, lw = dw * 0.55, s = dh * 0.07 * (1 - k);
    const ex = hx - lw + (L + dw + fw - (hx - lw)) * k;                                       // borde libre de la hoja
    ctx.fillStyle = '#0a0a0b';
    ctx.beginPath(); ctx.moveTo(hx, base - dh); ctx.lineTo(ex, base - dh - s); ctx.lineTo(ex, base + s * 0.4); ctx.lineTo(hx, base); ctx.closePath(); ctx.fill();
    if (th.bg === '#0a0a0b') { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke(); }
  }

  function draw(now, beat) {
    const g = geo(), { r, gy, bx, ppb, jh, dw } = g;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (['calib', 'idle', 'menu', 'absorb', 'await', 'shrink'].includes(stage)) return drawCalib(now);

    // El camino corre hasta que la puerta final queda pegada al muro derecho; ahí se detiene.
    const stopWb = FINAL - (W - dw / 2 - Math.max(16, r) - bx) / ppb;
    const wb = enter ? frozenWb : stage === 'tutorial' ? -8 : Math.min(beat, stopWb);
    const ballX = enter ? enter.x : bx + Math.max(0, beat - stopWb) * ppb;
    const wAt = x => wb + (x - bx) / ppb;                 // pulso del mundo en una x de pantalla
    const ground = x => gy + terr(wAt(x));
    const { s, th, prev, t } = themeAt(wb);
    const hudfg = th.bg === '#0a0a0b' || th.bg === '#204B9B' ? '#ffffff' : '#0a0a0b';   // HUD solo en blanco o negro
    if (root.style.getPropertyValue('--hudfg') !== hudfg) root.style.setProperty('--hudfg', hudfg);
    if (root.style.getPropertyValue('--hudbg') !== th.bg) root.style.setProperty('--hudbg', th.bg);
    if (s !== lastSection && stage === 'run') { lastSection = s; if (s > 0) say(I18N.t(`Sección ${s + 1} de 6`, `Section ${s + 1} of 6`)); }

    ctx.fillStyle = s > 0 && t < 1.2 ? prev.bg : th.bg; ctx.fillRect(0, 0, W, H);
    if (s > 0 && t < 1.2) { ctx.fillStyle = th.bg; ctx.beginPath(); ctx.arc(bx, ground(bx) - r, Math.hypot(W, H) * Math.min(1, t / 1.2) ** 1.6, 0, 7); ctx.fill(); }
    let sx = 0, sy = 0;
    if (shake > 0) { sx = (Math.random() - .5) * shake; sy = (Math.random() - .5) * shake; shake *= 0.86; if (shake < .4) shake = 0; }
    ctx.translate(sx, sy);

    // La línea aparece a medida que la pelota avanza: se ve detrás, se desvanece bajo ella
    // y no existe adelante, así los obstáculos (y la pelota) parecen flotar.
    const hex = th.ink.replace('#', ''), rgb = [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16)).join(',');
    const lg = ctx.createLinearGradient(0, 0, W, 0), at = x => Math.max(0, Math.min(1, x / W));
    lg.addColorStop(0, `rgba(${rgb},0)`);
    lg.addColorStop(at(W * 0.06), `rgba(${rgb},.85)`);
    lg.addColorStop(at(ballX - W * 0.16), `rgba(${rgb},.85)`);
    lg.addColorStop(at(ballX - r * 0.5), `rgba(${rgb},.12)`);
    lg.addColorStop(at(ballX + r * 0.6), `rgba(${rgb},0)`);
    lg.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = lg;
    ctx.fillRect(0, gy - 1.5, W, 3);
    // Distancias: marcas tipo regla bajo la línea (una grande por pulso, pequeñas cada cuarto)
    const q0 = Math.floor((wb - bx / ppb) * 4) - 1, q1 = Math.ceil((wb + (W - bx) / ppb) * 4) + 1;
    for (let q = q0; q <= q1; q++) {
      const x = bx + (q / 4 - wb) * ppb, big = q % 4 === 0, mid = q % 2 === 0;
      ctx.fillRect(x - 1, gy + 4, 2, big ? 12 : mid ? 7 : 4);
    }
    const bob = x => reduce ? 0 : Math.sin(now / 900 + x * 0.013) * 3;   // flotan levemente

    // Puerta final
    const fx0 = bx + (FINAL - wb) * ppb;
    if (fx0 < W + dw * 3) drawDoor(fx0, gy + terr(FINAL), g, th, true, enter && enter.final ? enter.close : 0, enter && enter.final ? 'frame' : null);

    // Obstáculos y esferas, apoyados en el terreno
    const w = Math.min(r * 1.8, ppb * 0.32);
    for (const ev of events) {
      const x = bx + (ev.b + 0.5 - wb) * ppb;
      if (x < -80 || x > W + 80) continue;
      const base = gy + terr(ev.b + 0.5) - 2 + bob(ev.b * 40);
      if (ev.t === 'O') { if (!ev.got) { ctx.strokeStyle = th.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, base - r - jh, r * 0.7, 0, 7); ctx.stroke(); } continue; }
      const hgt = ev.t === 'T' ? r * 3.1 : r * 1.6;
      ctx.fillStyle = ev.t === 'T' ? th.tall : th.ink; ctx.globalAlpha = ev.hit ? 0.35 : 1;
      ctx.beginPath();
      if (ev.t === 'T') ctx.roundRect(x - w / 2, base - hgt, w, hgt + 2, [w / 2, w / 2, 0, 0]); else ctx.rect(x - w / 2, base - hgt, w, hgt + 2);
      ctx.fill(); ctx.globalAlpha = 1;
    }

    // Pelota (sigue el terreno; el salto se suma encima)
    const fr = beat - Math.floor(beat);
    let y = 0, sq = 1;
    if (jumpAt !== null && !enter) { const p = Math.min(1, Math.max(0, beat - jumpAt)); y = jh * 4 * p * (1 - p); }
    else if (!enter && (stage === 'count' || stage === 'run')) sq = 1 - 0.12 * Math.max(0, 1 - fr * 4);
    const floorY = ground(ballX), by = floorY - r - y;
    if (!enter) {
      for (const ev of events) {
        if (ev.done) continue;
        const dx = bx + (ev.b + 0.5 - wb) * ppb - ballX;
        if (dx < -(w / 2 + r)) { ev.done = true; continue; }
        if (Math.abs(dx) > w / 2 + r * 0.8) continue;
        if (ev.t === 'O') { if (Math.abs(by - (gy + terr(ev.b + 0.5) - r - jh)) < r * 1.7) { ev.got = ev.done = true; orbs++; addScore(50); updHud(); MUSIC.sfx('coin'); plops.push({ x: bx + (ev.b + 0.5 - wb) * ppb, y: gy + terr(ev.b + 0.5) - r - jh, t: now, c: th.bg === '#EA5B0C' ? '#ffffff' : '#EA5B0C' }); } }
        else if (y < (ev.t === 'T' ? r * 3.1 : r * 1.6)) { ev.hit = ev.done = true; hits++; combo = 0; shake = 10; updHud(); }
      }
      if (!enter && ballX >= fx0 - r * 0.2) startEnter(beat, fx0, wb, true, ballX, null);   // entra a la puerta
    }
    let br = r, bxx = ballX, bfloor = floorY;
    if (enter) {
      const k = Math.min(1, (beat - enter.b) / 0.6);
      bxx = enter.x; bfloor = gy;   // quieta adentro de la puerta, mismo tamaño y color
      enter.close = reduce ? 1 : Math.max(0, Math.min(1, (beat - enter.b - 0.6) / 0.8));
    }
    const lift = enter ? 0 : 4 + bob(9999);   // la pelota también flota un poco
    const cyBall = (enter ? bfloor : floorY) - br * sq - y - lift;
    const ballColor = th.ball;
    // Estela: posiciones anteriores en el mundo, que se quedan atrás mientras el camino corre
    if (!reduce) {
      trail.push({ w: wb, x: bxx, y: cyBall, r: br });
      if (trail.length > 9) trail.shift();
      for (let i = 0; i < trail.length - 1; i++) {
        const p = trail[i], tx = p.x - (wb - p.w) * ppb, k = (i + 1) / trail.length;
        sphere(tx, p.y, p.r * (0.55 + 0.45 * k), p.r * (0.55 + 0.45 * k), ballColor, 0.32 * k * k);
      }
    }
    sphere(bxx, cyBall, br * (2 - sq), br * sq, ballColor, 1);
    if (enter) drawDoor(enter.x, gy, g, th, true, enter.close, 'leaf');   // queda quieta adentro y la puerta se cierra

    drawPlops(now, r);

    // Al entrar, la hoja de la puerta se cierra por delante de la pelota
    if (enter) {
      if (beat - enter.b >= 1.8 || reduce) { ctx.setTransform(1, 0, 0, 1, 0, 0); finish(); return; }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  function startEnter(beat, x, wb, final, from, door) {
    enter = { b: beat, x, from, final, door, close: 0 }; frozenWb = wb; jumpAt = null; stage = 'enter';
    say(final ? I18N.t(`Llegaste a la puerta. Puntaje ${score}.`, `You reached the door. Score ${score}.`) : I18N.t(`Entraste por una puerta. Puntaje ${score}.`, `You went through a door. Score ${score}.`));
  }

  // El círculo naranja grande en el centro: ondas en cada toque y un punto negro por cada acierto
  function drawCalib(now) {
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    let cx = W / 2, cy = H * 0.46, R = Math.min(W, H) * 0.2;
    const ease = t => t * t * (3 - 2 * t);
    // Transición: el círculo absorbe los puntos (1,1 s); al tocarlo se encoge y viaja
    // hasta ser la pelota del juego.
    const absorbing = ['absorb', 'await', 'shrink'].includes(stage);
    const absorb = absorbing ? Math.min(1, (now - readyT) / 1100) : 0;
    const shrink = stage === 'shrink' ? ease(Math.min(1, (now - shrinkT) / 900)) : 0;
    const gg = geo(), Rt = gg.r, tx = gg.bx, ty = gg.gy - gg.r - 4;
    const R0 = R, cx0 = cx, cy0 = cy;
    cx = cx0 + (tx - cx0) * shrink; cy = cy0 + (ty - cy0) * shrink; R = R0 + (Rt - R0) * shrink;

    for (const w of ring) {
      const a = (now - w.t) / 1000; if (a > 1) continue;
      ctx.strokeStyle = w.ok ? '#EA5B0C' : '#bdbdbd'; ctx.globalAlpha = (1 - a) * (w.ok ? 1 : 0.7) * (1 - shrink); ctx.lineWidth = w.ok ? 4 : 2;
      ctx.beginPath(); ctx.arc(cx0, cy0, R0 * (1 + a * 1.4), 0, 7); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const lt = ring.length ? (now - ring[ring.length - 1].t) / 260 : 1;
    let lat = 0;
    if (MUSIC.playing && !reduce) { const mb = MUSIC.beat(now); lat = 0.05 * (1 - (mb - Math.floor(mb))) ** 3 * (1 - shrink); }
    else if (!reduce && stage === 'menu') lat = 0.02 * Math.sin(now / 700);
    const gulp = 0.1 * Math.sin(Math.PI * absorb);   // se infla un poco al tragarse los puntos
    // puntos negros (antes del círculo, así se ven entrar en él)
    const dr = Math.max(6, R0 * 0.07);
    dots.forEach((t, i) => {
      const k = Math.min(1, (now - t) / 260), s = k < 1 ? 1.35 * Math.sin(k * Math.PI / 2) - 0.35 * k : 1;
      const a = -Math.PI / 2 + i * Math.PI / 4 + absorb * 0.9;           // giran un poco mientras entran
      const rr = R0 * 1.55 * (1 - ease(absorb));
      const size = dr * Math.max(0, s) * (1 - 0.8 * absorb ** 3);
      if (absorb >= 1) return;
      ctx.fillStyle = '#0a0a0b'; ctx.beginPath(); ctx.arc(cx0 + Math.cos(a) * rr, cy0 + Math.sin(a) * rr, size, 0, 7); ctx.fill();
    });
    ctx.fillStyle = '#EA5B0C'; ctx.beginPath(); ctx.arc(cx, cy, R * (1 + 0.1 * Math.max(0, 1 - lt) * (1 - absorb) + lat + gulp * (1 - shrink)), 0, 7); ctx.fill();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  function finish() {
    stage = 'done'; cancelAnimationFrame(raf); root.classList.remove('running');
    onDone && onDone({ score, perfect, good, hits, orbs });
  }

  /* ---------- API ---------- */
  function onKey(e) {
    if (root.hidden) return;
    if (e.key === 'p' || e.key === 'P') { e.preventDefault(); setPause(!paused); return; }
    if (paused) { if (e.key === 'Escape') { e.preventDefault(); setPause(false); } return; }
    if (e.key === 'Escape') { e.preventDefault(); stop(); onDone && onDone(null, true); return; }
    if ([' ', 'ArrowUp', 'Enter', 'w', 'W'].includes(e.key) && !(e.target.closest && e.target.closest('a,button'))) { e.preventDefault(); if (!e.repeat) tap(); }
  }
  I18N.on(() => { const c = $('#calibText'); if (!c.hidden) c.textContent = I18N.t('Toca al ritmo', 'Tap to the beat'); });
  root.addEventListener('pointerdown', e => { if (e.target.closest('a,button,input,.orb,.orb-menu')) return; e.preventDefault(); tap(); });
  addEventListener('keydown', onKey);
  addEventListener('resize', resize);

  function show() { if (root.hidden) { root.hidden = false; resize(); } cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  // Primer acercamiento: solo el círculo naranja (el sitio pregunta con o sin música encima)
  function menu() { clearPause(); root.style.setProperty('--hudfg', '#0a0a0b'); tapHint.hidden = true; cue.hidden = true; cueOn = false; tut.hidden = true; show(); stage = 'menu'; ring.length = 0; dots = []; $('#calibText').hidden = true; root.classList.remove('running'); }
  function start(music, done) {
    MUSIC.sfxInit();   // prepara el audio para la monedita de arcade (con el primer toque)
    withMusic = music; onDone = done; attempt++;
    enter = null; trail = []; plops = []; $('#final').textContent = '';
    tapHint.hidden = true; tut.hidden = true;
    root.style.setProperty('--hudfg', '#0a0a0b');
    show(); startCalib();   // entrada al juego: tocar al ritmo; cada acierto deja un punto
    root.focus({ preventScroll: true });
  }
  function stop() { clearPause(); cancelAnimationFrame(raf); clearTimeout(calibTimer); tapHint.hidden = true; cue.hidden = true; cueOn = false; tut.hidden = true; stage = 'done'; root.classList.remove('running'); }
  return {
    start, stop, menu,
    get stage() { return stage; }, get events() { return events; }, get doors() { return doors; },
    get stats() { return { score, perfect, good, hits, orbs }; },
    set attempts(n) { attempt = n; }, get attempts() { return attempt; },
  };
})();
