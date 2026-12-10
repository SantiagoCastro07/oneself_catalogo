// Temporada navideña (tienda.json → navidad). Sin dependencias de Astro: se usa al compilar y en el navegador.
import tienda from '../data/tienda.json';

export interface DiaNavidad { fecha: string; perfume: string; descuento: number }
interface Navidad {
  desde: string; hasta: string; corteNacional?: string; corteLocal?: string;
  combos?: string[]; anuncios?: string[];
  empaque?: { precio: number; detalle?: string };
  dias?: DiaNavidad[];
}
export const navidad = (tienda as { navidad?: Navidad }).navidad;

export function navidadActiva(ahora = Date.now()): boolean {
  if (!navidad?.hasta) return false;
  return ahora >= Date.parse(navidad.desde) && ahora < Date.parse(navidad.hasta);
}

/** Fecha de hoy en Colombia (UTC-5, sin horario de verano) como AAAA-MM-DD. */
export const hoyColombia = (ahora = Date.now()) => new Date(ahora - 5 * 3600e3).toISOString().slice(0, 10);

/** Día con el que se compila la web. ONESELF_HOY=AAAA-MM-DD lo simula en local (igual que descargar-catalogo). */
export const hoyCompilacion = () =>
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.ONESELF_HOY || hoyColombia();

export const diasNavidad = (): DiaNavidad[] => (navidadActiva() && navidad?.dias) || [];
export const diaDeHoy = () => diasNavidad().find((d) => d.fecha === hoyCompilacion());

/** Combos navideños en el orden de tienda.json (los slugs que no existan se ignoran). */
export const slugsCombosNavidad = () => (navidadActiva() && navidad?.combos) || [];

export const anunciosNavidad = () => (navidadActiva() && navidad?.anuncios) || [];
export const empaqueRegalo = () => (navidadActiva() ? navidad?.empaque : undefined);

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
/** "19 de diciembre" a partir de una fecha ISO con zona horaria de Colombia. */
export const fechaLarga = (iso: string) => {
  const [, m, d] = hoyColombia(Date.parse(iso)).split('-').map(Number);
  return `${d} de ${MESES[m - 1]}`;
};
