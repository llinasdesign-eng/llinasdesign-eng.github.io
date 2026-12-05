/* =====================================================================
   ECOS DE OLVIDO — sección de la saga. El contenido está en ecos-config.js.
   Mismo sistema visual del portafolio (Anton · Poppins · Instrument Serif,
   palabras en las esquinas, botones «pill»). Idioma: el mismo interruptor
   del portafolio (claro = español, oscuro = inglés).
   ===================================================================== */
(() => {
  const E = window.ECOS, $ = s => document.querySelector(s), html = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = o => (typeof o === 'string' ? { es: o, en: o } : o);
  // Texto en los dos idiomas: CSS muestra solo el del idioma activo
  const B = o => { o = L(o); return `<span class="es">${esc(o.es)}</span><span class="en" lang="en">${esc(o.en)}</span>`; };
  // Prosa: párrafos que aparecen al hacer scroll; ⁂ (cambio de escena) = un silencio, sin signo
  const prose = t => t.trim().split(/\n\s*\n/).map(p => p.trim() === '⁂'
    ? '<p class="gap" aria-hidden="true"></p>'
    : `<p class="rv">${esc(p).replace(/\*([^*]+)\*/g, '<em>$1</em>')}</p>`).join('');
  const both = (o, cls = '') => `<div class="es ${cls}">${o.es}</div><div class="en ${cls}" lang="en">${o.en}</div>`;
  const hot = E.stores.find(s => s.url);
  const buy = cls => hot ? `<a class="pill solid ${cls}" href="${esc(hot.url)}" target="_blank" rel="noopener">${B({ es: 'Comprar en ' + L(hot.name).es, en: 'Buy on ' + L(hot.name).en })}&nbsp;↗</a>` : '';
  const book = E.books[0];
  const synP = i => both({ es: `<p class="rv">${esc(E.synopsis.es[i])}</p>`, en: `<p class="rv">${esc(E.synopsis.en[i])}</p>` }, i ? 'ref-col' : 'ref-lead');

  $('#ecos').innerHTML = `
  <section class="page entry" id="entrada" aria-labelledby="eTitle">
    <span class="w tl">${B({ es: 'Saga literaria', en: 'A literary saga' })}</span>
    <h1 class="sr-only" id="eTitle">${B(E.saga)}</h1>
    <div class="orbit">
      <button class="sun" id="sun" type="button" aria-describedby="echo" aria-label="Toca el círculo" data-en-label="Tap the circle"></button>
      <span class="pulse" aria-hidden="true"><i></i><i></i></span>
    </div>
    <p class="echo" id="echo" aria-live="polite"></p>
    <p class="w bl hint" id="hint" data-s="0" aria-live="polite"><span class="h1">${B({ es: 'Toca el círculo', en: 'Tap the circle' })}</span><span class="h2">${B({ es: 'Arrastra el círculo', en: 'Drag the circle' })}</span></p>
    <button class="skip-cue" id="skip" type="button" hidden><span class="sk-t">${B({ es: 'Saltar intro', en: 'Skip intro' })}</span><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12h34M27 3l9 9-9 9"/></svg></button>
    <a class="down" href="#saga" aria-label="Bajar a la saga" data-en-label="Scroll down to the saga">↓</a>
  </section>

  <section class="page saga" id="saga" aria-labelledby="sagaT">
    <h2 class="w tl rv" id="sagaT">${B({ es: 'La saga', en: 'The saga' })}</h2>
    <div class="saga-in">
      <div class="books rv" role="tablist" aria-label="Libros de la saga" data-en-label="Books of the saga">
        ${E.books.map((b, i) => `<button class="bk${b.available ? ' on' : ''}" type="button" role="tab" id="bk${i}" aria-selected="${i === 0}" aria-controls="bkInfo"><span class="bk-n">${b.n}</span></button>`).join('')}
      </div>
      <div class="bk-info" id="bkInfo" role="tabpanel" aria-live="polite"></div>
    </div>
  </section>

  <section class="page reflejo" id="reflejo" aria-labelledby="refT">
    <span class="w tl rv">ECOS I</span>
    <div class="ref-in">
      <h2 class="mega rv" id="refT">${B(book.title)}</h2>
      ${synP(0)}
      <div class="ref-row">
        ${E.synopsis.es.slice(1).map((_, i) => synP(i + 1)).join('')}
        <div class="ref-side">
          <p class="facts rv">${B(E.facts)}</p>
          <p class="en-note en rv" lang="en">${esc(E.englishNote)}</p>
          <div class="actions rv">${buy('')}<a class="pill" href="#anticipo">${B({ es: 'Leer el anticipo', en: 'Read the preview' })}&nbsp;↓</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="page anticipo" id="anticipo" aria-labelledby="antT">
    <span class="w tl rv">${B({ es: 'Anticipo', en: 'Preview' })}</span>
    <div class="read">
      <h2 class="read-title rv" id="antT">${B(E.prologue.title)}</h2>
      <p class="en-note en rv" lang="en">${esc('Preview translated from the Spanish original.')}</p>
      ${both({ es: prose(E.prologue.es), en: prose(E.prologue.en) }, 'prose')}
      <button class="more rv" id="more" type="button" aria-expanded="false" aria-controls="cap1"><span class="more-t">${B({ es: 'Seguir leyendo', en: 'Keep reading' })}</span><small>${B(E.chapter.label)} · ${B(E.chapter.title)}</small><span class="plus" aria-hidden="true"></span></button>
      <div class="cap" id="cap1" hidden>
        <p class="cap-label rv">${B(E.chapter.label)}</p>
        <h3 class="read-title rv">${B(E.chapter.title)}</h3>
        ${both({ es: prose(E.chapter.es), en: prose(E.chapter.en) }, 'prose')}
        <div class="cap-end">
          <p class="cont rv">${B({ es: 'Continúa en el libro.', en: 'Continues in the book.' })}</p>
          <div class="rv">${buy('')}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="page leer" id="leer" aria-labelledby="leerT">
    <span class="w tl rv">${B({ es: 'Dónde leerlo', en: 'Where to read it' })}</span>
    <div class="leer-in">
      <h2 class="mega rv" id="leerT">${B({ es: 'Léelo', en: 'Read it' })}</h2>
      <p class="en-note en rv" lang="en">${esc(E.englishNote)}</p>
      <ul class="clist">
        ${E.stores.map(s => s.url
          ? `<li class="rv"><a href="${esc(s.url)}" target="_blank" rel="noopener">${B(s.name)} <small>${B({ es: 'Comprar', en: 'Buy' })} ↗</small></a></li>`
          : `<li class="rv"><span aria-disabled="true">${B(s.name)} <small>${B({ es: 'Próximamente', en: 'Coming soon' })}</small></span></li>`).join('')}
        <li class="rv"><a href="${esc(E.playlist)}" target="_blank" rel="noopener">${B({ es: 'Playlist · Ecos de olvido', en: 'Playlist · Echoes of Oblivion' })} <small>Spotify ↗</small></a></li>
      </ul>
      <a class="pill rv" href="../index.html#inicio">←&nbsp;${B({ es: 'Volver al portafolio', en: 'Back to the portfolio' })}</a>
    </div>
    <p class="legal">© 2026 llinas.design® · ${B({ es: 'Todos los derechos reservados', en: 'All rights reserved' })}</p>
  </section>`;

  /* ---------- Idioma ---------- */
  const sws = [...document.querySelectorAll('.mode-sw')];
  sws.forEach(s => s.addEventListener('click', () => I18N.toggle()));
  I18N.on(l => {
    document.title = l === 'en' ? 'Echoes of Oblivion — Llinas' : 'Ecos de olvido — Llinas';
    $('#barTitle').textContent = L(E.saga)[l];
    sws.forEach(s => s.setAttribute('aria-checked', String(l === 'en')));
    paintBook(); paintEcho(); reveal();
  });

  /* ---------- 01 · Entrada ----------
     Primero solo el círculo, que aparece despacio y late. Al tocarlo, los mensajes
     llegan uno a uno; cuando terminan, aparecen la barra y el resto de la página.
     Después, cada toque suelta una onda y vuelve a decir una de las frases. */
  const sun = $('#sun'), echo = $('#echo'), entry = $('#entrada'), orbit = $('.orbit');
  let shown = -1, taps = 0, playing = false;
  const intro = html.classList.contains('intro');
  function paintEcho() { echo.innerHTML = shown < 0 ? '' : B(E.echoes[shown]); }
  function ripple() {
    if (RM) return;
    [0, 320].forEach(d => setTimeout(() => {
      const r = document.createElement('span'); r.className = 'ring'; orbit.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    }, d));
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function say(i, keep) {
    shown = i; echo.classList.remove('show', 'hide'); void echo.offsetWidth; paintEcho(); echo.classList.add('show');
    const read = RM ? 1500 : 2200 + L(E.echoes[i])[I18N.lang].length * 55;
    await wait(read);
    if (!keep) { echo.classList.add('hide'); await wait(RM ? 0 : 1100); }
  }
  let introDone = false;
  function openPage(complete) {
    if (introDone) return; introDone = true;
    if (complete) try { localStorage.setItem('ecos-visto', '1'); } catch (e) {}
    html.classList.remove('intro', 'reading'); html.classList.add('opened');
    playing = false; reveal(); startHint();
  }
  async function runIntro() {
    playing = true; html.classList.add('reading');
    // espera a que carguen las letras, para que las frases no cambien de forma al aparecer
    try { await Promise.race([document.fonts.ready, wait(2500)]); } catch (e) {}
    for (let i = 0; i < E.echoes.length; i++) { if (introDone) return; await say(i, i === E.echoes.length - 1); }
    openPage(true);
  }
  /* Saltar la animación: solo para quien ya la vio una vez (flecha abajo a la izquierda) */
  const skip = $('#skip');
  let seen = false; try { seen = localStorage.getItem('ecos-visto') === '1'; } catch (e) {}
  if (intro && seen) skip.hidden = false;
  skip.addEventListener('click', () => {
    const ho = $('#handoff'); if (ho) { ho.getAnimations().forEach(a => a.finish()); }
    html.classList.add('handed'); html.classList.remove('handoff');
    skip.classList.add('gone'); openPage(false);
  });
  /* Pista: «Toca el círculo» → «Arrastra el círculo» → desaparece. Se muestra una sola vez:
     cambia al tocar (o a los 4 s) y se va al arrastrar (o a los 5 s). */
  const hint = $('#hint'); let hintT = 0;
  function hintStep(n) { clearTimeout(hintT); if (+hint.dataset.s > n && n) return; hint.dataset.s = n;
    if (n === 1) hintT = setTimeout(() => hintStep(2), 4000);
    if (n === 2) hintT = setTimeout(() => hintStep(3), 5000); }
  function startHint() { setTimeout(() => hintStep(1), RM ? 0 : 900); }
  sun.addEventListener('click', () => {
    if (dragged) { dragged = false; return; }   // fue un arrastre, no un toque
    ripple();
    if (html.classList.contains('intro')) { if (!playing) runIntro(); return; }
    entry.classList.add('touched'); if (hint.dataset.s === '1') hintStep(2);
    shown = taps % E.echoes.length; taps++;
    echo.classList.remove('show', 'hide'); void echo.offsetWidth; paintEcho(); echo.classList.add('show');
  });
  // Llegada deslizando desde el portafolio: el círculo continúa desde donde quedó la bolita
  // (mismo punto, mismo tamaño) y crece hasta su lugar en un solo movimiento, sin saltos.
  if (html.classList.contains('handoff')) {
    const ho = $('#handoff');
    requestAnimationFrame(() => {
      const end = sun.getBoundingClientRect(), cs = getComputedStyle(html);
      const sx = parseFloat(cs.getPropertyValue('--hx')), sy = parseFloat(cs.getPropertyValue('--hy')), ss = parseFloat(cs.getPropertyValue('--hs'));
      Object.assign(ho.style, { left: end.left + 'px', top: end.top + 'px', width: end.width + 'px', height: end.height + 'px' });
      const from = `translate(${sx - end.left}px, ${sy - end.top}px) scale(${ss / end.width})`;
      const anim = ho.animate([{ transform: from }, { transform: 'none' }], { duration: RM ? 0 : 5000, easing: 'cubic-bezier(.45,0,.15,1)', fill: 'both' });
      anim.finished.then(() => { html.classList.add('handed'); html.classList.remove('handoff'); ho.remove(); });
    });
  }
  /* ---------- Después de las frases: el círculo se puede arrastrar por toda la página ----------
     Mantiene su tamaño. Todo lo que queda debajo se ve blanco sobre el naranja (texto negro,
     texto naranja y formas). Si se suelta y nadie lo toca por 7 s, vuelve solo a su lugar. */
  let dragged = false, lens = null, lensBf = null, homeTimer = 0;
  const HOME_MS = 7000;
  function makeLens() {
    const r = sun.getBoundingClientRect();
    // dos piezas que se mueven juntas: el filtro de lo que hay detrás y el naranja que lo tiñe
    lens = document.createElement('div'); lens.className = 'lens'; lens.setAttribute('aria-hidden', 'true');
    lensBf = document.createElement('div'); lensBf.className = 'lens-bf'; lensBf.setAttribute('aria-hidden', 'true');
    for (const el of [lensBf, lens]) Object.assign(el.style, { width: r.width + 'px', height: r.height + 'px' });
    lens.dataset.x = r.left; lens.dataset.y = r.top; place(r.left, r.top);
    document.body.appendChild(lensBf); document.body.appendChild(lens); sun.classList.add('lifted');
    lens.addEventListener('pointerdown', e => grab(e, lens));
  }
  // posición con transform (la mueve la tarjeta gráfica, sin recalcular la página)
  function place(x, y) {
    lens.dataset.x = x; lens.dataset.y = y;
    const t = `translate3d(${x}px,${y}px,0)`; lens.style.transform = t; lensBf.style.transform = t;
  }
  function mode(c) { for (const el of [lens, lensBf]) { el.classList.remove('home', 'drag'); if (c) el.classList.add(c); } }
  function goHome() {
    if (!lens) return;
    const r = sun.getBoundingClientRect(), l = lens, b = lensBf;
    mode('home'); place(r.left, r.top);
    setTimeout(() => { if (lens !== l) return; l.remove(); b.remove(); lens = null; lensBf = null; sun.classList.remove('lifted'); }, RM ? 0 : 1300);
  }
  function grab(e, from) {
    if (html.classList.contains('intro') || e.button > 0) return;
    clearTimeout(homeTimer);
    const sx = e.clientX, sy = e.clientY;
    let moving = false, ox = 0, oy = 0, lw = 0, mraf = 0;
    let startLeft = null, startTop = null;
    if (lens) { const rr = lens.getBoundingClientRect(); startLeft = rr.left; startTop = rr.top; mode(''); place(startLeft, startTop); }
    try { from.setPointerCapture(e.pointerId); } catch (_) {}
    const move = ev => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!moving && Math.hypot(dx, dy) < 6) return;
      if (!moving) { moving = true; dragged = true; if (+hint.dataset.s >= 1 && hint.dataset.s !== '3') hintStep(3); if (!lens) makeLens(); ox = +lens.dataset.x; oy = +lens.dataset.y; if (startLeft != null) { ox = startLeft; oy = startTop; } mode('drag'); lw = lens.offsetWidth; }
      const nx = Math.max(-lw / 2, Math.min(innerWidth - lw / 2, ox + dx)), ny = Math.max(-lw / 2, Math.min(innerHeight - lw / 2, oy + dy));
      cancelAnimationFrame(mraf); mraf = requestAnimationFrame(() => place(nx, ny));
    };
    const up = () => {
      from.removeEventListener('pointermove', move); from.removeEventListener('pointerup', up); from.removeEventListener('pointercancel', up);
      if (lens) { mode(''); homeTimer = setTimeout(goHome, HOME_MS); }
      if (!moving) dragged = false;
    };
    from.addEventListener('pointermove', move); from.addEventListener('pointerup', up); from.addEventListener('pointercancel', up);
  }
  sun.addEventListener('pointerdown', e => grab(e, sun));
  // Esc salta la entrada (accesibilidad)
  addEventListener('keydown', e => { if (e.key === 'Escape' && html.classList.contains('intro')) skip.click(); });

  /* ---------- 02 · La saga ---------- */
  let sel = 0;
  const bks = [...document.querySelectorAll('.bk')];
  function paintBook() {
    const b = E.books[sel];
    bks.forEach((k, i) => { k.setAttribute('aria-selected', String(i === sel)); k.setAttribute('aria-label', `ECOS ${E.books[i].n} · ${L(E.books[i].title)[I18N.lang]}`); });
    const info = $('#bkInfo');
    info.innerHTML = `<p class="bk-t">ECOS ${b.n} · ${B(b.title)}</p><p class="bk-l">${B(b.line)}</p><p class="bk-s">${b.available
      ? `<a href="#reflejo">${B({ es: 'Disponible', en: 'Available' })} →</a>`
      : B({ es: 'Próximamente', en: 'Coming soon' })}</p>`;
    info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
  }
  bks.forEach((k, i) => {
    k.addEventListener('click', () => { sel = i; paintBook(); });
    k.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); sel = (sel + d + bks.length) % bks.length; paintBook(); bks[sel].focus();
    });
  });

  /* ---------- Todos los textos aparecen como ecos al hacer scroll ---------- */
  const io = 'IntersectionObserver' in window && !RM ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' }) : null;
  function reveal() { document.querySelectorAll('.rv:not(.in)').forEach(p => io ? io.observe(p) : p.classList.add('in')); }

  const more = $('#more'), cap = $('#cap1');
  more.addEventListener('click', () => {
    const open = cap.hidden, top0 = more.getBoundingClientRect().top;
    cap.hidden = !open; more.setAttribute('aria-expanded', String(open));
    if (!open) { html.style.scrollBehavior = 'auto'; scrollBy(0, more.getBoundingClientRect().top - top0); html.style.scrollBehavior = ''; }
    if (open) { reveal(); cap.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }
  });

  /* ---------- Música de Ecos de olvido ----------
     La canción tal cual, sin filtros. Si se llegó deslizando con música, sigue desde el segundo
     exacto en que iba durante el cruce y sigue subiendo hasta el volumen elegido. */
  /* Música de Ecos: el botón reproduce o pausa; el volumen se ajusta en la cápsula que aparece
     al pasar el cursor (o al tocar el botón en pantallas táctiles). El volumen de Ecos es propio
     ('ecos-vol'): no depende de si la música del portafolio quedó silenciada. */
  const SND = (() => {
    const btn = $('#snd'), box = $('#sndBox'), slider = $('#sndVol');
    let audio = null, ac = null, g = null, on = false, armed = null, closeT = 0;
    const clamp = v => Math.max(0, Math.min(1, v));
    let v = (() => { try { const x = parseFloat(localStorage.getItem('ecos-vol')); return isNaN(x) ? .8 : clamp(x); } catch (e) { return .8; } })();
    function paintVol() { slider.value = v; slider.style.setProperty('--v', v * 100 + '%'); }
    // En computador y Android el volumen se maneja en el propio audio (siempre suena).
    // Solo en iPhone/iPad, donde el audio no deja cambiar su volumen, se usa Web Audio.
    const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let rampT = 0;
    function build() {
      if (audio) return;
      audio = new Audio('audio/ecos-de-olvido.m4a'); audio.loop = true; audio.preload = 'auto';
      if (IOS) try { ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaElementSource(audio); g = ac.createGain(); g.gain.value = 0; src.connect(g); g.connect(ac.destination); }
      catch (e) { ac = null; }
      if (!ac) audio.volume = 0;
    }
    function ramp(to, sec, from) {
      if (ac) { const now = ac.currentTime; g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(from != null ? from : g.gain.value, now); g.gain.linearRampToValueAtTime(to, now + sec); return; }
      if (!audio) return;
      clearTimeout(rampT);
      const a = from != null ? from : audio.volume, b = clamp(to), t0 = performance.now(), ms = sec * 1000;
      const step = () => { const k = Math.min(1, (performance.now() - t0) / ms); audio.volume = clamp(a + (b - a) * k); if (k < 1) rampT = setTimeout(step, 30); };
      step();
    }
    function paint() { btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('on', on); }
    // Si el navegador no deja sonar sin un toque, la música arranca con el primer toque o tecla en Ecos.
    function arm(fn) {
      disarm(); armed = () => { disarm(); fn(); };
      ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, armed, { capture: true, passive: true }));
    }
    function disarm() { if (!armed) return; ['pointerdown', 'keydown', 'touchend'].forEach(t => removeEventListener(t, armed, { capture: true })); armed = null; }
    function play(fromT, fromK, fromAt) {
      build(); disarm();
      if (fromT != null) try { const d = audio.duration || 199.45; audio.currentTime = (fromT + (fromAt ? (Date.now() - fromAt) / 1000 : 0)) % d; } catch (e) {}   // en bucle: si pasa del final, sigue desde el inicio
      if (ac && ac.state !== 'running') ac.resume().catch(() => {});
      const p = audio.play();
      const ok = () => {
        if (ac && ac.state !== 'running') {        // el audio corre pero el navegador aún no deja sonar: espera un toque
          btn.classList.add('ask'); on = true; paint();
          arm(() => { ac.resume().then(() => { btn.classList.remove('ask'); ramp(v, 1.6, 0); }).catch(() => {}); });
          return;
        }
        on = true; btn.classList.remove('ask'); paint();
        if (fromK != null) { ramp(v * fromK, .25, 0); setTimeout(() => on && ramp(v, 3.5), 260); }   // retoma el nivel del cruce y sigue subiendo
        else ramp(v, 1.6, 0);
      };
      const fail = () => {
        on = false; btn.classList.add('ask'); paint();
        if (fromT != null) { const t0 = Date.now(), base = audio.currentTime; arm(() => play(base, fromK, t0)); }
      };
      if (p && p.then) p.then(() => setTimeout(ok, ac && ac.state !== 'running' ? 120 : 0), fail); else ok();
    }
    function stop() {
      disarm(); btn.classList.remove('ask');
      if (!audio) return; on = false; paint(); ramp(0, .6);
      setTimeout(() => { if (!on) audio.pause(); }, 650);
    }
    const touch = matchMedia('(hover:none)').matches;
    function openPop() { if (!touch) return; box.classList.add('open'); clearTimeout(closeT); closeT = setTimeout(() => box.classList.remove('open'), 3500); }
    btn.addEventListener('click', e => { e.stopPropagation(); (on && !btn.classList.contains('ask')) ? stop() : play(); openPop(); });
    slider.addEventListener('input', () => {
      v = clamp(+slider.value); paintVol(); try { localStorage.setItem('ecos-vol', v); } catch (e) {}
      if (on && !btn.classList.contains('ask') && ac) { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(v, ac.currentTime, .03); }
      else if (on && audio && !ac) { clearTimeout(rampT); audio.volume = v; }
      openPop();
    });
    document.addEventListener('pointerdown', e => { if (touch && !box.contains(e.target)) box.classList.remove('open'); });
    paintVol(); paint();
    return { play };
  })();
  try {
    const m = JSON.parse(sessionStorage.getItem('ecos-song') || 'null'); sessionStorage.removeItem('ecos-song'); sessionStorage.removeItem('ecos-music');
    if (m && Date.now() - m.at < 15000) SND.play(m.t, m.k, m.at);
  } catch (e) {}

  try { sessionStorage.removeItem('ecos-in'); } catch (e) {}
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="../"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || RM) return;
    e.preventDefault(); const v = document.createElement('div'); v.className = 'veil-out'; document.body.appendChild(v);
    requestAnimationFrame(() => v.classList.add('on')); setTimeout(() => { location.href = a.href; }, 480);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.veil-out').forEach(v => v.remove()); });

  I18N.apply(); reveal();
})();
