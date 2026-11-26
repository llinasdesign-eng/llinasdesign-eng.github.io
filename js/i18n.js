/* =====================================================================
   IDIOMA + MODO: un solo interruptor.
   Modo claro  = español · Modo oscuro = inglés (y la portada en colores invertidos).
   - Textos fijos del HTML: atributo data-en (el español es el texto original).
   - aria-label fijo: data-en-label.
   - Textos que arma el JS: I18N.t('español', 'english') o I18N.tx(...) para HTML.
   ===================================================================== */
window.I18N = (() => {
  const html = document.documentElement;
  let lang = 'es';
  try { if (localStorage.getItem('llinas-lang') === 'en') lang = 'en'; } catch (e) {}
  const subs = [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (es, en) => (lang === 'en' && en != null ? en : es);
  // HTML que cambia solo al cambiar de idioma
  const tx = (es, en) => `<span data-es="${esc(es)}" data-en="${esc(en == null ? es : en)}">${esc(t(es, en))}</span>`;
  function apply() {
    html.lang = lang;
    html.classList.toggle('dark', lang === 'en');
    document.querySelectorAll('[data-en]').forEach(el => {
      if (el.dataset.es === undefined) el.dataset.es = el.textContent;
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.es;
    });
    document.querySelectorAll('[data-en-label]').forEach(el => {
      if (el.dataset.esLabel === undefined) el.dataset.esLabel = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.enLabel : el.dataset.esLabel);
    });
    document.title = t('Llinas — Fotografía', 'Llinas — Photography');
    subs.forEach(f => { try { f(lang); } catch (e) { console.error(e); } });
  }
  return {
    get lang() { return lang; },
    get en() { return lang === 'en'; },
    t, tx,
    num: n => n.toLocaleString(lang === 'en' ? 'en-US' : 'es-CO'),
    set(l) { lang = l === 'en' ? 'en' : 'es'; try { localStorage.setItem('llinas-lang', lang); } catch (e) {} apply(); },
    toggle() { this.set(lang === 'en' ? 'es' : 'en'); },
    on(f) { subs.push(f); },
    apply,
  };
})();
document.documentElement.classList.toggle('dark', I18N.en);
