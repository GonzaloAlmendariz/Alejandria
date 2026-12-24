/* Las fichas recorridas en una consulta. Cada una recuerda su parada en el historial, para volver al punto donde se dejó. */
export type Parada = { id: string; k: string; n: number };
export const TOPE = 5;

/** El camino después de llegar a una ficha. Volver a una parada no lo cambia; seguir desde ella olvida las de adelante.
 *  `antes` es la parada de la que se viene, si era una ficha. Sin ella, el camino empieza de cero. */
export function sigueCamino(l: Parada[], va: Parada, antes: string | null): Parada[] {
  if (l.some((p) => p.k === va.k)) return l;
  const i = antes === null ? -1 : l.findIndex((p) => p.k === antes);
  return [...l.slice(0, i + 1).filter((p) => p.id !== va.id), va].slice(-TOPE);
}
