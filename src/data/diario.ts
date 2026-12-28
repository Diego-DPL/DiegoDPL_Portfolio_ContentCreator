import { getCollection } from 'astro:content';
import { VISTA } from './rutas';
export const notas = async () => (await getCollection('diario', (n) => VISTA || !n.data.borrador)).sort((a, b) => +b.data.fecha - +a.data.fecha);
export const notaDe = async (pieza: string) => (await notas()).find((n) => n.data.pieza === pieza);
