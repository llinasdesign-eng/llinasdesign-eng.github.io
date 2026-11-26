/* =====================================================================
   METODOLOGÍA — «De una palabra a un proyecto». Versión interactiva y breve.
   - Una línea con las 8 etapas; al tocar un número se muestra esa etapa.
   - Todas las etapas tienen la misma diagramación: número, título, una frase,
     una figura de puntos y quién participa (Yo / Tú y yo).
   - Se avanza con las flechas, el teclado (← →) o deslizando en el celular.
   - Sin JavaScript o sin animaciones, todas las etapas se leen en orden.
   ===================================================================== */
(() => {
  const O = '#EA5B0C', B = '#204B9B', K = 'currentColor';
  const c = (x, y, r, f, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const grid = (fn) => { let s = ''; for (let i = 0; i < 12; i++) s += fn(60 + (i % 4) * 40, 50 + Math.floor(i / 4) * 30, i); return s; };
  const SC = [[52, 40], [96, 98], [140, 34], [184, 112], [214, 58], [70, 120], [130, 70], [196, 22], [36, 84], [160, 92], [110, 18], [228, 104]];
  // Figuras: el mismo lenguaje de puntos en todas las etapas (240 × 140)
  const FIG = [
    /* 01 palabra */ `${c(120, 64, 34, O)}<text x="120" y="128" text-anchor="middle" class="m-fig-w">PERSPECTIVA</text>`,
    /* 02 concepto */ `${c(120, 70, 22, O)}${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return c(120 + Math.cos(a) * 52, 70 + Math.sin(a) * 52, 5, K); }).join('')}`,
    /* 03 investigo */ SC.map(([x, y], i) => c(x, y, i % 3 ? 6 : 8, K)).join(''),
    /* 04 analizo */ `<path d="M60 50H180M60 80H180M60 110H180" stroke="currentColor" stroke-width="2" opacity=".25"/>${grid((x, y) => c(x, y, 7, K))}`,
    /* 05 selecciono */ grid((x, y, i) => i === 1 ? c(x, y, 14, O) : i === 6 ? c(x, y, 14, B) : i === 8 ? c(x, y, 14, K) : c(x, y, 7, K, .15)),
    /* 06 propuesta */ `<rect x="62" y="34" width="72" height="72" fill="${B}"/>${c(150, 82, 38, O)}`,
    /* 07 acuerdos */ `<path d="M62 70H178" stroke="currentColor" stroke-width="2"/>${c(62, 70, 24, O)}${c(178, 70, 24, B)}<rect x="106" y="56" width="28" height="28" fill="currentColor" transform="rotate(45 120 70)"/>`,
    /* 08 entrega */ `${c(120, 70, 44, O)}<path d="M100 70l14 14 26-28" fill="none" stroke="#0a0a0b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  ];
  // [título corto en la línea, título, frase, participa el cliente]
  const STEPS = [
    [['Palabra', 'Word'], ['Palabra clave', 'Keyword'], ['Encuentro una palabra que resume lo que quieres comunicar. Ejemplo: «Perspectiva».', 'I find one word that sums up what you want to say. Example: “Perspective”.'], true],
    [['Concepto', 'Concept'], ['Concepto', 'Concept'], ['Convierto esa palabra en una idea clara: qué decir y qué hacer sentir.', 'I turn that word into a clear idea: what to say and what to make people feel.'], false],
    [['Investigo', 'Research'], ['Investigación', 'Research'], ['Exploro el contexto, el público y las referencias del proyecto.', 'I explore the context, the audience and the project’s references.'], false],
    [['Analizo', 'Analysis'], ['Análisis', 'Analysis'], ['Interpreto lo que encontré y defino los criterios para decidir.', 'I interpret what I found and set the criteria to decide.'], false],
    [['Selecciono', 'Selection'], ['Selección', 'Selection'], ['Me quedo solo con las referencias que sostienen la idea.', 'I keep only the references that support the idea.'], false],
    [['Propuesta', 'Proposal'], ['Propuesta', 'Proposal'], ['Te presento una dirección visual y te explico por qué funciona.', 'I show you a visual direction and explain why it works.'], true],
    [['Acuerdos', 'Agreements'], ['Acuerdos', 'Agreements'], ['Antes de producir, acordamos alcance, entregables, formatos y fechas. Yo hago las piezas; tú aportas materiales y apruebas.', 'Before production, we agree on scope, deliverables, formats and dates. I make the pieces; you provide materials and approve.'], true],
    [['Entrega', 'Delivery'], ['Producción y entrega', 'Production and delivery'], ['Produzco la propuesta aprobada con los ajustes acordados y te entrego los archivos finales.', 'I produce the approved proposal with the agreed adjustments and deliver the final files.'], true],
  ];
  const pad = n => String(n + 1).padStart(2, '0');

  window.METODO = (TX) => `
    <section class="page meth bg-white" id="metodologia" aria-labelledby="methT">
      <span class="w tl">${TX('Método', 'Method')}</span>
      <div class="m-wrap">
        <header class="m-head">
          <h2 class="m-title" id="methT"><span class="m-l1"><span class="m-mi" aria-hidden="true"><b>${TX('Mi', 'My')}</b></span><span class="sr-only">${TX('Mi', 'My')} </span>${TX('Metodología', 'Working')}</span> <span class="m-title-2">${TX('de trabajo', 'methodology')}</span></h2>
          <p class="m-sub">${TX('De una palabra a un proyecto', 'From one word to a project')}</p>
          <p class="m-lead">${TX('Mi metodología parte de encontrar esa palabra y convertirla en un concepto que guíe cada decisión de diseño. Así, la tipografía, el color y las imágenes cuentan la misma historia, incluso cuando el mensaje se expresa con pocos elementos.', 'My methodology starts by finding that word and turning it into a concept that guides every design decision. That way, typography, color and images tell the same story, even when the message is expressed with just a few elements.')}</p>
        </header>

        <div class="m-ui">
          <div class="m-track" role="tablist" aria-label="${'Etapas de la metodología'}" data-en-label="Methodology stages">
            <span class="m-line" aria-hidden="true"><i></i></span>
            ${STEPS.map(([short], i) => `<button class="m-dot${i === 6 ? ' is-dec' : ''}" type="button" role="tab" id="mt${pad(i)}" aria-controls="mp${pad(i)}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
              <b>${i === 6 ? `<i>${pad(i)}</i>` : pad(i)}</b><span>${TX(short[0], short[1])}</span></button>`).join('')}
            <span class="m-dec-tag" aria-hidden="true">${TX('Decisión', 'Decision')}</span>
          </div>

          <div class="m-panels">
            ${STEPS.map(([, title, text, you], i) => `
            <article class="m-panel${i === 6 ? ' is-dec' : ''}" id="mp${pad(i)}" role="tabpanel" aria-labelledby="mt${pad(i)}">
              <svg class="m-fig" viewBox="0 0 240 140" aria-hidden="true">${FIG[i]}</svg>
              <div class="m-txt">
                <p class="m-num" aria-hidden="true">${pad(i)}<small>/08</small></p>
                <h3 class="m-h">${TX(title[0], title[1])}</h3>
                <p class="m-p">${TX(text[0], text[1])}</p>
                <p class="m-who${you ? ' with-you' : ''}"><i class="m-me" aria-hidden="true"></i><i class="m-you" aria-hidden="true"></i>${you ? TX('Tú y yo', 'You and me') : TX('Yo', 'Me')}</p>
              </div>
            </article>`).join('')}
          </div>

          <div class="m-nav">
            <button class="m-arrow" type="button" data-d="-1" aria-label="Etapa anterior" data-en-label="Previous stage"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
            <button class="m-arrow" type="button" data-d="1" aria-label="Etapa siguiente" data-en-label="Next stage"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
            <p class="m-hint">${TX('Toca un número o usa las flechas', 'Tap a number or use the arrows')}</p>
          </div>
        </div>
      </div>
    </section>`;

  // Interacción (se activa después de construir la página)
  window.METODO_INIT = (reduce) => {
    const sec = document.getElementById('metodologia'); if (!sec) return;
    const tabs = [...sec.querySelectorAll('.m-dot')], panels = [...sec.querySelectorAll('.m-panel')], line = sec.querySelector('.m-line i');
    sec.classList.add('m-js');
    let cur = 0;
    function show(i, focus) {
      i = Math.max(0, Math.min(tabs.length - 1, i));
      const dir = i >= cur ? 1 : -1; cur = i;
      tabs.forEach((t, k) => { const on = k === i; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; t.classList.toggle('done', k < i); });
      panels.forEach((p, k) => { const off = k !== i; p.classList.toggle('m-off', off); p.inert = off; p.setAttribute('aria-hidden', String(off)); });
      const p = panels[i];
      if (!reduce) { p.style.setProperty('--dir', dir); p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); }
      line.style.transform = `scaleX(${i / (tabs.length - 1)})`;
      sec.querySelector('[data-d="-1"]').disabled = i === 0;
      sec.querySelector('[data-d="1"]').disabled = i === tabs.length - 1;
      if (focus) tabs[i].focus({ preventScroll: true });
    }
    tabs.forEach((t, k) => t.addEventListener('click', () => show(k)));
    sec.querySelectorAll('.m-arrow').forEach(b => b.addEventListener('click', () => show(cur + +b.dataset.d)));
    sec.querySelector('.m-track').addEventListener('keydown', e => {
      const m = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (m) { e.preventDefault(); show(cur + m, true); }
      if (e.key === 'Home') { e.preventDefault(); show(0, true); }
      if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); }
    });
    // deslizar en el celular
    const box = sec.querySelector('.m-panels'); let sx = null, sy = 0;
    box.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', e => {
      if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    show(0);
    // «MI»: la pelota naranja cae y rebota al aparecer la sección; al tocarla salta (y suena la monedita)
    const mi = sec.querySelector('.m-mi');
    if (mi) {
      const jump = () => { if (reduce) return; mi.classList.remove('jump'); void mi.offsetWidth; mi.classList.add('jump'); };
      mi.addEventListener('click', () => { jump(); try { MUSIC.sfxInit(); MUSIC.sfx('coin'); } catch (e) {} });
      mi.addEventListener('mouseenter', jump);
      if (!reduce && 'IntersectionObserver' in window) {
        mi.classList.add('wait');
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { mi.classList.remove('wait'); mi.classList.add('drop'); io.disconnect(); } }), { threshold: .5 });
        io.observe(sec.querySelector('.m-title'));
      }
    }
  };
})();
