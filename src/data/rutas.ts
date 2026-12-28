import type { Lang } from './piezas';
export const VISTA = !!import.meta.env.PUBLIC_VISTA; // vista previa: borradores visibles y sin indexar
// Rellena youtube cuando el canal audiovisual esté confirmado: aparecerá en el pie y en los datos de persona.
export const redes = { instagram: 'https://instagram.com/diegodpl', tiktok: 'https://tiktok.com/@diegodpl_', strava: 'https://strava.app.link/giTZK7vy35b', youtube: '' };
export const rutas = {
  es: { inicio: '/', pieza: (id: string) => `/trabajo/${id}/`, serie: '/mi-camino/', fotos: '/fotografia/', kit: '/media-kit/', diario: '/diario/' },
  en: { inicio: '/en/', pieza: (id: string) => `/en/work/${id}/`, serie: '/en/mi-camino/', fotos: '/en/photography/', kit: '/en/media-kit/', diario: '/diario/' },
} satisfies Record<Lang, unknown>;
