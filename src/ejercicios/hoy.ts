import { useState } from "react";
import { dia } from "../avance/eventos";

/* Lo que se hizo hoy en cada problema. Vive en este equipo, fuera del avance, y se olvida al día siguiente: volver a ver la respuesta quitaría el esfuerzo de recordarla. */

function diario<T extends { dia: number }>(nombre: string) {
  const m = new Map<string, T>();
  try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(nombre) ?? "{}") as Record<string, T>)) if (v?.dia === dia(Date.now())) m.set(k, v); } catch { /* sin almacenamiento */ }
  return {
    lee: (k: string) => { const v = m.get(k); return v?.dia === dia(Date.now()) ? v : undefined; },
    pon: (k: string, v: T | null) => { if (v) m.set(k, v); else m.delete(k); try { localStorage.setItem(nombre, JSON.stringify(Object.fromEntries(m))); } catch { /* sin almacenamiento: queda mientras la app siga abierta */ } },
  };
}

/** La ayuda abierta. Sigue contando si se cierra, si se sale y se vuelve, o si la app se recarga. */
type Ayuda = { dia: number; pista: boolean; solucion: boolean };
const ayudas = diario<Ayuda>("alejandria-ayudas");
export const ayudaDe = (clave: string): Ayuda => ayudas.lee(clave) ?? { dia: dia(Date.now()), pista: false, solucion: false };
export const abreAyuda = (clave: string, cual: "pista" | "solucion") => ayudas.pon(clave, { ...ayudaDe(clave), [cual]: true });

/** Cómo quedó un problema en la pantalla. */
export type Marcha = {
  dia: number; texto: string; /** Se pulsó Comprobar y el texto no ha cambiado. */ comprobado: boolean; /** La opción elegida, o −1. */ toca: number;
  pistas: number; ve: boolean; /** Los números equivocados y distintos. */ malos: number[]; /** En un problema abierto, si se resolvió sin ayuda. */ propia: boolean | null;
};
const marchas = diario<Marcha>("alejandria-problemas"), nueva = (): Marcha => ({ dia: dia(Date.now()), texto: "", comprobado: false, toca: -1, pistas: 0, ve: false, malos: [], propia: null });

/** Con `guarda`, sigue como estaba al cambiar de paso, de ficha o al cerrar la app, durante el mismo día. */
export function useMarcha(clave: string, guarda: boolean) {
  const [m, pon] = useState(() => (guarda ? marchas.lee(clave) : undefined) ?? nueva());
  return [m, (x: Partial<Marcha> | null) => { const y = x ? { ...m, ...x, dia: dia(Date.now()) } : nueva(); if (guarda) marchas.pon(clave, x && y); pon(y); }] as const;
}
