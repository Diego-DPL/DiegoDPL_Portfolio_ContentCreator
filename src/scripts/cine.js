// Reproductor propio: la barra es el color de la película.
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export function reproductor(caja) {
  const v = caja.querySelector('video'), b = caja.querySelector('[data-barra]'), t = caja.querySelector('[data-tiempo]'), m = caja.querySelector('.mandos'), txt = JSON.parse(m.dataset.t);
  const bp = caja.querySelector('[data-play]'), bm = caja.querySelector('[data-mudo]'), bf = caja.querySelector('[data-full]');
  const alterna = () => (v.paused ? v.play().catch(() => {}) : v.pause());
  const estado = () => { caja.classList.toggle('va', !v.paused); bp.setAttribute('aria-label', v.paused ? txt.play : txt.pausa); caja.classList.toggle('mudo', v.muted); bm.setAttribute('aria-label', v.muted ? txt.mudo : txt.son); };
  const pos = () => { const k = v.duration ? v.currentTime / v.duration : 0; b.style.setProperty('--k', k); b.setAttribute('aria-valuenow', Math.round(k * 100)); b.setAttribute('aria-valuetext', mmss(v.currentTime)); t.textContent = `${mmss(v.currentTime)} / ${mmss(v.duration || 0)}`; };
  const cc = caja.querySelector('[data-cc]'), av = caja.querySelector('[data-aviso]'), gr = caja.querySelector('[data-grande]');
  const subs = () => { const tr = v.querySelector('track'); cc.hidden = !tr; if (tr) { const on = cc.getAttribute('aria-pressed') === 'true' || (!cc.dataset.toca && document.documentElement.lang === 'en'); cc.setAttribute('aria-pressed', on); tr.track.mode = on ? 'showing' : 'hidden'; } };
  cc.addEventListener('click', () => { const on = cc.getAttribute('aria-pressed') !== 'true'; cc.dataset.toca = 1; cc.setAttribute('aria-pressed', on); v.querySelector('track').track.mode = on ? 'showing' : 'hidden'; });
  v.addEventListener('error', () => { if (!v.getAttribute('src')) return; av.querySelector('a').href = v.currentSrc || v.src; av.hidden = false; }); v.addEventListener('loadedmetadata', () => { av.hidden = true; });
  gr?.addEventListener('click', () => { v.play().catch(() => {}); bp.focus(); }); subs();
  v.addEventListener('click', alterna); bp.addEventListener('click', alterna);
  bm.addEventListener('click', () => { v.muted = !v.muted; }); for (const e of ['play', 'pause', 'volumechange']) v.addEventListener(e, estado);
  for (const e of ['timeupdate', 'loadedmetadata', 'seeking']) v.addEventListener(e, pos);
  const ir = (e) => { const r = b.getBoundingClientRect(); if (v.duration) v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration; };
  b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); ir(e); }); b.addEventListener('pointermove', (e) => { if (e.buttons) ir(e); });
  caja.addEventListener('keydown', (e) => { const d = { ArrowRight: 5, ArrowLeft: -5 }[e.key]; if (d) { e.preventDefault(); v.currentTime += d; } else if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); alterna(); } });
  bf.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (caja.requestFullscreen) caja.requestFullscreen().catch(() => {}); else v.webkitEnterFullscreen?.(); });
  estado(); return { v, b, subs };
}
export function cine(dlg) {
  const { v, b, subs } = reproductor(dlg.querySelector('[data-player]')); let id;
  const abre = (nid, k = 0) => {
    if (nid !== id) { id = nid; v.src = `/video/${id}.mp4`; b.style.backgroundImage = `url(/media/${id}-tira.webp)`;
      v.replaceChildren(); if (dlg.dataset.subs.split(' ').includes(id)) v.append(Object.assign(document.createElement('track'), { kind: 'subtitles', srclang: 'en', label: 'English', src: `/subs/${id}.en.vtt` })); subs(); }
    const pon = () => { v.currentTime = k * v.duration; }; v.readyState ? pon() : v.addEventListener('loadedmetadata', pon, { once: true });
    dlg.showModal(); document.documentElement.classList.add('fijo'); v.muted = false; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    window.gtag?.('event', 'ver_pieza', { pieza: id });
  };
  dlg.addEventListener('close', () => { v.pause(); document.documentElement.classList.remove('fijo'); });
  dlg.querySelector('[data-cerrar]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  return abre;
}
