import type { Evento } from "./eventos";
import { dia } from "./eventos";

/* Lo que muestra el Historial: qué se hizo, dicho en palabras. Los ajustes no salen, porque se cambian en su pantalla. */
export type Filtro = "todo" | "respuestas" | "notas" | "quitados";
export type Fila = { id: string; t: number; aparato: string; que: string; mas: string; quitado: boolean; futuro: boolean };
type Nombres = { ficha: (id: string) => string; dinamica: (id: string) => string };

const CLASE = { duda: "Duda", ejemplo: "Ejemplo propio", correccion: "Corrección", explicacion: "Explicación propia" };
const corta = (s: string) => { const u = s.replace(/\s+/g, " ").trim(); return u.length > 140 ? `${u.slice(0, 139)}…` : u; };

function dice(e: Evento, n: Nombres): [string, string] | null {
  if (e.tipo === "respuesta") {
    const p = /-p(\d+)/.exec(e.ejercicio)?.[1], donde = e.ejercicio.startsWith("laboratorio-") ? "Problema del Laboratorio" : p ? `Problema ${p}` : "Problema";
    return [`${e.bien ? "Respuesta correcta" : "Respuesta por corregir"} en ${n.ficha(e.ficha)}`, `${donde}, ${e.ayuda ? "con ayuda" : "sin ayuda"}`];
  }
  if (e.tipo === "nota") return [`Nota en ${n.ficha(e.ficha)}`, `${CLASE[e.clase]}${e.paso ? `, ${e.paso.titulo}` : ""}: "${corta(e.texto)}"`];
  if (e.tipo === "abrio") return [`Lectura de ${n.ficha(e.ficha)}`, ""];
  if (e.tipo === "busqueda") return [`Búsqueda de "${corta(e.texto)}"`, ""];
  if (e.tipo === "dinamica") return [`Laboratorio: ${n.dinamica(e.dinamica)}`, ""];
  return null; // la apuesta se ve con su resultado
}

export function filas(eventos: Evento[], quitados: Map<string, unknown>, filtro: Filtro, n: Nombres, ahora = Date.now()): Fila[] {
  return eventos.flatMap((e) => {
    const quitado = quitados.has(e.id);
    if (filtro === "quitados" ? !quitado : quitado) return [];
    if ((filtro === "respuestas" && e.tipo !== "respuesta") || (filtro === "notas" && e.tipo !== "nota")) return [];
    const d = dice(e, n);
    return d ? [{ id: e.id, t: e.t, aparato: e.aparato, que: d[0], mas: d[1], quitado, futuro: dia(e.t) > dia(ahora) }] : [];
  }).sort((a, b) => b.t - a.t);
}

/** Qué trajo una copia o una carpeta, para decirlo en una línea. */
export function resumen(eventos: Evento[]) {
  const n = (t: Evento["tipo"]) => eventos.filter((e) => e.tipo === t).length, r = n("respuesta"), q = n("nota"), t = eventos.map((e) => e.t);
  const f = (x: number) => new Date(x).toLocaleDateString("es-PE", { timeZone: "America/Lima", dateStyle: "long" });
  const a = f(t.reduce((x, y) => Math.min(x, y), Infinity)), b = f(t.reduce((x, y) => Math.max(x, y), -Infinity));
  return `Registros agregados: ${eventos.length}. Respuestas: ${r}. Notas: ${q}. ${a === b ? `Fecha: ${a}.` : `Fechas: del ${a} al ${b}.`}`;
}
