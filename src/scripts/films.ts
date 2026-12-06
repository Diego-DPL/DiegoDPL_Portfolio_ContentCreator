/**
 * LAS PIEZAS
 * ----------
 * Dos cosas:
 *
 *   1. Los bucles mudos de las tarjetas. No se descargan hasta que la
 *      tarjeta se acerca a pantalla y se paran al salir: nunca hay más
 *      vídeo en marcha del que se está viendo. Con «reducir movimiento» o
 *      ahorro de datos no se cargan y queda la portada.
 *
 *   2. La sala. Al pulsar una tarjeta se abre un <dialog> con la pieza
 *      entera y sonido. Mientras está abierta se avisa al resto de la web
 *      (`cine:open` / `cine:close`) para que pare el scroll suave y calle
 *      el viento.
 */

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SAVE_DATA =
  (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData === true;

export function initFilms(): void {
  const roots = document.querySelectorAll<HTMLElement>('[data-films]');
  if (!roots.length) return;

  /* — Bucles — */
  if (!REDUCED && !SAVE_DATA) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            if (!video.src && video.dataset.src) video.src = video.dataset.src;
            video
              .play()
              .then(() => video.classList.add('is-playing'))
              .catch(() => {
                /* sin autoplay (ahorro de batería): se queda la portada */
              });
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: '10% 0px', threshold: 0.25 },
    );
    document.querySelectorAll<HTMLVideoElement>('[data-film-loop]').forEach((v) => io.observe(v));
  }

  /* — La sala — */
  roots.forEach((root) => {
    const dialog = root.querySelector<HTMLDialogElement>('[data-cine]');
    const player = dialog?.querySelector<HTMLVideoElement>('[data-cine-video]');
    const stage = dialog?.querySelector<HTMLElement>('[data-cine-stage]');
    const title = dialog?.querySelector<HTMLElement>('[data-cine-title]');
    if (!dialog || !player || !stage || typeof dialog.showModal !== 'function') return;

    let opener: HTMLElement | null = null;

    const fit = (): void => {
      const [w, h] = (stage.style.getPropertyValue('--cine-ratio') || '16 / 9')
        .split('/')
        .map((n) => Number(n.trim()));
      const ratio = (w || 16) / (h || 9);
      // El hueco útil es la ventana menos la barra de arriba y los márgenes
      const cs = getComputedStyle(stage);
      const availW = window.innerWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const availH =
        window.innerHeight - stage.getBoundingClientRect().top - parseFloat(cs.paddingBottom);
      // Tan grande como quepa sin deformar ni recortar
      const width = Math.min(availW, availH * ratio);
      player.style.width = `${Math.floor(width)}px`;
      player.style.height = `${Math.floor(width / ratio)}px`;
    };

    root.querySelectorAll<HTMLAnchorElement>('[data-film]').forEach((link) => {
      link.addEventListener('click', (e) => {
        // Con Cmd/Ctrl o botón central, que el enlace haga de enlace
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        opener = link;

        stage.style.setProperty('--cine-ratio', link.dataset.filmRatio ?? '16 / 9');
        if (title) title.textContent = link.dataset.filmTitle ?? '';
        const poster = link.querySelector('img');
        if (poster) player.poster = poster.currentSrc || poster.src;
        player.src = link.href;

        dialog.showModal();
        fit();
        document.dispatchEvent(new CustomEvent('cine:open'));
        // Pausa los bucles: una sola cosa moviéndose
        document.querySelectorAll<HTMLVideoElement>('[data-film-loop]').forEach((v) => v.pause());
        player.play().catch(() => {
          /* si el navegador no deja, quedan los controles */
        });
      });
    });

    dialog.querySelector('[data-cine-close]')?.addEventListener('click', () => dialog.close());
    // Clic fuera del vídeo (en el fondo de la sala) también cierra
    stage.addEventListener('click', (e) => {
      if (e.target === stage) dialog.close();
    });
    window.addEventListener('resize', () => dialog.open && fit());

    dialog.addEventListener('close', () => {
      player.pause();
      player.removeAttribute('src');
      player.load(); // suelta la descarga en curso
      document.dispatchEvent(new CustomEvent('cine:close'));
      // Los bucles que sigan en pantalla vuelven a andar
      document.querySelectorAll<HTMLVideoElement>('[data-film-loop].is-playing').forEach((v) => {
        const r = v.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) void v.play().catch(() => {});
      });
      opener?.focus({ preventScroll: true });
      opener = null;
    });
  });
}
