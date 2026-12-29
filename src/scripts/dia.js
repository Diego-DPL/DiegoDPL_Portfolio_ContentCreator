// La portada: un día montado con planos de las cinco películas.
// Se recorre arrastrando. Al arrastrar deprisa, el "obturador" se abre y la imagen se arrastra;
// mientras tanto se dibuja un atlas de fotogramas y, al parar, el vídeo ya está en su sitio.
import { pelicula } from './pelicula.js';
const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision mediump float;varying vec2 v;uniform sampler2D a,b,prev;uniform vec4 rb;uniform vec2 cob;uniform float mezcla,vel,dir,cola,quema,reloj;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
vec3 atlas(vec2 u){vec2 c=(u-.5)*cob+.5;c=clamp(c,.004,.996);c.y=1.-c.y;return texture2D(b,rb.xy+c*rb.zw).rgb;}
vec3 peli(vec2 u){vec2 c=(u-.5)*cob+.5;c.y=1.-c.y;return texture2D(a,c).rgb;}
void main(){vec3 s=vec3(0.);float w=vel*.16;
for(int i=0;i<9;i++){float k=(float(i)/8.-.5);vec2 u=v+vec2(k*w,sin(v.x*9.+k*3.)*vel*.006);s+=mix(peli(u),atlas(u),mezcla);}
s/=9.;
if(quema>.001){float e=v.x*.55+rn(v*2.2+reloj*.7)*.5+rn(v*5.+reloj)*.18;float q=smoothstep(1.25-quema*1.2,1.75-quema*1.2,e);vec3 r=mix(vec3(.6,.1,.03),vec3(.95,.44,.14),smoothstep(.1,.5,q));r=mix(r,vec3(1.,.84,.56),smoothstep(.5,1.,q));s=1.-(1.-s)*(1.-r*q);}
vec3 h=texture2D(prev,v+vec2(dir*vel*.018,0.)).rgb;gl_FragColor=vec4(mix(s,h,pow(min(.86,vel*1.1),cola)),1.);}`;
const COPIA = 'precision mediump float;varying vec2 v;uniform sampler2D prev;void main(){gl_FragColor=vec4(texture2D(prev,v).rgb,1.);}';

export function dia(raiz) {
  const d = JSON.parse(raiz.dataset.dia), $ = (s) => raiz.querySelector(s);
  const vid = $('video'), cv = $('canvas'), tira = $('[data-tira]'), aguja = $('[data-aguja]'), sub = $('[data-sub]'), enl = sub.firstElementChild, boton = $('[data-pausar]');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, ligero = quieto || navigator.connection?.saveData;
  let ini = 0; const pl = d.planos.map((p) => ({ ...p, i: ini / d.fps, f: (ini += p.n) / d.fps }));
  const T = ini / d.fps, plano = (x) => { const k = pl.findIndex((p) => x < p.f); return k < 0 ? pl.length - 1 : k; }, lim = (x) => Math.max(0, Math.min(T - .05, x));
  const inicio = ligero ? pl[9].i + 1 : 0; // sin vídeo, el póster: el arco
  let t = inicio, meta = inicio, vel = 0, dir = 1, mano = false, anclado = false, pausado = !!ligero, visible = true, plAnt = -1, prisa = 0, sucio = true, tDib = -1;
  let o, cols, filas, asp, atlas, atlasOk = false, gl, prog, cop, fbo, u, texV, texA, uPrev, proyector = false, cinta = null, reloj = 0, ultimo = 0, ancho = 0, antes = 0, tAnt = t, real = .016, corre = false, eraPrisa;

  // Horizontal o vertical, cada uno con su montaje. Al girar el móvil se cambia sin perder el instante.
  function monta(forzar) {
    const n = innerWidth <= innerHeight ? 'v' : 'h'; if (n === o && !forzar) return;
    const cambio = !!o; o = n; cols = o === 'v' ? 7 : 6; filas = Math.ceil(pl.length / cols); asp = o === 'v' ? 9 / 16 : 1.5; atlasOk = false; sucio = true;
    if (!ligero || cambio && vid.src) carga();
  }
  function carga() {
    if (vid.dataset.o !== o) { const x = t; vid.dataset.o = o; vid.preload = 'auto'; vid.src = `/reel/dia-${o}.mp4`; vid.addEventListener('loadedmetadata', () => { vid.currentTime = lim(x); }, { once: true }); vid.addEventListener('canplay', arranca, { once: true }); if (proyector) carrete(); }
    const a = new Image(), mio = o; atlas = a; a.src = `/reel/dia-${o}.jpg`;
    a.decode().then(() => { if (mio !== o) return; if (gl) try { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texA); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, a); } catch { sinGl(); } atlasOk = true; sucio = true; }).catch(() => {});
  }

  try {
    gl = cv.getContext('webgl', { alpha: false, antialias: false });
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const mk = (f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); return p; };
    prog = mk(FRAG); cop = mk(COPIA); uPrev = gl.getUniformLocation(cop, 'prev');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(['a', 'b', 'prev', 'rb', 'cob', 'mezcla', 'vel', 'dir', 'cola', 'quema', 'reloj'].map((n) => [n, gl.getUniformLocation(prog, n)])); texV = tex(); texA = tex();
  } catch { sinGl(); }
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); sinGl(); });
  function tex() { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3)); return x; }
  function sinGl() { gl = null; raiz.classList.remove('gl'); raiz.classList.add('sin-gl'); }
  function talla() {
    const r = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(cv.clientWidth * r), h = Math.round(cv.clientHeight * r); if (fbo && cv.width === w && cv.height === h) return;
    fbo?.forEach((b) => { gl.deleteTexture(b.x); gl.deleteFramebuffer(b.f); }); cv.width = w; cv.height = h;
    fbo = [0, 1].map(() => { const x = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return { x, f }; });
  }
  function dibuja(mov) {
    if (!gl && proyector && cinta) { if (!cinta.lienzo.isConnected) { cinta.lienzo.style.opacity = 1; $('[data-lienzo]').append(cinta.lienzo); } cinta.pinta(t); return; }
    if (!gl) { if (vid.readyState > 1) raiz.classList.add('con-video'); return; }
    if (!sucio && !mov && !vel && !proyector && tDib === vid.currentTime) return; // nada nuevo que enseñar
    const nuevo = proyector && cinta && !mov && cinta.pinta(t), fuente = proyector ? (cinta?.vale(t) ? cinta.lienzo : null) : vid.readyState > 1 && !vid.seeking ? vid : null;
    if (proyector && !mov && !vel && !nuevo && fuente && !sucio) return;
    if (proyector && cinta && !mov && !fuente && performance.now() - ultimo < 500) return; // aguanta el fotograma mientras llega el siguiente
    const deAtlas = mov || !fuente; if (deAtlas && !atlasOk) return; talla();
    if (!deAtlas) try { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texV); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, fuente); } catch { return sinGl(); }
    const k = plano(t), ac = cv.width / cv.height;
    gl.useProgram(prog); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[0].f); gl.viewport(0, 0, cv.width, cv.height);
    [[texV, 'a'], [texA, 'b'], [fbo[1].x, 'prev']].forEach(([x, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[n], i); });
    gl.uniform4f(u.rb, (k % cols) / cols, Math.floor(k / cols) / filas, 1 / cols, 1 / filas); gl.uniform2f(u.cob, ...(ac > asp ? [1, asp / ac] : [ac / asp, 1]));
    gl.uniform1f(u.mezcla, deAtlas ? 1 : 0); gl.uniform1f(u.vel, quieto ? 0 : vel); gl.uniform1f(u.dir, dir); gl.uniform1f(u.quema, quema()); gl.uniform1f(u.reloj, performance.now() / 900 % 500); gl.uniform1f(u.cola, Math.max(.4, real * 60)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(cop); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, fbo[0].x); gl.uniform1i(uPrev, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    fbo.reverse(); raiz.classList.add('gl'); sucio = deAtlas; tDib = deAtlas ? -1 : vid.currentTime; if (!deAtlas) ultimo = performance.now();
  }
  // El velo: 0,7 s al empezar y al acabar el rollo, y un asomo de luz con la prisa.
  function quema() { if (quieto) return 0; const bordes = anclado || pausado ? 0 : Math.max(1 - t / .7, 1 - (T - t) / .7, 0); return Math.min(1, Math.max(bordes, vel * .6)); }
  function rotulo(k, ahora) {
    const W = tira.clientWidth, p = pl[k], pr = ahora < prisa; aguja.style.transform = `translateX(${t / T * W}px)`;
    if (k !== plAnt || pr !== eraPrisa) {
      enl.textContent = pr ? raiz.dataset.parar : p.s; enl.setAttribute('href', (window.__b ?? '/') + p.u.slice(1) + (window.__b === undefined ? '' : 'index.html')); raiz.classList.toggle('deprisa', pr);
      tira.setAttribute('aria-valuenow', k + 1); tira.setAttribute('aria-valuetext', `${k + 1} / ${pl.length}. ${p.s}`); tira.children[plAnt]?.classList.remove('on'); tira.children[k].classList.add('on'); plAnt = k; eraPrisa = pr; ancho = sub.offsetWidth;
    }
    sub.style.transform = `translateX(${Math.max(0, Math.min(W - ancho, t / T * W - ancho / 2))}px)`;
  }
  function paso(ahora) {
    if (!visible) { corre = false; return; } requestAnimationFrame(paso);
    real = Math.min(.25, (ahora - antes) / 1000) || .016; antes = ahora; const dt = Math.min(.05, real); let mov = false;
    if (anclado) {
      t += (meta - t) * Math.min(1, dt * 14); mov = Math.abs(meta - t) > .05; if (!mov) t = meta;
      if (!proyector && !vid.seeking && Math.abs(vid.currentTime - meta) > .04) ir(meta);
      if (!mano && !mov && (proyector || !vid.seeking)) { anclado = false; reloj = meta; arranca(); }
    } else if (proyector) {
      if (!pausado) reloj = (reloj + real) % (T - .05); t = reloj;
    } else if (vid.readyState > 1) t = vid.currentTime;
    const v = Math.abs(t - tAnt) / dt; if (mov) dir = t > tAnt ? 1 : -1; tAnt = t;
    const obj = mov ? Math.min(1, v / 26) : 0; vel += (obj - vel) * Math.min(1, real * (obj > vel ? 14 : 5)); if (vel < .004) vel = 0;
    if (mano && v > 34) prisa = ahora + 900;
    dibuja(mov); rotulo(plano(t), ahora);
  }
  function sigue() { if (corre || !visible) return; corre = true; antes = performance.now(); requestAnimationFrame(paso); }
  function ir(x) { try { vid.currentTime = lim(x); } catch {} }
  function agarra(x, seco) { if (!vid.src) carga(); anclado = true; vid.pause(); meta = lim(x); if (seco) { t = tAnt = meta; sucio = true; } }
  // Con el modo de bajo consumo, iPhone y Mac prohíben reproducir solo: entonces descodificamos el
  // montaje nosotros (pelicula.js). Mientras carga, o si el navegador es antiguo, pasan los fotogramas del atlas.
  function proyecta() {
    if (proyector) return; proyector = true; reloj = t; vid.pause(); sigue(); carrete();
  }
  function carrete() { const mio = o; cinta?.cierra(); cinta = null; pelicula(vid.src).then((c) => { if (mio === o) { cinta = c; sucio = true; } else c?.cierra(); }).catch(() => {}); }
  // Si dice que reproduce pero no presenta fotogramas, también proyectamos.
  function vigila() { if (!vid.requestVideoFrameCallback) return; let visto = false; vid.requestVideoFrameCallback(() => { visto = true; }); setTimeout(() => { if (!visto && !vid.paused && visible && !document.hidden && vid.readyState > 2) proyecta(); }, 2000); }
  function arranca() { if (pausado || anclado || proyector || !visible || !vid.src || !vid.paused) return; vid.play().then(vigila, (e) => { if (e.name === 'NotAllowedError') proyecta(); }); }
  const toque = () => { if (proyector && !cinta && !pausado) vid.play().then(() => { proyector = false; if (!visible || anclado) vid.pause(); }).catch(() => {}); };
  for (const n of ['touchend', 'click', 'keydown']) addEventListener(n, toque, { passive: true });
  function pinta() { boton.textContent = pausado ? raiz.dataset.play : raiz.dataset.pausa; }

  // Pulsar salta limpio a ese plano; arrastrar mueve el montaje. El gesto vertical sigue siendo de la página.
  const aT = (e) => { const r = tira.getBoundingClientRect(); return (e.clientX - r.left) / r.width * T; };
  let g = null;
  tira.addEventListener('pointerdown', (e) => { if (e.button) return; g = { x: e.clientX, f: aT }; tira.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') agarra(aT(e), true); });
  const li = $('[data-lienzo]'); li.addEventListener('pointerdown', (e) => { if (e.button) return; const m = t, x = e.clientX; g = { x, f: (v) => m + (v.clientX - x) / innerWidth * T * .7 }; });
  addEventListener('pointermove', (e) => { if (!g || !mano && Math.abs(e.clientX - g.x) < 6) return; mano = true; raiz.classList.add('mano'); agarra(g.f(e)); });
  addEventListener('pointerup', (e) => { if (g?.f === aT && !mano) agarra(aT(e), true); suelta(); }); addEventListener('pointercancel', suelta);
  function suelta() { g = null; mano = false; raiz.classList.remove('mano'); }
  tira.addEventListener('keydown', (e) => {
    const k = plano(anclado ? meta : t), s = { ArrowRight: k + 1, ArrowUp: k + 1, ArrowLeft: k - 1, ArrowDown: k - 1, Home: 0, End: pl.length - 1 }[e.key]; if (s === undefined) return;
    e.preventDefault(); agarra(pl[Math.max(0, Math.min(pl.length - 1, s))].i + .3, true);
  });
  boton.addEventListener('click', () => { pausado = !pausado; pinta(); if (pausado) vid.pause(); else { if (!vid.src) carga(); arranca(); } });
  vid.addEventListener('seeked', () => { sucio = true; });
  addEventListener('resize', () => { sucio = true; monta(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { sigue(); arranca(); } else vid.pause(); }).observe(raiz);
  pinta(); monta(true); sigue();
}
