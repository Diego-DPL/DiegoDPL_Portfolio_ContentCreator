// Proyector propio. Con el modo de bajo consumo, el iPhone no deja arrancar ningún <video> solo,
// ni repinta uno que no ha arrancado. Aquí se descarga el MP4 (H.264, sin sonido), se separan sus
// fotogramas y se descodifican con WebCodecs sobre un lienzo. Si no hay WebCodecs, devuelve null.
function lee(buf) {
  const d = new DataView(buf), txt = (p) => String.fromCharCode(d.getUint8(p), d.getUint8(p + 1), d.getUint8(p + 2), d.getUint8(p + 3));
  const cajas = (i, f) => { const r = {}; while (i + 8 <= f) { let n = d.getUint32(i), c = 8; if (n === 1) { n = Number(d.getBigUint64(i + 8)); c = 16; } if (!n) n = f - i; r[txt(i + 4)] ??= [i + c, i + n]; i += n; } return r; };
  const baja = (raiz, ...ruta) => ruta.reduce((r, n) => cajas(...r[n]), raiz);
  const trak = baja(cajas(0, buf.byteLength), 'moov', 'trak'), mdia = cajas(...trak.mdia), st = baja(mdia, 'minf', 'stbl');
  const h = mdia.mdhd[0], escala = d.getUint32(h + (d.getUint8(h) ? 20 : 12));
  const s = st.stsd[0] + 8, w = d.getUint16(s + 32), alto = d.getUint16(s + 34), avc = cajas(s + 86, s + d.getUint32(s)).avcC;
  const desc = new Uint8Array(buf, avc[0], avc[1] - avc[0]), codec = 'avc1.' + [1, 2, 3].map((k) => desc[k].toString(16).padStart(2, '0')).join('');
  const tabla = (n, k) => { if (!st[n]) return []; const p = st[n][0]; return Array.from({ length: d.getUint32(p + 4) }, (_, i) => Array.from({ length: k }, (_, j) => d.getUint32(p + 8 + (i * k + j) * 4))); };
  const z = st.stsz[0], fijo = d.getUint32(z + 4), N = d.getUint32(z + 8), tam = (i) => fijo || d.getUint32(z + 12 + i * 4);
  const dur = tabla('stts', 2).flatMap(([n, x]) => Array(n).fill(x)), des = tabla('ctts', 2).flatMap(([n, x]) => Array(n).fill(x | 0)), clave = new Set(tabla('stss', 1).map(([x]) => x - 1));
  const tro = tabla('stco', 1).map(([x]) => x), grupos = tabla('stsc', 3), m = []; let i = 0, dts = 0;
  tro.forEach((p, c) => { let g = 0; while (grupos[g + 1] && grupos[g + 1][0] <= c + 1) g++; for (let k = 0; k < grupos[g][1] && i < N; k++, i++) { m.push({ p, n: tam(i), t: dts + (des[i] ?? 0), k: !clave.size || clave.has(i) }); p += tam(i); dts += dur[i]; } });
  const t0 = Math.min(...m.map((x) => x.t)); m.forEach((x) => { x.t = (x.t - t0) / escala; });
  return { m, w, alto, codec, desc, dur: dts / escala };
}

export async function pelicula(url) {
  if (!('VideoDecoder' in window)) return null;
  const buf = await (await fetch(url)).arrayBuffer(), { m, w, alto, codec, desc, dur } = lee(buf), conf = { codec, codedWidth: w, codedHeight: alto, description: desc };
  if (!(await VideoDecoder.isConfigSupported(conf)).supported) return null;
  const lienzo = Object.assign(document.createElement('canvas'), { width: w, height: alto }), cx = lienzo.getContext('2d', { alpha: false });
  let dec, cola = [], sig = 0, pos = -9, ult = -9, roto = 0, fin = false, turno = 0;
  // Se alimenta solo y descarta lo que llega tarde: así no depende de la velocidad a la que pinte la pantalla.
  const alimenta = () => {
    while (dec && sig < m.length && dec.decodeQueueSize < 6 && cola.length < 4 && m[sig].t < ult + .7) { const x = m[sig++]; dec.decode(new EncodedVideoChunk({ type: x.k ? 'key' : 'delta', timestamp: Math.round(x.t * 1e6), data: new Uint8Array(buf, x.p, x.n) })); }
    if (dec && sig >= m.length && !fin) { fin = true; dec.flush().catch(() => {}); }
  };
  const vacia = () => { cola.forEach((f) => f.close()); cola = []; };
  const abre = (t) => {
    const yo = ++turno; vacia(); if (dec && dec.state !== 'closed') dec.close();
    dec = new VideoDecoder({ output: (f) => { if (yo !== turno) return f.close(); if (f.timestamp / 1e6 <= ult + .02) vacia(); cola.push(f); alimenta(); }, error: () => { if (yo === turno) { roto++; dec = null; } } }); dec.configure(conf);
    sig = 0; m.forEach((x, i) => { if (x.k && x.t <= t + .001) sig = i; }); fin = false; ult = t;
  };
  return {
    lienzo, dur,
    vale: (t) => Math.abs(pos - t) < .8,
    // Avanza hasta el segundo t. Devuelve true si ha dibujado un fotograma nuevo.
    pinta(t) {
      if (roto > 3) return false;
      if (!dec || t < ult - .05 || t > ult + 1) abre(t); ult = t;
      alimenta();
      let f = null; while (cola.length && cola[0].timestamp / 1e6 <= t + .02) { f?.close(); f = cola.shift(); }
      if (!f) return false; pos = f.timestamp / 1e6; cx.drawImage(f, 0, 0, w, alto); f.close(); return true;
    },
    cierra() { turno++; vacia(); if (dec && dec.state !== 'closed') dec.close(); dec = null; },
  };
}
