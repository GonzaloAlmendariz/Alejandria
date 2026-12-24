/* El tamaño de letra se elige en cada equipo: el iPad y la Mac se leen a distancias distintas. */
export const LETRAS = [["normal", "Normal"], ["grande", "Grande"], ["muy-grande", "Muy grande"]] as const;
export type Letra = (typeof LETRAS)[number][0];
const CLAVE = "alejandria-letra";

export function guardada(): Letra {
  try { const t = localStorage.getItem(CLAVE); return LETRAS.find(([k]) => k === t)?.[0] ?? "normal"; } catch { return "normal"; }
}
export function elige(t: Letra) {
  try { localStorage.setItem(CLAVE, t); } catch { /* vale hasta cerrar */ }
  window.dispatchEvent(new Event("letra"));
}
