import { dia } from './dia.js';
import { cine, reproductor } from './cine.js';
import { pelicula } from './pelicula.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

if ($('[data-dia]')) dia($('[data-dia]'));
$$('.fi__cine').forEach(reproductor);
const abre = cine($('[data-cine]'));

// Cabecera: se esconde al bajar, vuelve al subir.
const cab = $('[data-cab]'), menu = $('.cab__menu'); let y0 = scrollY;
addEventListener('scroll', () => { const y = scrollY; cab.classList.toggle('fuera', y > y0 && y > 200 && !cab.classList.contains('abierta')); cab.classList.toggle('solida', y > innerHeight * .7); if (Math.abs(y - y0) > 6) y0 = y; }, { passive: true });
const abrirMenu = (si) => { cab.classList.toggle('abierta', si); document.documentElement.classList.toggle('fijo', si); menu.setAttribute('aria-expanded', si); menu.textContent = si ? menu.dataset.cerrar : menu.dataset.abrir; };
menu.addEventListener('click', () => abrirMenu(!cab.classList.contains('abierta')));
$$('.cab__nav a').forEach((a) => a.addEventListener('click', () => abrirMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && cab.classList.contains('abierta')) { abrirMenu(false); menu.focus(); } });

// Películas: bucles solo en pantalla, y nunca con movimiento reducido o ahorro de datos.
// Si el móvil prohíbe reproducir solo (bajo consumo), se descodifican sobre un lienzo (pelicula.js).
const presos = new Map(), cintas = new Map(); let gira = false;
const vuelta = (ahora) => { gira = presos.size > 0; if (!gira) return; requestAnimationFrame(vuelta); presos.forEach((t0, v) => { const c = cintas.get(v); if (c?.pinta && c.pinta((ahora - t0) / 1000 % c.dur)) c.lienzo.classList.add('on'); }); };
const encierra = (v) => {
  if (presos.has(v)) return; presos.set(v, performance.now());
  if (!cintas.has(v)) { cintas.set(v, {}); pelicula(v.dataset.bucle).then((c) => { if (!c) return; c.lienzo.className = 'bucle'; c.lienzo.setAttribute('aria-hidden', 'true'); v.after(c.lienzo); cintas.set(v, c); if (presos.has(v)) presos.set(v, performance.now()); }).catch(() => {}); }
  if (!gira) { gira = true; requestAnimationFrame(vuelta); }
};
const rueda = (v) => v.play().then(() => { presos.delete(v); v.classList.add('on'); }).catch((e) => { if (e.name === 'NotAllowedError') encierra(v); });
const ver = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: si }) => { if (si) { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.bucle; } rueda(v); } else { presos.delete(v); v.pause(); } }));
for (const n of ['touchend', 'click']) addEventListener(n, () => [...presos.keys()].filter((v) => !cintas.get(v)?.pinta).forEach(rueda), { passive: true });
if (!quieto && !navigator.connection?.saveData) $$('[data-bucle]').forEach((v) => ver.observe(v));
$$('[data-ver]').forEach((b) => b.addEventListener('click', () => abre(b.dataset.ver)));

// Fotos: se abren enteras, con botones, flechas o gesto.
const gal = $('[data-galeria]'), lupa = $('[data-lupa]');
if (gal) {
  const fs = $$('[data-foto] img', gal), im = $('img', lupa), num = $('span', lupa); let n = 0, x0;
  const pon = (k) => { n = (k + fs.length) % fs.length; const f = fs[n]; im.src = ''; im.sizes = '100vw'; im.srcset = f.srcset; im.src = f.src; im.alt = f.alt; num.textContent = `${n + 1} / ${fs.length}`; };
  $$('[data-foto]', gal).forEach((b, k) => b.addEventListener('click', () => { pon(k); lupa.showModal(); }));
  $$('[data-paso]', lupa).forEach((b) => b.addEventListener('click', () => pon(n + +b.dataset.paso)));
  $('[data-cerrar]', lupa).addEventListener('click', () => lupa.close());
  lupa.addEventListener('click', (e) => { if (e.target === lupa) lupa.close(); });
  lupa.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) pon(n + d); });
  im.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true }); im.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) pon(n - Math.sign(d)); });
}

// Contacto
// El tipo de encargo viaja hasta el formulario, también desde otra página.
const marca = (i) => { const r = $(`#tipo-${i}`); if (r) r.checked = true; return !!r; };
$$('[data-tipo]').forEach((a) => a.addEventListener('click', () => { if (!marca(a.dataset.tipo)) try { sessionStorage.setItem('dpl-tipo', a.dataset.tipo); } catch {} }));
try { const i = sessionStorage.getItem('dpl-tipo'); if (i !== null && marca(i)) sessionStorage.removeItem('dpl-tipo'); } catch {}
const form = $('[data-form]');
form?.addEventListener('submit', async (e) => {
  e.preventDefault(); const est = $('[data-estado]', form), bt = $('[type=submit]', form), mal = $$('[required]', form).filter((c) => { const no = !c.checkValidity(); c.setAttribute('aria-invalid', no); return no; });
  if (mal.length) { est.textContent = form.dataset.falta; mal[0].focus(); return; }
  bt.disabled = true; est.textContent = form.dataset.enviando;
  try {
    const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) }); const j = await r.json();
    if (!r.ok || !j.success) throw 0; est.textContent = form.dataset.ok; form.reset(); window.gtag?.('event', 'generate_lead');
  } catch { est.textContent = form.dataset.mal; } finally { bt.disabled = false; }
});

// Consentimiento (misma clave que la web anterior: quien ya eligió no vuelve a ver el aviso)
const CL = 'dpl-consent', ga = document.documentElement.dataset.ga, aviso = $('[data-consent]');
const lee = () => { try { const { v, t } = JSON.parse(localStorage.getItem(CL)); return Date.now() - t < 31536e6 ? v : null; } catch { return null; } };
const aplica = (v) => {
  window[`ga-disable-${ga}`] = v !== 'granted';
  if (v !== 'granted') { document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((c) => c.startsWith('_ga')).forEach((c) => ['', `;domain=.${location.hostname.replace(/^www\./, '')}`].forEach((d) => { document.cookie = `${c}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d}`; })); return; }
  if (window.gtag) return; window.dataLayer = []; window.gtag = function () { window.dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', ga);
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${ga}` }));
};
const c = lee(); if (c) aplica(c); else {
  // En la portada espera a que se baje: no tapa el montaje, y sin respuesta no se mide nada.
  const sale = () => { if ($('[data-dia]') && scrollY < innerHeight * .8) return; aviso.hidden = false; removeEventListener('scroll', sale); };
  addEventListener('scroll', sale, { passive: true }); setTimeout(sale, 1200);
}
$$('[data-consent-choice]').forEach((b) => b.addEventListener('click', () => { const v = b.dataset.consentChoice; try { localStorage.setItem(CL, JSON.stringify({ v, t: Date.now() })); } catch {} aplica(v); aviso.hidden = true; }));
$$('[data-consent-open]').forEach((b) => b.addEventListener('click', () => { aviso.hidden = false; $('button', aviso).focus(); }));
