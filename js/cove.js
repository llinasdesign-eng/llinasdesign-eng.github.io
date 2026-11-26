/* =====================================================================
   Intro: fondo blanco con LLINAS arriba. Una pelota negra y plana va y
   viene en horizontal, en bucle; con música, al compás y latiendo en cada pulso. Si el cursor (o el dedo) se acerca,
   huye, solo en horizontal, y luego retoma su vaivén.
   ===================================================================== */
window.COVE = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = document.getElementById('cove'), cv = document.getElementById('coveCv'), ctx = cv.getContext('2d');
  const logo = document.getElementById('introWord');
  let raf = 0, last = 0, W = 0, H = 0, dpr = 1, x = -1, vx = 0, dir = 1, trail = [], mx = -9999, my = -9999, t0 = 0, rep = 0, rv = 0, squash = 1;

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
  }
  function layout() {
    const c = cv.getBoundingClientRect(), l = logo.getBoundingClientRect();
    const ui = document.querySelector('.intro-ui').getBoundingClientRect();
    const R = Math.max(8, Math.min(40, parseFloat(getComputedStyle(logo).fontSize) * 0.08));
    const top = l.bottom - c.top, bottom = ui.top - c.top;
    return { R, y: top + (bottom - top) * 0.42, L: R + 12, Rt: W - R - 12, ox: c.left, oy: c.top };
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const g = layout(), speed = Math.max(70, W / 9);          // vaivén lento
    if (x < 0) { x = g.L; vx = speed; dir = 1; }
    if (!reduce && MUSIC.playing) {
      // Con música: va y viene al compás (8 pulsos por trayecto) y late en cada pulso
      const bt = MUSIC.beat(now), u = ((bt % 16) + 16) % 16 / 8, tri = u < 1 ? u : 2 - u;
      const base = g.L + (g.Rt - g.L) * (0.5 - 0.5 * Math.cos(Math.PI * tri));
      const px = mx - g.ox, py = my - g.oy, dx = base + rep - px, reach = g.R + 120;
      if (Math.abs(dx) < reach && Math.abs(py - g.y) < g.R + 90) rv += (dx === 0 ? 1 : Math.sign(dx)) * (reach - Math.abs(dx)) * 0.9;   // huye, solo en horizontal
      rv = Math.max(-2400, Math.min(2400, rv));
      rv += -rep * 6 * dt; rv *= 0.92; rep += rv * dt;
      x = Math.max(g.L, Math.min(g.Rt, base + rep));
      const fr = bt - Math.floor(bt); squash = 1 - 0.14 * (1 - fr) ** 4;
    } else if (!reduce) {
      squash = 1; rep = 0; rv = 0;
      // huye del cursor
      const px = mx - g.ox, py = my - g.oy, dx = x - px, reach = g.R + 120;
      if (Math.abs(dx) < reach && Math.abs(py - g.y) < g.R + 90) {
        const s = dx === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(dx);
        vx += s * (reach - Math.abs(dx)) * 0.9; dir = s;
        vx = Math.max(-speed * 8, Math.min(speed * 8, vx));
      }
      vx += (dir * speed - vx) * 0.025;                        // vuelve con calma a su ritmo
      x += vx * dt;
      if (x > g.Rt) { x = g.Rt; vx = -Math.abs(vx) * 0.8; dir = -1; }
      if (x < g.L) { x = g.L; vx = Math.abs(vx) * 0.8; dir = 1; }
    }
    if (!reduce) {
      // cámara en mano, muy sutil
      const t = (now - t0) / 1000;
      scene.style.transform = `translate(${(2.5 * Math.sin(t * 0.31) + 1.2 * Math.sin(t * 0.97)).toFixed(2)}px,${(2 * Math.sin(t * 0.23 + 2) + Math.sin(t * 1.13)).toFixed(2)}px)`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    trail.push(x); if (trail.length > 6) trail.shift();
    ctx.fillStyle = '#0a0a0b';
    for (let i = 0; i < trail.length; i++) {
      ctx.globalAlpha = i === trail.length - 1 ? 1 : 0.07 * (i + 1);
      const last = i === trail.length - 1;
      ctx.beginPath(); ctx.ellipse(trail[i], g.y + (last ? g.R * (1 - squash) : 0), g.R * (last ? 2 - squash : 1), g.R * (last ? squash : 1), 0, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  addEventListener('pointerdown', e => { mx = e.clientX; my = e.clientY; });
  addEventListener('pointerleave', () => { mx = my = -9999; });
  addEventListener('resize', () => { if (raf) size(); });
  return {
    start() { cancelAnimationFrame(raf); size(); last = 0; x = -1; trail = []; t0 = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { cancelAnimationFrame(raf); raf = 0; },
  };
})();
