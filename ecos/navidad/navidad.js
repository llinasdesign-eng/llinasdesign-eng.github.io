/* NAVIDAD — el regalo de ECOS I.
   Los textos se editan aquí. {nombre} se cambia por el nombre de cada persona.
   Los libros están cifrados en regalos/: se abren solo con el enlace completo (la parte
   después de #) y el nombre completo. La lista de nombres no está en ningún archivo del sitio. */
(() => {
  const T = {
    bienvenida: [
      'Feliz Navidad.',
      'Que hoy no te falten un abrazo, una mesa con ruido y alguien que te haga reír.',
      'Yo te tengo un regalo. Pero primero dime quién eres.',
    ],
    voz: [
      'Este libro existe gracias a ti.',
      '¿Por qué?',
      'Porque eres una persona tan importante en mi vida que, sin ti, no habría sido posible.',
    ],
    titulo: 'Es tuyo,\n{nombre}',
    carta: 'Lo escribí yo, pero no llegué solo hasta aquí. Llegué por la gente que quiero, y ahí estás tú. Por eso quiero que lo tengas.\n\nGracias por estar en mi vida. Feliz Navidad.',
    vacio: 'Escribe tu nombre para poder encontrar tu regalo.',
    corto: 'Escríbelo completo, con tus apellidos.',
    buscando: 'Buscando tu regalo…',
    no: 'No encuentro ese nombre. Revisa que esté completo, con tus dos apellidos, y vuelve a intentarlo.',
    enlace: 'A este enlace le falta una parte. Ábrelo directo desde el mensaje de WhatsApp.',
    red: 'Se cayó la conexión. Revisa tu internet y vuelve a intentarlo.',
  };

  const $ = s => document.querySelector(s), body = document.body;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clave = decodeURIComponent(location.hash.slice(1)).split(/[^\w-]/)[0];
  const limpio = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z\s]/g, ' ').trim().replace(/\s+/g, ' ');

  /* ---------- Frases: llegan una por una; un toque adelanta ---------- */
  let adelantar = null;
  const pausa = ms => new Promise(r => { const t = setTimeout(fin, ms); function fin() { clearTimeout(t); adelantar = null; r(); } adelantar = fin; });
  const espera = ms => new Promise(r => setTimeout(r, ms));
  addEventListener('click', e => { if (adelantar && !e.target.closest('.snd')) adelantar(); });
  addEventListener('keydown', e => { if (adelantar && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); adelantar(); } });
  async function decir(el, txt, cls = '') {
    el.className = el.className.replace(/ ?\b(ver|ir|nom)\b/g, ''); void el.offsetWidth;
    el.textContent = txt; el.className += ' ver' + (cls && ' ' + cls);
    await espera(450);
    await pausa(1900 + txt.length * 52);
    el.classList.remove('ver'); el.classList.add('ir'); await espera(RM ? 50 : 780);
  }

  /* ---------- Música de Ecos: arranca con el primer toque ---------- */
  const snd = $('#snd'); let audio = null;
  function musica(on) {
    if (!audio) { audio = new Audio(window.DEMO ? DEMO.audio : '../audio/ecos-de-olvido.m4a'); audio.loop = true; audio.volume = .6; }
    snd.hidden = false;
    if (on) audio.play().then(() => snd.setAttribute('aria-pressed', 'true')).catch(() => snd.setAttribute('aria-pressed', 'false'));
    else { audio.pause(); snd.setAttribute('aria-pressed', 'false'); }
  }
  snd.addEventListener('click', () => musica(audio.paused));

  /* ---------- 1 · Bienvenida ---------- */
  let empezo = false;
  $('#sun').addEventListener('click', async e => {
    if (empezo) return; empezo = true; e.stopPropagation();
    body.classList.add('hablando'); musica(true);
    for (const t of T.bienvenida) await decir($('#eco1'), t);
    $('#a1').hidden = true; $('#a2').hidden = false; body.dataset.fase = 'nombre';
    $('#nombre').focus({ preventScroll: true });
    if (!clave && !window.DEMO) aviso(T.enlace);
  });

  /* ---------- 2 · El nombre abre el libro ---------- */
  const form = $('#form'), aviso = t => { $('#aviso').textContent = t; };
  async function buscar(n) {
    if (window.DEMO) return DEMO.abrir(n);
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', enc.encode(n), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(clave), iterations: 250000 }, base, 384));
    const id = [...bits.slice(0, 16)].map(b => b.toString(16).padStart(2, '0')).join('');
    const r = await fetch('regalos/' + id + '.bin');
    if (r.status === 404) return null;
    if (!r.ok) throw new Error('red');
    const d = new Uint8Array(await r.arrayBuffer());
    const k = await crypto.subtle.importKey('raw', bits.slice(16), 'AES-GCM', false, ['decrypt']);
    const p = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, k, d.slice(12)));
    const len = new DataView(p.buffer).getUint32(0);
    return { ...JSON.parse(new TextDecoder().decode(p.slice(4, 4 + len))), pdf: new Blob([p.slice(4 + len)], { type: 'application/pdf' }) };
  }
  let ocupado = false;
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (ocupado) return;
    const n = limpio($('#nombre').value);
    const mal = t => { aviso(t); form.classList.remove('no'); void form.offsetWidth; form.classList.add('no'); $('#nombre').focus(); };
    if (!clave && !window.DEMO) return mal(T.enlace);
    if (!n) return mal(T.vacio);
    if (!n.includes(' ')) return mal(T.corto);
    ocupado = true; $('#abrir').setAttribute('aria-disabled', 'true'); aviso(T.buscando);
    let g; try { g = await buscar(n); } catch (err) { g = undefined; }
    ocupado = false; $('#abrir').removeAttribute('aria-disabled');
    if (g === undefined) return mal(T.red);
    if (g === null) return mal(T.no);
    entregar(g);
  });

  /* ---------- 3 y 4 · Le habla por su nombre y entrega el libro ---------- */
  const PLUMA = '<path d="M20 78C19 60 14 50 12 38 9 20 16 6 25 0c5 10 7 24 3 37-1 4-2 6-3 9l4-3c-2 7-5 10-7 13-1 7-1 14 0 22z"/><path d="M21 60C20 40 21 24 25 6" fill="none" stroke="#EA5B0C" stroke-width=".9"/>';
  function plumas() {
    const n = innerWidth < 700 ? 8 : 14;
    $('#plumas').innerHTML = Array.from({ length: n }, (_, i) => {
      const w = 14 + (i * 7) % 16, d = 15 + (i * 5) % 11;
      return `<svg viewBox="0 0 40 80" width="${w}" height="${w * 2}" style="left:${(i * 61.8 + 6) % 97}%;opacity:${.35 + (i % 4) * .13};animation-duration:${d}s;animation-delay:${1.2 + (i * 2.7) % 13}s">${PLUMA}</svg>`;
    }).join('');
  }
  async function entregar(g) {
    const con = s => s.replace(/\{nombre\}/g, g.trato);
    document.activeElement.blur(); scrollTo(0, 0);
    body.dataset.fase = 'voz'; document.querySelector('meta[name=theme-color]').content = '#EA5B0C';
    $('#hNombre').textContent = g.trato; $('#titulo').textContent = con(T.titulo);
    $('#carta').textContent = (g.frase ? g.frase + '\n\n' : '') + con(T.carta);
    const url = URL.createObjectURL(g.pdf), b = $('#bajar');
    b.href = $('#leer').href = url; b.download = 'ECOS I - Reflejo - para ' + g.nombre + '.pdf';
    await espera(RM ? 0 : 700); $('#a2').hidden = true; await espera(RM ? 0 : 900);
    $('#a3').hidden = false; plumas();
    await decir($('#eco2'), g.trato, 'nom');
    for (const t of T.voz) await decir($('#eco2'), con(t));
    $('#a3').hidden = true; $('#a4').hidden = false; body.dataset.fase = 'libro';
    $('#titulo').focus({ preventScroll: true });
  }
})();
