/* =====================================================================
   ECOS DE OLVIDO — sección de la saga. El contenido está en ecos-config.js.
   Idioma: el mismo interruptor del portafolio (claro = español, oscuro = inglés).
   ===================================================================== */
(() => {
  const E = window.ECOS, $ = s => document.querySelector(s), html = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = o => (typeof o === 'string' ? { es: o, en: o } : o);
  // Texto en los dos idiomas: CSS muestra solo el del idioma activo
  const B = o => { o = L(o); return `<span class="es">${esc(o.es)}</span><span class="en" lang="en">${esc(o.en)}</span>`; };
  const prose = t => t.trim().split(/\n\s*\n/).map(p => p.trim() === '⁂'
    ? '<p class="orn" aria-hidden="true">⁂</p>'
    : `<p class="echo-in">${esc(p).replace(/\*([^*]+)\*/g, '<em>$1</em>')}</p>`).join('');
  const both = (o, cls = '') => `<div class="es ${cls}">${o.es}</div><div class="en ${cls}" lang="en">${o.en}</div>`;
  const hot = E.stores.find(s => s.url);
  const buy = cls => hot ? `<a class="epill ${cls}" href="${esc(hot.url)}" target="_blank" rel="noopener">${B({ es: 'Comprar en ' + L(hot.name).es, en: 'Buy on ' + L(hot.name).en })} <span aria-hidden="true">↗</span></a>` : '';
  const book = E.books[0];

  // Reloj pequeño, quieto en las 4:17
  const clock = `<svg class="clock" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/>${[...Array(12)].map((_, i) => `<line x1="20" y1="3.5" x2="20" y2="6" transform="rotate(${i * 30} 20 20)"/>`).join('')}<line class="h" x1="20" y1="20" x2="20" y2="10.5" transform="rotate(${4 * 30 + 17 * .5} 20 20)"/><line class="m" x1="20" y1="20" x2="20" y2="6.5" transform="rotate(${17 * 6} 20 20)"/></svg>`;

  $('#ecos').innerHTML = `
  <section class="es-page entry" id="entrada" aria-labelledby="eTitle">
    <p class="kicker">${B({ es: 'Saga literaria · ' + E.author, en: 'A literary saga · ' + E.author })}</p>
    <h1 class="entry-title" id="eTitle">${B(E.saga)}</h1>
    <div class="orbit">
      <button class="sun" id="sun" type="button" aria-describedby="echo" aria-label="Toca el círculo para escuchar un eco" data-en-label="Tap the circle to hear an echo"><span class="sun-core"></span></button>
      <span class="tap" aria-hidden="true"><i></i><i></i></span>
    </div>
    <p class="echo" id="echo" aria-live="polite"></p>
    <p class="entry-hint" id="hint">${B({ es: 'Toca el círculo', en: 'Tap the circle' })}</p>
    <a class="down" href="#saga" aria-label="Bajar a la saga" data-en-label="Scroll down to the saga">↓</a>
  </section>

  <section class="es-page saga" id="saga" aria-labelledby="sagaT">
    <h2 class="label" id="sagaT">${B({ es: 'La saga', en: 'The saga' })}</h2>
    <div class="books" role="tablist" aria-label="Libros de la saga" data-en-label="Books of the saga">
      ${E.books.map((b, i) => `<button class="bk${b.available ? ' on' : ''}" type="button" role="tab" id="bk${i}" aria-selected="${i === 0}" aria-controls="bkInfo" style="--c:${b.color || 'transparent'}"><span class="bk-n">${b.n}</span></button>`).join('')}
    </div>
    <div class="bk-info" id="bkInfo" role="tabpanel" aria-live="polite"></div>
  </section>

  <section class="es-page reflejo" id="reflejo" aria-labelledby="refT">
    <div class="ref-grid">
      <figure class="ref-cover"><img src="img/ecos1-1000.webp" srcset="img/ecos1-600.webp 600w, img/ecos1-1000.webp 1000w" sizes="(max-width:800px) 60vw, 30vw" width="1000" height="1600" alt="Portada de ECOS I · Reflejo" data-alt-en="Cover of ECHOES I · Reflection" loading="lazy" decoding="async"></figure>
      <div class="ref-text">
        <p class="label">ECOS I</p>
        <h2 class="ref-title" id="refT">${B(book.title)}</h2>
        <div class="mirror-wrap">${both({ es: E.synopsis.es.map(p => `<p class="mirror">${esc(p)}</p>`).join(''), en: E.synopsis.en.map(p => `<p class="mirror">${esc(p)}</p>`).join('') })}</div>
        <p class="facts">${B(E.facts)}</p>
        <p class="en-note en" lang="en">${esc(E.englishNote)}</p>
        <div class="ref-actions">${buy('solid')}<a class="epill" href="#anticipo">${B({ es: 'Leer el anticipo', en: 'Read the preview' })} <span aria-hidden="true">↓</span></a></div>
      </div>
    </div>
  </section>

  <section class="es-page anticipo" id="anticipo" aria-labelledby="antT">
    ${clock}
    <div class="read">
      <p class="label">${B({ es: 'Anticipo', en: 'Preview' })}</p>
      <h2 class="read-title" id="antT">${B(E.prologue.title)}</h2>
      <p class="en-note en" lang="en">${esc('Preview translated from the Spanish original.')}</p>
      ${both({ es: prose(E.prologue.es), en: prose(E.prologue.en) }, 'prose')}
      <p class="orn" aria-hidden="true">⁂</p>
      <button class="more" id="more" type="button" aria-expanded="false" aria-controls="cap1">${B({ es: 'Seguir leyendo', en: 'Keep reading' })}<small>${B(E.chapter.label)} · ${B(E.chapter.title)}</small><span class="plus" aria-hidden="true"></span></button>
      <div class="cap" id="cap1" hidden>
        <p class="label">${B(E.chapter.label)}</p>
        <h3 class="read-title">${B(E.chapter.title)}</h3>
        ${both({ es: prose(E.chapter.es), en: prose(E.chapter.en) }, 'prose')}
        <div class="cap-end">
          <p class="cont">${B({ es: 'Continúa en el libro.', en: 'Continues in the book.' })}</p>
          ${buy('solid')}
        </div>
      </div>
    </div>
  </section>

  <section class="es-page leer" id="leer" aria-labelledby="leerT">
    <h2 class="mega" id="leerT">${B({ es: 'Léelo', en: 'Read it' })}</h2>
    <p class="en-note en" lang="en">${esc(E.englishNote)}</p>
    <ul class="stores">
      ${E.stores.map(s => s.url
        ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${B(s.name)} <small>${B({ es: 'Comprar', en: 'Buy' })} ↗</small></a></li>`
        : `<li><span aria-disabled="true">${B(s.name)} <small>${B({ es: 'Próximamente', en: 'Coming soon' })}</small></span></li>`).join('')}
      <li class="pl"><a href="${esc(E.playlist)}" target="_blank" rel="noopener">${B({ es: 'Playlist · Ecos de olvido', en: 'Playlist · Echoes of Oblivion' })} <small>Spotify ↗</small></a></li>
    </ul>
    <a class="back" href="../#inicio">← ${B({ es: 'Volver al portafolio', en: 'Back to the portfolio' })}</a>
    <p class="legal">© 2026 llinas.design® · ${B({ es: 'Todos los derechos reservados', en: 'All rights reserved' })}</p>
  </section>`;

  /* ---------- Idioma ---------- */
  const sws = [...document.querySelectorAll('.mode-sw')];
  sws.forEach(s => s.addEventListener('click', () => I18N.toggle()));
  I18N.on(l => {
    document.title = l === 'en' ? 'Echoes of Oblivion — Llinas' : 'Ecos de olvido — Llinas';
    $('#barTitle').textContent = L(E.saga)[l];
    sws.forEach(s => s.setAttribute('aria-checked', String(l === 'en')));
    document.querySelectorAll('img[data-alt-en]').forEach(im => { im.dataset.altEs = im.dataset.altEs || im.alt; im.alt = l === 'en' ? im.dataset.altEn : im.dataset.altEs; });
    paintBook(); paintEcho();
  });

  /* ---------- 01 · Entrada: cada toque suelta una onda y un eco ---------- */
  const sun = $('#sun'), echo = $('#echo'), entry = $('#entrada');
  let taps = 0, shown = -1;
  function paintEcho() { echo.innerHTML = shown < 0 ? '' : B(E.echoes[shown]); }
  function ripple() {
    const r = document.createElement('span'); r.className = 'ring'; sun.parentNode.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  }
  sun.addEventListener('click', () => {
    if (entry.classList.contains('done')) { $('#saga').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); return; }
    ripple(); entry.classList.add('touched');
    shown = taps % E.echoes.length; taps++;
    echo.classList.remove('show'); void echo.offsetWidth; paintEcho(); echo.classList.add('show');
    if (taps === E.echoes.length) setTimeout(() => {
      entry.classList.add('done');
      setTimeout(() => { if (scrollY < innerHeight * .3) $('#saga').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }, 1300);
    }, 2600);
  });

  /* ---------- 02 · La saga ---------- */
  let sel = 0;
  const bks = [...document.querySelectorAll('.bk')];
  function paintBook() {
    const b = E.books[sel];
    bks.forEach((k, i) => k.setAttribute('aria-selected', String(i === sel)));
    $('#bkInfo').innerHTML = `<p class="bk-t">ECOS ${b.n} · ${B(b.title)}</p><p class="bk-l">${B(b.line)}</p><p class="bk-s">${b.available
      ? `<a href="#reflejo">${B({ es: 'Disponible', en: 'Available' })} →</a>`
      : B({ es: 'Próximamente', en: 'Coming soon' })}</p>`;
    bks.forEach((k, i) => k.setAttribute('aria-label', `ECOS ${E.books[i].n} · ${L(E.books[i].title)[I18N.lang]}`));
  }
  bks.forEach((k, i) => {
    k.addEventListener('click', () => { sel = i; paintBook(); });
    k.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); sel = (sel + d + bks.length) % bks.length; paintBook(); bks[sel].focus();
    });
  });

  /* ---------- 03 · Reflejo: la sinopsis entra en espejo y se endereza al mirarla ---------- */
  const mirrors = () => [...document.querySelectorAll(html.classList.contains('dark') ? '.en .mirror' : '.es .mirror')];
  function mirror() {
    const vh = innerHeight;
    mirrors().forEach(p => {
      if (p.matches(':hover') || p.classList.contains('clear')) { p.style.setProperty('--m', 1); return; }
      const t = p.getBoundingClientRect().top;
      const k = Math.max(0, Math.min(1, (vh * .92 - t) / (vh * .38)));
      p.style.setProperty('--m', k);
      if (k >= 1) p.classList.add('clear');
    });
  }
  if (!RM) { addEventListener('scroll', () => requestAnimationFrame(mirror), { passive: true }); addEventListener('resize', mirror); I18N.on(mirror); mirror(); }
  else html.classList.add('rm');

  /* ---------- 04 · Anticipo: las frases llegan como ecos ---------- */
  const io = 'IntersectionObserver' in window && !RM ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' }) : null;
  document.querySelectorAll('.echo-in').forEach(p => io ? io.observe(p) : p.classList.add('in'));

  const more = $('#more'), cap = $('#cap1');
  more.addEventListener('click', () => {
    const open = cap.hidden;
    cap.hidden = !open; more.setAttribute('aria-expanded', String(open));
    if (open) cap.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  });

  I18N.apply();

  /* ---------- Música en eco ----------
     La canción del portafolio, lejana: retardo con repeticiones, filtro y una reverberación.
     Si se llegó deslizando con la música sonando, sigue desde el mismo punto. */
  const SND = (() => {
    let audio = null, ac = null, master = null, on = false;
    const btn = $('#snd');
    let pref = { t: 0, vol: .8 };
    try { const v = parseFloat(localStorage.getItem('llinas-vol')); if (!isNaN(v)) pref.vol = v; } catch (e) {}
    function build() {
      if (audio) return;
      audio = new Audio('../audio/llinas-intro.mp4'); audio.loop = true; audio.preload = 'auto';
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        const src = ac.createMediaElementSource(audio);
        master = ac.createGain(); master.gain.value = 0;
        const dry = ac.createGain(); dry.gain.value = .32;
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500;
        const d = ac.createDelay(2); d.delayTime.value = .38;
        const fb = ac.createGain(); fb.gain.value = .55;
        const dl = ac.createBiquadFilter(); dl.type = 'lowpass'; dl.frequency.value = 1100;
        const wet = ac.createGain(); wet.gain.value = .55;
        // reverberación: respuesta de ruido que se apaga en ~3 s
        const len = ac.sampleRate * 3, ir = ac.createBuffer(2, len, ac.sampleRate);
        for (let c = 0; c < 2; c++) { const ch = ir.getChannelData(c); for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
        const cv = ac.createConvolver(); cv.buffer = ir; const rv = ac.createGain(); rv.gain.value = .5;
        src.connect(lp); lp.connect(dry); dry.connect(master);
        lp.connect(d); d.connect(dl); dl.connect(fb); fb.connect(d); dl.connect(wet); wet.connect(master);
        lp.connect(cv); cv.connect(rv); rv.connect(master);
        master.connect(ac.destination);
      } catch (e) { ac = null; }
    }
    function paint() { btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('on', on); }
    async function play(fromT) {
      build();
      if (fromT != null) try { audio.currentTime = fromT; } catch (e) {}
      try {
        if (ac && ac.state === 'suspended') await ac.resume();
        await audio.play(); on = true;
        const v = pref.vol || .8;
        if (ac) { master.gain.cancelScheduledValues(ac.currentTime); master.gain.setValueAtTime(master.gain.value, ac.currentTime); master.gain.linearRampToValueAtTime(v, ac.currentTime + 2.5); }
        else audio.volume = v * .5;
      } catch (e) { on = false; btn.classList.add('ask'); }
      paint();
    }
    function stop() {
      if (!audio) return; on = false; paint();
      if (ac) { master.gain.setTargetAtTime(0, ac.currentTime, .4); setTimeout(() => { if (!on) audio.pause(); }, 1600); } else audio.pause();
    }
    btn.addEventListener('click', () => { btn.classList.remove('ask'); on ? stop() : play(); });
    return { play, get on() { return on; } };
  })();
  try {
    const m = JSON.parse(sessionStorage.getItem('ecos-music') || 'null'); sessionStorage.removeItem('ecos-music');
    if (m && m.vol > 0 && Date.now() - m.at < 15000) SND.play(m.t + (Date.now() - m.at) / 1000);
  } catch (e) {}

  /* ---------- Llegada desde el portafolio (barra deslizable): aparece desde el negro ---------- */
  let fromSlide = false;
  try { fromSlide = sessionStorage.getItem('ecos-in') === '1'; sessionStorage.removeItem('ecos-in'); } catch (e) {}
  if (fromSlide && !RM) {
    const v = document.createElement('div'); v.className = 'veil-in'; document.body.appendChild(v);
    html.classList.add('arrive');
    requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.add('off'); html.classList.add('arrived'); }));
    setTimeout(() => v.remove(), 2200);
  }
})();
