# diegodpl.com

Astro, sin framework de cliente. `npm install`, `npm run dev`, `npm run build` (sale en `dist/`).

- **Vista previa:** `PUBLIC_VISTA=1 npm run build` enseña los borradores y no se indexa.
- **Textos (ES y EN):** `src/data/textos.ts`. **Películas:** `src/data/piezas.ts`. **Redes y rutas:** `src/data/rutas.ts`.
- **Diario:** un `.md` por nota en `src/content/diario/`. Con `borrador: true` no se publica; con `pieza:` se enlaza desde esa película.
- **Montaje de portada:** `scripts/planos.txt` y `npm run montaje` (ffmpeg, Python 3 y Pillow).
- **Vídeos:** `public/video/<id>.mp4` y `<id>-loop.mp4`. **Subtítulos en inglés:** `public/subs/<id>.en.vtt`.
- **Identidad 2027:** colores, grano y velo en `src/styles/pelicula.css`; las texturas se generan con `python3 scripts/pelicula.py` (numpy y Pillow).
