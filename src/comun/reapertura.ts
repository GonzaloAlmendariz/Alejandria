/* Al abrir la app se vuelve a la última pantalla, si no pasó mucho tiempo. */
export type Ultimo = { ruta: string; t: number; version: string; recuerdo: Record<string, unknown> };
const HORAS = 12;
/** Pantallas de estudio. Ajustes no: se entra para una sola cosa. */
const VUELVEN = /^#\/(ficha|capitulo|guia|historia|laboratorio)\/[^/]+|^#\/(indice|laboratorio|repaso)$/;

/** Lo que se debe reabrir, o null si toca la Portada. Con otra versión se abre la pantalla desde el principio: la posición pudo cambiar. */
export function reabre(crudo: string | null, ahora: number, version: string): Ultimo | null {
  try {
    const u = JSON.parse(crudo ?? "null") as Ultimo | null;
    if (!u || !VUELVEN.test(u.ruta) || !(ahora - u.t >= 0 && ahora - u.t < HORAS * 3_600_000)) return null;
    return u.version === version ? u : { ...u, recuerdo: {} };
  } catch { return null; }
}
