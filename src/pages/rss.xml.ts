import { notas } from '../data/diario';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export async function GET() {
  const e = await notas();
  const items = e.map((p) => { const u = `https://diegodpl.com/diario/${p.id}/`; return `<item><title>${x(p.data.titulo)}</title><link>${u}</link><guid isPermaLink="true">${u}</guid><description>${x(p.data.resumen)}</description><pubDate>${p.data.fecha.toUTCString()}</pubDate></item>`; }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Diario de Diego DPL</title><description>Notas de rodaje, entrenamiento, viajes y oficio.</description><link>https://diegodpl.com/</link><language>es-ES</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
