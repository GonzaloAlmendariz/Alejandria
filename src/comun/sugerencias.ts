import { dia, type Evento } from "../avance/eventos";

/* Las reglas de las sugerencias, sin pantalla. La pieza que se ve está en Sugerencia.tsx. */

export type Respuesta = "aceptada" | "rechazada" | "deshecha";
/** Cada respuesta es un ajuste más del avance: lo reconocen también las versiones anteriores de la app. */
export const PREFIJO = "sugerencia:";

/** Si ya se rechazó en el día. Deshacer un rechazo la devuelve, porque vale la última respuesta. */
export function rechazadaHoy(clave: string, eventos: Evento[], hoy: number) {
  const u = eventos.findLast((e) => e.tipo === "ajuste" && e.clave === PREFIJO + clave);
  return u?.tipo === "ajuste" && u.valor === "rechazada" && dia(u.t) === hoy;
}

/** Una por pantalla: de las que piden sitio, la de número más bajo y, si empatan, la que llegó primero. */
export function creaTurnos() {
  let l: { id: string; orden: number }[] = [];
  const oyen = new Set<() => void>(), avisa = () => oyen.forEach((f) => f());
  return {
    pide(id: string, orden: number) { l = [...l.filter((x) => x.id !== id), { id, orden }].sort((a, b) => a.orden - b.orden); avisa(); return () => { l = l.filter((x) => x.id !== id); avisa(); }; },
    primera: () => l[0]?.id,
    oye(f: () => void) { oyen.add(f); return () => { oyen.delete(f); }; },
  };
}

/** Donde se escribe una respuesta, una nota o una apuesta. Los campos de una calculadora no cuentan. */
export const DE_RESPUESTA = "textarea, .resp input, .cifra input";
