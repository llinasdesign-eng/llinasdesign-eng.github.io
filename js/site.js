/* =====================================================================
   Portafolio: portada + una página por fotografía + sobre mí + contacto.
   - Scroll cinematográfico: cada foto queda fija mientras aparece y se va.
     Scroll rápido = avanza más y sin desvanecido.
   - Pelota negra: recorre en bucle bajo LLINAS y huye del cursor por todo el sitio.
   - Círculo que palpita: menú de contacto, redes y Sound (Spotify).
   Rutas por #id (#inicio, #f01…#f20, #sobre, #contacto).
   ===================================================================== */
{
  const $ = s => document.querySelector(s);
  const body = document.body, root = document.documentElement, C = window.CONFIG;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = t => 1 - (1 - t) ** 3, easeIn = t => t * t;
  const { t: T, tx: TX } = I18N;   // T('español','english') · TX = HTML que cambia con el idioma

  /* ---------- Construcción de páginas ---------- */
  const total = PAGES.length + 4;   // portada + fotos + sobre mí + metodología + contacto
  const photo = (p, i) => {
    const sizes = p.layout === 'small' ? '(max-width:800px) 60vw, 34vw' : '(max-width:800px) 90vw, 60vw';
    const lazy = i === 0 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    if (p.img) return `<img src="img/${p.img}-1400.webp" srcset="img/${p.img}-720.webp 720w, img/${p.img}-1400.webp 1400w, img/${p.img}-2000.webp 2000w" sizes="${sizes}" alt="${esc(p.alt || '')}" ${lazy}>`;
    if (p.src) return `<img src="${esc(p.src)}" alt="${esc(p.alt || '')}" ${lazy}>`;
    return '';
  };
  const pageHTML = (p, i) => {
    const n = pad(i + 1), has = !!(p.img || p.src);
    const words = p.words && p.words.length ? p.words : has ? [] : ['—', '—', '—'], wEs = p.wordsEs || words;
    const title = has ? (p.name || words.join(' · ') || `Fotografía ${n}`) : `Espacio para fotografía ${n}`;
    const corners = ['tl', 'tr', 'bl'].map((c, k) => words[k] ? `<span class="w ${c}" data-es="${esc(wEs[k] || words[k])}" data-en="${esc(words[k])}">${esc(T(wEs[k] || words[k], words[k]))}</span>` : '').join('');
    const bgc = /^#[0-9a-f]{3,8}$/i.test(p.bgColor || '') ? ` style="--bg:${p.bgColor}"` : '';
    return `<section class="page photo bg-${p.bg || 'white'} lay-${p.layout || 'frame'}${p.anchor === 'right' ? ' anchor-right' : ''}${has ? '' : ' empty'}" id="f${n}"${bgc} aria-label="${n}. ${esc(title)}" data-en-label="${n}. ${esc(p.nameEn || title)}">
      <div class="stage">${corners}
        <figure class="ph">${has ? photo(p, i) : `<span class="ph-label">Espacio para fotografía ${n}</span>`}</figure>
      </div>
    </section>`;
  };
  const link = c => c.href(c.value);
  const contactRows = C.contact.map(c => c.value
    ? `<li><a href="${esc(link(c))}"${link(c).startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${TX(c.label, c.labelEn)}<small>${esc(c.value)}</small></a></li>`
    : `<li><span>${TX(c.label, c.labelEn)}<small class="pending">${TX('pendiente', 'pending')}</small></span></li>`).join('')
    + `<li><a href="${esc(C.playlist.url)}" target="_blank" rel="noopener">Sound<small>Spotify ↗</small></a></li>`;

  $('#pages').innerHTML = `
    <section class="page cover" id="inicio" aria-labelledby="coverName">
      <div class="stage">
        <h2 class="cover-name" id="coverName" tabindex="-1" aria-label="${esc(C.coverWord || C.name)}">${[...(C.coverWord || C.name)].map((c, i) => `<span class="ch" aria-hidden="true" style="transition-delay:${i * 60}ms">${esc(c)}</span>`).join('')}</h2>
        <div class="cover-score" id="coverScore" hidden>
          <p id="scoreLine" role="status"></p>
          <button class="pill solid small" id="playAgain" type="button">${TX('Jugar de nuevo', 'Play again')}</button>
        </div>
        <span class="door-hint" aria-hidden="true"><b></b><b></b></span>
        <p class="cover-line">${TX(C.line, C.lineEn)}</p>
        <a class="scroll-cue" href="#f01" aria-label="Bajar al portafolio" data-en-label="Scroll down to the portfolio"><svg viewBox="0 0 24 40" aria-hidden="true"><path d="M12 2v34M3 27l9 9 9-9"/></svg></a>
      </div>
    </section>
    ${PAGES.map(pageHTML).join('')}
    <section class="page about bg-black" id="sobre" aria-labelledby="aboutT" style="--bg:#020202">
      <div class="stage">
      <span class="w tl">${TX('Mirar', 'Look')}</span>
      <div class="about-wrap">
      <figure class="about-ph"><h2 class="mega about-title" id="aboutT" aria-label="Sobre mí" data-en-label="About me">${TX('Sobre mi', 'About me')}</h2><img src="img/perfil-1200.webp" srcset="img/perfil-720.webp 720w, img/perfil-1200.webp 1200w" sizes="(max-width:900px) 90vw, 45vw" alt="${esc(T('Retrato de perfil de Juan Camilo Llinás con gorra, sobre fondo negro', 'Profile portrait of Juan Camilo Llinás wearing a cap, on a black background'))}" data-alt-en="Profile portrait of Juan Camilo Llinás wearing a cap, on a black background" data-alt-es="Retrato de perfil de Juan Camilo Llinás con gorra, sobre fondo negro" loading="lazy" decoding="async"></figure>
      <div class="about-in">
        <p class="big" style="--k:1">${TX('Diseñar no es solamente mirar lo que existe. Es decidir cómo queremos que exista dentro de una imagen.', 'Designing is not just looking at what exists. It is deciding how we want it to exist inside an image.')}</p>
        <p class="about-it" style="--k:2">${TX('Elegimos qué mostrar y qué esconder. Acercamos, alejamos, iluminamos, oscurecemos, fragmentamos, repetimos.', 'We choose what to show and what to hide. We zoom in, pull back, light up, darken, fragment, repeat.')}</p>
        <p class="about-bio${C.bio ? '' : ' pending'}" style="--k:3">${C.bio ? TX(C.bio, C.bioEn || C.bio) : TX('Biografía breve: pendiente.', 'Short bio: pending.')}</p>
      </div>
      </div>
      </div>
    </section>
    ${METODO(TX)}
    <section class="page contact bg-orange" id="contacto" aria-labelledby="contactT">
      <span class="w tl">${TX('Contacto', 'Contact')}</span>
      <div class="contact-in">
        <h2 class="mega" id="contactT">${TX('Hablemos', 'Let’s talk')}</h2>
        <ul class="clist">${contactRows}</ul>
        <button class="pill ink" id="replay" type="button">${TX('Jugar de nuevo', 'Play again')}</button>
      </div>
      <p class="legal">© 2026 llinas.design® · ${TX('Todos los derechos reservados', 'All rights reserved')}</p>
    </section>`;

  const pages = [...document.querySelectorAll('.page')];
  const photos = pages.filter(p => p.classList.contains('photo') && !p.classList.contains('empty'));
  const ids = pages.map(p => p.id);
  const names = [[C.coverWord || C.name], ...PAGES.map((p, i) => (p.img || p.src) ? [p.name || (p.words || []).join(' · ') || `Fotografía ${pad(i + 1)}`, p.nameEn || (p.words || []).join(' · ') || `Photograph ${pad(i + 1)}`] : [`Fotografía ${pad(i + 1)} (espacio)`, `Photograph ${pad(i + 1)} (space)`]), ['Sobre mí', 'About me'], ['Mi metodología de trabajo', 'My working methodology'], ['Contacto', 'Contact']];
  // Índice: Inicio · Proyectos (desplegable con todas las fotos en orden) · Sobre mí · Metodología · Contacto
  const photoIdx = ids.map((id, i) => i).filter(i => pages[i].classList.contains('photo'));
  const restIdx = ids.map((id, i) => i).filter(i => i > 0 && !pages[i].classList.contains('photo'));
  const item = (i, n, k) => `<li style="--i:${k}"><a href="#${ids[i]}"><span>${n}</span>${TX(names[i][0], names[i][1] || names[i][0])}</a></li>`;
  $('#menuList').innerHTML =
    item(0, pad(0), 0) +
    `<li class="m-group" style="--i:1"><button class="m-toggle" id="projToggle" type="button" aria-expanded="false" aria-controls="projList"><span>${pad(1)}</span>${TX('Proyectos', 'Projects')}<i class="m-caret" aria-hidden="true"></i></button>` +
    `<ol class="m-sub" id="projList" hidden>${photoIdx.map((i, k) => item(i, pad(k + 1), k)).join('')}</ol></li>` +
    restIdx.map((i, k) => item(i, pad(k + 2), k + 2)).join('') +
    `<li class="m-ecos" style="--i:${restIdx.length + 2}">${ECOS_SLIDE()}</li>`;
  const projToggle = $('#projToggle'), projList = $('#projList');
  function toggleProj(open) {
    projList.hidden = !open; projToggle.setAttribute('aria-expanded', String(open));
    projToggle.closest('.m-group').classList.toggle('open', open);
  }
  projToggle.addEventListener('click', () => toggleProj(projList.hidden));
  // Con teclado (Enter/Espacio) el foco entra a la lista; con el mouse se queda en «Proyectos»
  projToggle.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && projList.hidden) { e.preventDefault(); toggleProj(true); const f = projList.querySelector('a'); f && f.focus({ preventScroll: true }); } });

  /* ---------- Ecos de olvido: deslizar para entrar ----------
     Una barra fina con la bolita naranja. Mientras se arrastra, toda la página se va
     desvaneciendo a blanco y solo la bolita queda entera; al llegar al final, la bolita
     sube al centro y se vuelve el círculo de Ecos (ecos/). Teclado: → o Enter. */
  function ECOS_SLIDE() {
    return `<div class="eslide" data-eslide><span class="es-fill" aria-hidden="true"></span><span class="es-label" aria-hidden="true">${TX('Ecos de olvido', 'Echoes of Oblivion')}</span>` +
      `<span class="es-knob" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="${esc(T('Desliza para entrar a Ecos de olvido', 'Slide to enter Echoes of Oblivion'))}" data-en-label="Slide to enter Echoes of Oblivion" data-es-label="${esc('Desliza para entrar a Ecos de olvido')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></div>`;
  }
  const KNOB_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  // Velo blanco sobre toda la página y una bolita «elevada» por encima de él (siempre al 100 %)
  let veil = null, lift = null;
  /* Música de Ecos de olvido: mientras se desliza, la del portafolio baja y la de Ecos sube
     (al mismo ritmo que el blanco). Al llegar al final, Ecos sigue la canción desde ese segundo. */
  const XF = (() => {
    let el = null, ac = null, g = null, active = false, duckIt = false;
    // volumen propio de Ecos (el mismo que guarda su control); no depende del silencio del portafolio
    const vol = () => { try { const v = parseFloat(localStorage.getItem('ecos-vol')); return isNaN(v) ? .8 : Math.max(0, Math.min(1, v)); } catch (e) { return .8; } };
    function begin() {
      // la canción de Ecos empieza en cuanto se toca la bolita, haya o no música del portafolio sonando
      active = true; duckIt = !!(window.MUSIC && MUSIC.playing);
      if (!el) {
        el = new Audio('ecos/audio/ecos-de-olvido.m4a'); el.preload = 'auto'; el.loop = true;
        // Web Audio solo en iPhone/iPad (allí el audio no deja cambiar su volumen); en lo demás, el volumen del propio audio
        if (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
          try { ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaElementSource(el); g = ac.createGain(); g.gain.value = 0; src.connect(g); g.connect(ac.destination); } catch (e) { ac = null; }
        if (!ac) el.volume = 0;
      }
      try { el.currentTime = 0; } catch (e) {}
      if (ac && ac.state === 'suspended') ac.resume();
      set(0); el.play().catch(() => {});
    }
    function set(k) {               // k: 0 → 1 (cuánto se ha deslizado)
      if (!active) return;
      if (duckIt) MUSIC.duck(1 - k);
      const v = vol() * (.2 + .4 * Math.pow(k, 1.2));   // se oye desde el primer toque y sube al deslizar
      if (ac) { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(v, ac.currentTime, .04); } else if (el) el.volume = v;
    }
    function cancel() {
      if (!active) return; if (duckIt) MUSIC.duck(1);
      if (ac) g.gain.setTargetAtTime(0, ac.currentTime, .12); else if (el) el.volume = 0;
      setTimeout(() => { if (el) el.pause(); }, 500); active = false;
    }
    function finish(ms) {
      if (!active) begin();
      if (!active) return;
      if (duckIt) MUSIC.fadeOut(ms);
      const top = vol() * .6;
      if (ac) { const now = ac.currentTime; g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(top, now + ms / 1000); }
      else if (el) { const a = el.volume, t0 = performance.now(); const st = () => { const k = Math.min(1, (performance.now() - t0) / ms); el.volume = Math.max(0, Math.min(1, a + (top - a) * k)); if (k < 1) setTimeout(st, 30); }; st(); }
      // se guarda el segundo exacto y el volumen, justo antes de cambiar de página
      setTimeout(() => { try { sessionStorage.setItem('ecos-song', JSON.stringify({ t: el.currentTime, at: Date.now(), k: .6 })); } catch (e) {} }, Math.max(0, ms - 20));
    }
    // al volver con «atrás» desde Ecos, la canción de Ecos no debe seguir sonando en el portafolio
    addEventListener('pageshow', e => { if (e.persisted && el) { el.pause(); if (ac) g.gain.value = 0; else el.volume = 0; active = false; } });
    return { begin, set, cancel, finish };
  })();
  function liftStart(knob) {
    if (!veil) { veil = document.createElement('div'); veil.className = 'ecos-veil'; document.body.appendChild(veil); }
    if (!lift) { lift = document.createElement('div'); lift.className = 'es-lift'; lift.innerHTML = KNOB_SVG + '<i></i>'; document.body.appendChild(lift); }
    const r = knob.getBoundingClientRect();
    Object.assign(lift.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    lift.classList.remove('back'); veil.classList.remove('back');
    lift.style.setProperty('--x', '0px'); lift.style.setProperty('--k', 0); lift.style.setProperty('--sq', 1);
    knob.style.opacity = '0';
  }
  function liftMove(px, k, sq) {
    if (!lift) return;
    XF.set(k);
    lift.style.setProperty('--x', px + 'px'); lift.style.setProperty('--k', k); lift.style.setProperty('--sq', sq);
    veil.style.opacity = Math.pow(k, 1.15).toFixed(3);
  }
  function liftCancel(knob) {
    if (!lift) return;
    XF.cancel();
    lift.classList.add('back'); veil.classList.add('back');
    lift.style.setProperty('--x', '0px'); lift.style.setProperty('--k', 0); lift.style.setProperty('--sq', 1); veil.style.opacity = '0';
    const l = lift, v = veil; lift = null; veil = null;
    setTimeout(() => { l.remove(); v.remove(); knob.style.opacity = ''; }, 520);
  }
  function toEcos(knob) {
    if (root.classList.contains('to-ecos')) return;
    root.classList.add('to-ecos');
    try { sessionStorage.setItem('ecos-in', '1'); } catch (e) {}
    if (!lift) liftStart(knob);
    // Música: termina el cruce (portafolio → 0, Ecos sube) y Ecos la retoma desde el mismo segundo
    XF.finish(reduce ? 0 : 750);
    // La bolita se queda donde terminó el deslizamiento (ya sin flecha) y todo lo demás se vuelve blanco.
    // Ecos de olvido retoma la animación desde ese mismo punto y tamaño, sin saltos.
    veil.style.opacity = '1';
    liftMove(parseFloat(lift.style.getPropertyValue('--x')) || 0, 1, 1);
    setTimeout(() => {
      const r = lift.getBoundingClientRect();
      try { sessionStorage.setItem('ecos-handoff', JSON.stringify({ x: r.left, y: r.top, s: r.width, w: innerWidth, h: innerHeight, at: Date.now() })); } catch (e) {}
      location.href = 'ecos/index.html';
    }, reduce ? 0 : 750);
  }
  // Sin animación de pista en el botón de Ecos: queda quieto hasta que se desliza
  function slideHint(scope) { const bar = scope.querySelector('[data-eslide]'); if (bar) bar.classList.remove('es-hint'); }
  function wireSlides(scope) {
    scope.querySelectorAll('[data-eslide]').forEach(bar => {
      if (bar.dataset.wired) return; bar.dataset.wired = '1';
      const knob = bar.querySelector('.es-knob');
      let x0 = 0, dx = 0, max = 0, fw = 1, kw = 40, drag = false, done = false, lastX = 0, sq = 1, frame = 0, settle = 0;
      const span = () => bar.clientWidth - knob.offsetWidth - 8;
      // Medidas solo al empezar (no en cada movimiento): así el arrastre no obliga a recalcular la página
      const measure = () => { max = span(); fw = Math.max(1, bar.clientWidth - 8); kw = knob.offsetWidth; };
      const set = k => {
        const kx = k * max;
        bar.style.setProperty('--kx', kx + 'px'); bar.style.setProperty('--k', k);
        bar.style.setProperty('--fs', ((kx + kw) / fw).toFixed(4));
        knob.setAttribute('aria-valuenow', String(Math.round(k * 100)));
      };
      const finish = () => { if (done) return; done = true; if (!max) measure(); bar.classList.add('done'); set(1); toEcos(knob); };
      knob.addEventListener('pointerdown', e => {
        if (done) return; e.preventDefault(); e.stopPropagation();
        drag = true; x0 = e.clientX; dx = 0; lastX = 0; measure();
        bar.classList.add('drag'); knob.setPointerCapture(e.pointerId); liftStart(knob); XF.begin();
      });
      // Un solo dibujo por cuadro, con la última posición del dedo
      const paint = () => {
        frame = 0; if (!drag) return;
        const k = max ? dx / max : 0;
        const v = Math.abs(dx - lastX); lastX = dx; sq = Math.min(1.18, 1 + v * .01);   // se estira un poco con la velocidad
        set(k); liftMove(dx, k, sq);
        clearTimeout(settle); settle = setTimeout(() => drag && liftMove(dx, k, 1), 90);   // y vuelve a su forma al frenar
      };
      knob.addEventListener('pointermove', e => {
        if (!drag) return;
        dx = Math.max(0, Math.min(max, e.clientX - x0));
        if (!frame) frame = requestAnimationFrame(paint);
      });
      const up = () => {
        if (!drag) return; drag = false; bar.classList.remove('drag'); cancelAnimationFrame(frame); frame = 0; clearTimeout(settle);
        if (max && dx / max > .72) finish(); else { set(0); liftCancel(knob); }
      };
      knob.addEventListener('pointerup', up); knob.addEventListener('pointercancel', up);
      knob.addEventListener('click', e => e.stopPropagation());
      knob.addEventListener('keydown', e => {
        if (['ArrowRight', 'End', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); finish(); }
      });
    });
  }

  /* ---------- Índice ---------- */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  function toggleMenu(open) {
    menu.hidden = !open; root.classList.toggle('menu-open', !!open); menuBtn.setAttribute('aria-expanded', String(open));
    paintMenuBtn(); slideHint(menu, open);
    if (open) { toggleProj(false); menu.querySelector('a').focus(); }
  }
  function paintMenuBtn() { menuBtn.textContent = menu.hidden ? T('Índice', 'Index') : T('Cerrar', 'Close'); }
  paintMenuBtn(); I18N.on(paintMenuBtn);
  menuBtn.addEventListener('click', () => toggleMenu(menu.hidden));
  menu.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; if (!a.getAttribute('href').startsWith('#')) return; e.preventDefault(); toggleMenu(false); go(a.getAttribute('href').slice(1)); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { toggleMenu(false); menuBtn.focus(); } });

  /* ---------- Menú del círculo que palpita ---------- */
  const orb = $('#musicBtn'), orbMenu = $('#orbMenu');
  const orbItems = [
    { label: 'Contacto', en: 'Contact', act: () => go('contacto') },
    // Redes: Instagram · Diseño, Instagram · Fotografía y LinkedIn, juntos en un desplegable
    { label: 'Redes', en: 'Social', group: C.contact.filter(c => c.id !== 'mail' && c.value).map(c => ({ label: c.label, en: c.labelEn, href: link(c) })) },
    { label: 'Sound', en: 'Sound', href: C.playlist.url },
    { slide: true },
  ];
  $('#orbList').innerHTML = orbItems.map((o, i) => `<li style="--i:${orbItems.length - i}"${o.slide ? ' class="orb-ecos"' : ''}>${
    o.slide ? ECOS_SLIDE()
    : o.group ? `<button type="button" class="orb-grp" data-g aria-expanded="false" aria-controls="orbSocial">${TX(o.label, o.en)}<i class="m-caret" aria-hidden="true"></i></button>` +
      `<ul class="orb-sub" id="orbSocial" hidden>${o.group.map(g => `<li><a href="${esc(g.href)}" target="_blank" rel="noopener">${TX(g.label, g.en)} ↗</a></li>`).join('')}</ul>`
    : o.href ? `<a href="${esc(o.href)}" target="_blank" rel="noopener">${TX(o.label, o.en)} ↗</a>`
    : o.pending ? `<span class="pending-item" aria-disabled="true">${TX(o.label, o.en)} <small>${TX('pendiente', 'pending')}</small></span>`
    : `<button type="button" data-i="${i}">${TX(o.label, o.en)}</button>`}</li>`).join('');
  wireSlides(document);
  const orbGrp = $('#orbMenu .orb-grp'), orbSub = $('#orbSocial');
  function toggleSocial(open) { if (!orbGrp) return; orbSub.hidden = !open; orbGrp.setAttribute('aria-expanded', String(open)); orbGrp.parentNode.classList.toggle('open', open); }
  function toggleOrb(open) {
    if (!open) toggleSocial(false);
    orbMenu.hidden = !open; orb.setAttribute('aria-expanded', String(open)); slideHint(orbMenu, open);
    paintOrb();
    if (open) { const f = orbMenu.querySelector('a,button'); f && f.focus(); }
  }
  // Un toque abre el menú; dos toques seguidos suben al inicio del portafolio (la portada).
  // Volver al principio de toda la experiencia es solo del logo LLINAS.
  let lastOrbTap = 0;
  orb.addEventListener('click', () => {
    const now = performance.now();
    if (now - lastOrbTap < 350) { lastOrbTap = 0; toggleOrb(false); if (siteOn) go('inicio', true); else showSite('inicio', true); return; }
    lastOrbTap = now;
    toggleOrb(orbMenu.hidden);
  });
  function paintOrb() {
    orb.setAttribute('aria-label', !orbMenu.hidden ? T('Cerrar menú', 'Close menu') : T('Menú: música, contacto e Instagram. Doble toque: subir al inicio del portafolio', 'Menu: music, contact and Instagram. Double tap: back to the top of the portfolio'));
    orb.title = T('Toca para el menú · Doble toque para subir al inicio del portafolio', 'Tap for the menu · Double tap to go back to the top of the portfolio');
  }
  paintOrb(); I18N.on(paintOrb);

  /* ---------- Controles de música: reproducir, silenciar, volumen ---------- */
  const mToggle = $('#musicToggle'), mMute = $('#muteBtn'), vol = $('#vol');
  function paintMusic() {
    const p = MUSIC.playing, st = MUSIC.state;
    mToggle.setAttribute('aria-pressed', String(p));
    $('#musicLabel').textContent = st === 'loading' ? T('Cargando…', 'Loading…') : st === 'failed' ? T('Música no disponible', 'Music unavailable') : p ? T('Pausar música', 'Pause music') : T('Reproducir música', 'Play music');
    mMute.setAttribute('aria-pressed', String(MUSIC.muted));
    mMute.setAttribute('aria-label', MUSIC.muted ? T('Activar sonido', 'Unmute') : T('Silenciar', 'Mute'));
    vol.value = MUSIC.muted ? 0 : MUSIC.volume;
    vol.style.setProperty('--v', (MUSIC.muted ? 0 : MUSIC.volume) * 100 + '%');
  }
  mToggle.addEventListener('click', () => MUSIC.toggle());
  mMute.addEventListener('click', () => MUSIC.setMuted(!MUSIC.muted));
  vol.addEventListener('input', () => MUSIC.setVolume(+vol.value));
  MUSIC.on(paintMusic); paintMusic(); I18N.on(paintMusic);
  orbMenu.addEventListener('click', e => {
    const g = e.target.closest('button[data-g]');
    if (g) { toggleSocial(orbSub.hidden); if (!orbSub.hidden) orbSub.querySelector('a').focus({ preventScroll: true }); return; }
    const b = e.target.closest('button[data-i]'), a = e.target.closest('a');
    if (b) { toggleOrb(false); orbItems[+b.dataset.i].act(); }
    if (a) toggleOrb(false);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !orbMenu.hidden) { toggleOrb(false); orb.focus(); } });
  addEventListener('pointerdown', e => { if (!orbMenu.hidden && !e.target.closest('.orb-menu,.orb')) toggleOrb(false); });

  /* ---------- Scroll suave con la rueda (más rápido si giras rápido) ---------- */
  let siteOn = false, target = 0, cur = 0, smoothing = false, jump = false, brakeK = 0, vel = 0, speed = 0, fastK = 0, zoomK = 0, lastY = 0;
  const maxScroll = () => root.scrollHeight - innerHeight;
  const blocked = e => !siteOn || !$('#zoom').hidden || !menu.hidden || e.ctrlKey || (e.target.closest && e.target.closest('.menu,.zoom,.orb-menu'));
  addEventListener('wheel', e => {
    if (blocked(e)) return;
    e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
    if (!smoothing) { cur = scrollY; target = scrollY; }
    const boost = brakeK > 0.3 && d > 0 ? 1 : 1 + Math.min(1.6, speed / 30);   // giro rápido = recorre más (salvo al entrar una foto)
    target = clamp(target + d * boost, 0, maxScroll());
    jump = false; smoothing = true;
  }, { passive: false });

  /* En celular el arrastre también pasa por el mismo freno (arrastre 1:1 + inercia propia) */
  let tY = null, tV = 0, tT = 0;
  addEventListener('touchstart', e => {
    if (blocked(e) || e.touches.length > 1) { tY = null; return; }
    tY = e.touches[0].clientY; tV = 0; tT = performance.now();
    cur = scrollY; target = scrollY; jump = false;
  }, { passive: true });
  addEventListener('touchmove', e => {
    if (tY === null || blocked(e) || e.touches.length > 1) return;
    e.preventDefault();
    const y = e.touches[0].clientY, now = performance.now(), dy = tY - y, dt = Math.max(1, now - tT);
    tV = tV * 0.6 + (dy / dt) * 0.4; tY = y; tT = now;
    target = clamp(target + dy, 0, maxScroll()); smoothing = true;
  }, { passive: false });
  addEventListener('touchend', () => {
    if (tY === null) return; tY = null;
    if (performance.now() - tT < 90) target = clamp(target + tV * 260, 0, maxScroll());   // inercia al soltar
    smoothing = true;
  }, { passive: true });
  addEventListener('scroll', () => { if (!smoothing) { cur = target = scrollY; } }, { passive: true });
  function go(id, smooth) {
    const el = document.getElementById(id); if (!el) return;
    if (!siteOn) { showSite(id, false); return; }
    const y = el.getBoundingClientRect().top + scrollY - (el.classList.contains('page') ? 0 : 90);   // dentro de una página: deja aire bajo la barra
    if (smooth && !reduce) { cur = scrollY; target = y; smoothing = true; jump = true; } else { smoothing = false; scrollTo(0, y); }
  }
  $('#pages').addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); go(a.getAttribute('href').slice(1), true); } });

  // Escribe una variable CSS solo si cambió (evita recalcular estilos sin necesidad)
  function setVar(el, k, v) { const c = el._v || (el._v = {}); if (c[k] === v) return; c[k] = v; el.style.setProperty(k, v); }
  /* ---------- Bucle de scroll: fotos fijas que aparecen y se van ---------- */
  let active = -1;
  const fill = $('#scrollFill');
  function scrollFrame() {
    requestAnimationFrame(scrollFrame);
  I18N.on(() => { if (active >= 0) setActive(active); });
    if (!siteOn) return;
    const vh = innerHeight;
    // Freno: mientras entra una foto nueva (bajando) el scroll tiene velocidad máxima,
    // para que su aparición se vea completa. Los saltos del menú no frenan.
    let bk = 0;
    // Rendimiento: se leen todas las medidas juntas (una sola vez por cuadro) y luego se escribe
    const rects0 = pages.map(pg => pg.getBoundingClientRect());
    if (!reduce) for (let i = 0; i < pages.length; i++) {
      if (!pages[i].classList.contains('photo') || pages[i].classList.contains('empty')) continue;
      const t = rects0[i].top / vh;                          // 1 = asomando abajo, 0 = ya fija
      if (t > 1.02 || t < -0.25) continue;
      bk = Math.max(bk, t > 0.85 ? (1.02 - t) / 0.17 : t < 0 ? 1 + t / 0.25 : 1);
    }
    brakeK += (bk - brakeK) * 0.25;
    if (smoothing) {
      let step = (target - cur) * (reduce ? 0.35 : 0.1);
      if (!jump && step > 0 && brakeK > 0.01) {
        const cap = vh * (0.05 - 0.039 * brakeK);              // ~1,4 s para que entre cada foto
        if (step > cap) step = cap;
        target = Math.min(target, cur + vh * 0.45);             // no acumula scroll de más: lo absorbe
      }
      cur += step;
      if (Math.abs(target - cur) < 0.6) { cur = target; smoothing = false; jump = false; }
      scrollTo(0, cur);
    }
    const moved = smoothing || scrollY !== lastY;
    const y = scrollY;
    vel = y - lastY; lastY = y;
    speed = speed * 0.8 + Math.abs(vel) * 0.2;
    fastK += ((speed > 34 ? 1 : 0) - fastK) * (speed > 34 ? 0.35 : 0.08);   // rápido = sin desvanecido
    zoomK += (Math.min(1, speed / 18) - zoomK) * (speed > 1 ? 0.12 : 0.05);   // zoom que sigue al scroll
    const mx = maxScroll(); setVar(fill, '--p', mx > 0 ? (y / mx).toFixed(4) : '0');
    const rects = moved ? pages.map(pg => pg.getBoundingClientRect()) : rects0;

    for (let i = 0; i < pages.length; i++) {
      const pg = pages[i], r = rects[i];
      if (r.top <= vh / 2 && r.bottom > vh / 2 && active !== i) setActive(i);
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) { if (pg._o !== undefined) pg._o = 0; continue; }
      const a = clamp(1 - r.top / vh), p = clamp(-r.top / Math.max(1, r.height - vh));
      if (pg.classList.contains('photo')) {
        // Desvanecido lento: aparece a lo largo de toda la entrada y se va desde el 55 % del tramo fijo.
        const b = clamp((p - 0.55) / 0.45);
        let o = easeOut(a) ** 1.4 * (1 - easeIn(b)), s = (0.9 + 0.1 * easeOut(a)) * (1 + 0.05 * easeIn(b));
        if (reduce) { o = 1; s = 1; }
        // además se suaviza en el tiempo, para que nunca cambie de golpe…
        pg._o = pg._o === undefined ? o : pg._o + (o - pg._o) * 0.045;
        pg._s = pg._s === undefined ? s : pg._s + (s - pg._s) * 0.06;
        let oo = pg._o, ss = pg._s;
        // …salvo con scroll rápido: entonces la foto se muestra completa, sin desvanecido
        oo += (1 - oo) * fastK; ss += (1 - ss) * fastK;
        if (fastK > 0.5) { pg._o = Math.max(pg._o, o); }
        if (!reduce) ss *= 1 + 0.045 * zoomK;                                   // leve zoom mientras giras la rueda
        setVar(pg, '--o', oo.toFixed(3)); setVar(pg, '--s', ss.toFixed(4));
      } else if (pg.classList.contains('about')) {
        // Sobre mí: escenario fijo; el texto aparece línea por línea mientras bajas
        setVar(pg, '--ap', reduce ? '1' : p.toFixed(4));
      } else if (pg.classList.contains('cover')) {
        const k = reduce ? 0 : easeIn(p);
        setVar(pg, '--cs', (1 - 0.45 * k).toFixed(4));
        setVar(pg, '--co', (1 - clamp((p - 0.55) / 0.45)).toFixed(3));
        setVar(pg, '--ci', (1 - clamp(p / 0.35)).toFixed(3));
      }
    }
  }
  function setActive(i) {
    active = i;
    const pg = pages[i], bg = pg.className.match(/bg-(\w+)/), k = bg ? bg[1] : i === 0 && I18N.en ? 'black' : 'white';
    $('#count').textContent = `${pad(i)} / ${pad(total - 1)}`;
    $('#count').setAttribute('aria-label', T(`Página ${i} de ${total - 1}`, `Page ${i} of ${total - 1}`));
    root.dataset.bgk = k;
    root.dataset.pg = i === 0 ? 'cover' : pg.id === 'contacto' ? 'contact' : 'other';
    root.style.setProperty('--barfg', k === 'black' || k === 'blue' ? '#fff' : '#0a0a0b');
    root.style.setProperty('--bardot', k === 'orange' ? '#fff' : '#EA5B0C');
    if (location.hash.slice(1) !== pg.id) history.replaceState(null, '', '#' + pg.id);
  }
  requestAnimationFrame(scrollFrame);

  // Portada, Sobre mí y Contacto: entrada animada al aparecer (y salida al irse)
  // Sobre mí: entra con desvanecido, pero al salir por arriba no se desvanece (se va con el scroll normal)
  const reveal = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting || (e.target.classList.contains('about') && e.boundingClientRect.top < 0))), { threshold: 0.2 });
  pages.filter(p => !p.classList.contains('photo')).forEach(p => reveal.observe(p));
  // Metodología: recorrido interactivo (js/metodologia.js)
  METODO_INIT(reduce);

  /* ---------- Vista ampliada: la foto completa sobre el color de su página ---------- */
  const zoom = $('#zoom'), zImg = $('#zoomImg'), shots = PAGES.map((p, i) => ({ p, i })).filter(o => o.p.img || o.p.src);
  let zi = 0, zFrom = null;
  const BG = { white: ['#fff', '#0a0a0b'], black: ['#0a0a0b', '#fff'], orange: ['#EA5B0C', '#0a0a0b'], blue: ['#204B9B', '#fff'] };
  function showZoom(k) {
    zi = (k + shots.length) % shots.length;
    const { p, i } = shots[zi];
    zImg.src = p.img ? `img/${p.img}-2000.webp` : p.src; zImg.alt = p.alt || '';
    zImg.style.animation = 'none'; void zImg.offsetWidth; zImg.style.animation = '';
    const c = BG[p.bg] || BG.white;
    zoom.style.setProperty('--zbg', p.bgColor || c[0]); zoom.style.setProperty('--zfg', c[1]);
    $('#zoomCap').textContent = `${pad(i + 1)} · ${(I18N.en ? p.words || [] : p.wordsEs || p.words || []).join(' · ')}`;
  }
  function openZoom(k, from) { zFrom = from; showZoom(k); zoom.hidden = false; body.style.overflow = 'hidden'; $('#zoomClose').focus(); }
  function closeZoom() { zoom.hidden = true; body.style.overflow = ''; zFrom && zFrom.focus && zFrom.focus({ preventScroll: true }); }
  $('#pages').addEventListener('click', e => {
    const img = e.target.closest('.photo .ph img'); if (!img) return;
    const id = img.closest('.photo').id, idx = shots.findIndex(o => 'f' + pad(o.i + 1) === id);
    if (idx >= 0) openZoom(idx, img.closest('.ph'));
  });
  document.querySelectorAll('.photo:not(.empty) .ph').forEach(f => {
    f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar fotografía'); f.dataset.enLabel = 'Enlarge photograph';
    f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.querySelector('img').click(); } });
  });
  $('#zoomClose').addEventListener('click', closeZoom);
  $('#zoomPrev').addEventListener('click', () => showZoom(zi - 1));
  $('#zoomNext').addEventListener('click', () => showZoom(zi + 1));
  zoom.addEventListener('click', e => { if (e.target === zoom || e.target.classList.contains('zoom-fig')) closeZoom(); });
  addEventListener('keydown', e => {
    if (zoom.hidden) return;
    if (e.key === 'Escape') closeZoom();
    if (e.key === 'ArrowRight') showZoom(zi + 1);
    if (e.key === 'ArrowLeft') showZoom(zi - 1);
    if (e.key === 'Tab') { const f = [...zoom.querySelectorAll('button')], a = f.indexOf(document.activeElement); e.preventDefault(); f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  let tx = 0, ty = 0;
  zoom.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  zoom.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showZoom(zi + (dx < 0 ? 1 : -1));
  });

  /* ---------- Cursor (computador) ---------- */
  let mouseX = -999, mouseY = -999;
  if (matchMedia('(pointer:fine)').matches && !reduce) {
    const cursor = $('#cursor'); let cx = -50, cy = -50;
    body.classList.add('has-cursor');
    addEventListener('pointermove', e => {
      const on = siteOn && !e.target.closest('.play,.intro');
      cursor.classList.toggle('on', on);
      cursor.classList.toggle('big', on && !!e.target.closest('a,button,.photo .ph img'));
    });
    (function loop() { const dx = mouseX - cx, dy = mouseY - cy; if (Math.abs(dx) + Math.abs(dy) > 0.1) { cx += dx * 0.22; cy += dy * 0.22; cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`; } requestAnimationFrame(loop); })();
  }

  /* ---------- La puerta de la «N» y la pelota negra del portafolio ----------
     En la primera interacción con el portafolio (rueda, toque, tecla o scroll) se abre
     una puerta recortada en la «N» de la palabra de la portada (DESIGN). De ahí sale la pelota negra, que sigue
     moviéndose por todo el portafolio, rebota en los bordes y huye del cursor. */
  const nChar = [...document.querySelectorAll('#coverName .ch')].reverse().find(c => c.textContent === 'N') || document.querySelector('#coverName .ch:last-child');
  nChar.classList.add('has-door');
  nChar.insertAdjacentHTML('beforeend', '<span class="n-door" aria-hidden="true"><span class="n-hole"></span><span class="n-leaf"><i></i></span></span>');
  const door = nChar.querySelector('.n-door'), hole = door.querySelector('.n-hole');

  const DOT = (() => {
    const el = $('#dot');
    let mode = 'hidden', x = -100, y = -100, vx = 0, vy = 0, R = 10, last = 0, t0 = 0, from = null, home = false;
    const CRUISE = 70;                                     // px/s: se mueve siempre, despacio
    function size() { R = clamp(parseFloat(getComputedStyle($('#coverName')).fontSize) * 0.05, 7, 26); }
    function frame(t) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      if (mode === 'hidden') { el.style.opacity = 0; return; }
      el.style.opacity = 1;
      if (mode === 'return') {                             // easter egg: vuelve volando y entra por la puerta
        const h = hole.getBoundingClientRect(), k = clamp((t - t0) / 950);
        const tx = h.left + h.width / 2, ty = h.bottom - R, e = k * k * (3 - 2 * k);
        const cx = from.x + (tx - from.x) * e, cy = from.y + (ty - from.y) * e - Math.sin(Math.PI * e) * 90;   // en arco
        const sc = 1 - 0.65 * Math.max(0, (k - 0.7) / 0.3);
        el.style.transform = `translate(${cx - R}px,${cy - R}px) scale(${sc})`;
        if (k >= 1) { mode = 'hidden'; home = true; closeDoor(); }
        return;
      }
      if (mode === 'emerge') {                             // sale por la puerta y cae hacia afuera
        const h = hole.getBoundingClientRect(), k = clamp((t - t0) / 900);
        const sx = h.left + h.width / 2, sy = h.bottom - R;
        const e = 1 - (1 - k) ** 3;
        x = sx - e * R * 3.2; y = sy + e * R * 2.4;
        const sc = 0.35 + 0.65 * e;
        el.style.width = el.style.height = R * 2 + 'px';
        el.style.transform = `translate(${x - R}px,${y - R}px) scale(${sc})`;
        if (k >= 1) { mode = 'free'; vx = -CRUISE * 2.2; vy = CRUISE * 1.4; closeDoor(); }
        return;
      }
      // libre: rebota en los bordes, mantiene un paseo lento y huye del cursor
      x += vx * dt; y += vy * dt;
      const sp = Math.hypot(vx, vy) || 1;
      const target = sp > CRUISE ? sp + (CRUISE - sp) * 0.03 : CRUISE;   // frena suave hasta su paseo
      vx = vx / sp * target; vy = vy / sp * target;
      if (x < R) { x = R; vx = Math.abs(vx); } if (x > innerWidth - R) { x = innerWidth - R; vx = -Math.abs(vx); }
      if (y < R + 56) { y = R + 56; vy = Math.abs(vy); } if (y > innerHeight - R) { y = innerHeight - R; vy = -Math.abs(vy); }
      el.style.width = el.style.height = R * 2 + 'px';
      el.style.transform = `translate(${x - R}px,${y - R}px)`;
    }
    function repel(px, py) {
      if (mode !== 'free') return;
      const dx = x - px, dy = y - py, d = Math.hypot(dx, dy) || 1, reach = R + 90;
      if (d > reach) return;
      const f = (reach - d) / reach * 520;
      vx += dx / d * f; vy += dy / d * f;
    }
    addEventListener('pointermove', e => { mouseX = e.clientX; mouseY = e.clientY; repel(e.clientX, e.clientY); });
    addEventListener('pointerdown', e => repel(e.clientX, e.clientY));
    addEventListener('resize', size);
    requestAnimationFrame(frame);
    return {
      get out() { return mode !== 'hidden'; },
      get home() { return home; },
      get free() { return mode === 'free'; },
      emerge() { size(); home = false; mode = 'emerge'; t0 = performance.now(); },
      goHome() { from = { x, y }; mode = 'return'; t0 = performance.now(); },
      reset() { mode = 'hidden'; home = false; door.classList.remove('open', 'active'); $('#inicio').classList.remove('door-opened'); },
      hide() { mode = 'hidden'; },
    };
  })();

  // La puerta vuelve y se cierra; al terminar desaparecen sus bordes y LLINAS queda completo
  function closeDoor() {
    setTimeout(() => {
      door.classList.remove('open');
      setTimeout(() => door.classList.remove('active'), reduce ? 0 : 650);
    }, reduce ? 0 : 250);
  }
  // Primera interacción con el portafolio: se abre la puerta y sale la pelota
  let armedAt = 0;
  function openDoor(forced) {
    if (DOT.out || !siteOn || performance.now() - armedAt < 350) return;
    if (DOT.home && !forced) return;                 // guardada por el easter egg: solo sale tocando la puerta
    door.classList.add('active'); $('#inicio').classList.add('door-opened');
    requestAnimationFrame(() => door.classList.add('open'));
    setTimeout(() => DOT.emerge(), reduce ? 0 : 450);
  }
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => addEventListener(ev, e => {
    if (ev === 'keydown' && !['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'End', 'Home'].includes(e.key)) return;
    if (e.target.closest && e.target.closest('.orb,.orb-menu,.zoom,.menu')) return;
    openDoor();
  }, { passive: true }));
  addEventListener('scroll', () => openDoor(), { passive: true });
  // Easter egg: tocar la puerta invisible de la «N» guarda la pelota; tocarla otra vez la saca
  door.addEventListener('pointerdown', e => {
    if (!siteOn) return;
    e.stopPropagation();
    if (DOT.free) { door.classList.add('active'); requestAnimationFrame(() => door.classList.add('open')); DOT.goHome(); }
    else if (!DOT.out) openDoor(true);   // guardada (o aún sin salir): la saca
  });

  /* ---------- Pulso visual (con el reloj calibrado y la música sonando) ---------- */
  let praf = 0;
  // El círculo de música late con los bajos y el punto de LLINAS (arriba a la izquierda) con los graves
  function pulseLoop() {
    praf = requestAnimationFrame(pulseLoop);
    const f = MUSIC.bands(), bass = f.bass.toFixed(2), low = f.low.toFixed(2);
    // Rendimiento: solo cambian los elementos que laten (no toda la página)
    document.querySelectorAll('.orb-core,.m-mi').forEach(el => setVar(el, '--bass', bass));
    document.querySelectorAll('.pulse-dot').forEach(el => setVar(el, '--low', low));
  }
  function syncPulse() { cancelAnimationFrame(praf); if (MUSIC.playing && !reduce) pulseLoop(); else document.querySelectorAll('.orb-core,.m-mi,.pulse-dot').forEach(el => { setVar(el, '--bass', '0'); setVar(el, '--low', '0'); }); }
  MUSIC.on(() => syncPulse());

  /* ---------- Intro, juego y entrada ---------- */
  const intro = $('#intro'), play = $('#play');
  function showSite(id, focus) {
    GAME.stop();
    intro.hidden = true; play.hidden = true;
    body.classList.remove('in-intro', 'in-game');
    siteOn = true; smoothing = false;
    const el = document.getElementById(id) || document.getElementById('inicio');
    scrollTo(0, el.getBoundingClientRect().top + scrollY); cur = target = lastY = scrollY;
    if (location.hash.slice(1) !== el.id) history.replaceState(null, '', '#' + el.id);
    if (focus) { const h = el.querySelector('h2') || el; h.tabIndex = -1; h.focus({ preventScroll: true }); }
    DOT.reset(); armedAt = performance.now();
    syncPulse();
  }
  const store = {
    get(k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } },
    set(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} },
  };
  const fmt = n => I18N.num(n);
  let lastScore = null;   // { res, best, record } para volver a escribirlo si cambia el idioma
  function scoreText() {
    if (!lastScore) return '';
    const { res, best, record } = lastScore;
    if (res) return `${record ? T('¡Nuevo récord! ', 'New record! ') : ''}${T('Puntaje', 'Score')}: ${fmt(res.score)} · ${res.perfect} ${T('perfectos', 'perfect')} · ${T('Récord', 'Record')}: ${fmt(Math.max(best, res.score))}`;
    return `${T('Récord', 'Record')}: ${fmt(best)}`;
  }
  function showScore(res) {
    const best = store.get('llinas-best');
    if (res) {
      const record = res.score > best;
      if (record) store.set('llinas-best', res.score);
      lastScore = { res, best, record };
    } else if (best) lastScore = { res: null, best };
    else return;
    $('#scoreLine').textContent = scoreText(); $('#coverScore').hidden = false;
  }
  I18N.on(() => { if (lastScore) $('#scoreLine').textContent = scoreText(); });
  function enterFromGame(result) {
    const f = document.createElement('div'); f.className = 'flash'; body.appendChild(f);
    showSite('inicio', true);
    requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add('out')));
    setTimeout(() => f.remove(), 900);
    showScore(result);
  }
  let lastMusic = false;
  function startGame(music) {
    lastMusic = music;
    if (music) MUSIC.play(); else MUSIC.pause();
    siteOn = false; DOT.hide();
    intro.hidden = true;
    if (!menu.hidden) toggleMenu(false);
    if (!orbMenu.hidden) toggleOrb(false);
    body.classList.remove('in-intro'); body.classList.add('in-game');
    scrollTo(0, 0);
    GAME.attempts = store.get('llinas-plays');       // desde el 2.º intento aparecen puertas extra
    GAME.start(music, (res, skipped) => enterFromGame(skipped ? null : res));
    store.set('llinas-plays', GAME.attempts);
  }
  const replay = () => startGame(MUSIC.playing || lastMusic);
  // Logo LLINAS: vuelve a vivir toda la experiencia desde el principio, como la primera vez
  function restartExperience() {
    GAME.stop();
    if (!zoom.hidden) closeZoom();
    if (!menu.hidden) toggleMenu(false);
    if (!orbMenu.hidden) toggleOrb(false);
    MUSIC.restart();   // la música vuelve al principio, como la primera vez
    BEAT.set(0, 0, false); lastMusic = false;
    siteOn = false; smoothing = false;
    $('#coverScore').hidden = true;
    $('#cursor').classList.remove('on', 'big');
    history.replaceState(null, '', location.pathname + location.search);
    scrollTo(0, 0); cur = target = lastY = 0;
    play.hidden = true; intro.hidden = false;
    body.classList.remove('in-game'); body.classList.add('in-intro');
    DOT.hide(); GAME.menu();
    $('#playMusic').focus({ preventScroll: true });
  }
  document.querySelector('.bar-name').addEventListener('click', e => { e.preventDefault(); restartExperience(); });
  const barName = document.querySelector('.bar-name');
  barName.setAttribute('aria-label', 'LLINAS: volver a empezar la experiencia'); barName.dataset.enLabel = 'LLINAS: start the experience again';

  /* ---------- Interruptor: modo claro (español) / modo oscuro (inglés) ---------- */
  // Está en la barra del portafolio, en la intro y en el juego: funciona desde cualquier pantalla.
  const switches = [...document.querySelectorAll('.mode-sw')];
  const paintSw = () => switches.forEach(b => b.setAttribute('aria-checked', String(I18N.en)));
  switches.forEach(b => b.addEventListener('click', () => { I18N.toggle(); if (b.closest('.play')) b.blur(); }));
  I18N.on(paintSw);
  I18N.on(l => document.querySelectorAll('img[data-alt-en]').forEach(im => { im.alt = l === 'en' ? im.dataset.altEn : im.dataset.altEs; }));
  I18N.apply();
  $('#playMusic').addEventListener('click', () => startGame(true));
  $('#playSilent').addEventListener('click', () => startGame(false));
  document.querySelectorAll('.skip, .skip-in').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showSite('inicio', true); }));
  $('#replay').addEventListener('click', replay);
  $('#barPlay').addEventListener('click', replay);
  $('#playAgain').addEventListener('click', replay);
  showScore(null);

  addEventListener('hashchange', () => { const id = location.hash.slice(1); if (ids.includes(id)) go(id); });
  // Arranque: enlace directo → página; si no, intro.
  const start = location.hash.slice(1);
  if (ids.includes(start)) showSite(start, false);
  else { $('#playMusic').focus({ preventScroll: true }); DOT.hide(); GAME.menu(); }
}
