import type { Resumen } from "../tipos";
import type { Evento } from "./eventos";

/* El avance en archivos que se leen fuera de la app. No sirven para cargarlo de nuevo: para eso está la copia. */

const LIMA = "America/Lima";
type Nota = Extract<Evento, { tipo: "nota" }>;
type Fichas = Pick<Resumen, "id" | "titulo" | "cap">[];
const CLASE = { duda: "Duda", ejemplo: "Ejemplo propio", correccion: "Corrección", explicacion: "Explicación propia" };
const celda = (v: string | number) => {
  // Una hoja de cálculo toma como fórmula lo que empieza con estos signos.
  const s = typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
};

/** Una fila por respuesta. La marca del inicio hace que Excel lea bien las tildes. */
export function tablaDeRespuestas(eventos: Evento[], fichas: Fichas) {
  const de = new Map(fichas.map((f) => [f.id, f]));
  const filas = eventos.flatMap((e) => (e.tipo === "respuesta" ? [[new Date(e.t).toLocaleString("sv-SE", { timeZone: LIMA }), de.get(e.ficha)?.cap ?? "", de.get(e.ficha)?.titulo ?? e.ficha, e.ejercicio, e.clase, e.bien ? 1 : 0, e.ayuda ? 1 : 0, e.aparato]] : []));
  return `\ufeff${[["fecha", "capitulo", "ficha", "problema", "clase", "correcta", "con_ayuda", "equipo"], ...filas].map((f) => f.map(celda).join(",")).join("\r\n")}\r\n`;
}

/** Las notas por capítulo y ficha, en el orden del temario. */
export function notasEnTexto(eventos: Evento[], fichas: Fichas) {
  const notas = new Map<string, Nota[]>(), sale = ["# Notas de Alejandría"];
  for (const e of eventos) if (e.tipo === "nota") notas.set(e.ficha, [...(notas.get(e.ficha) ?? []), e]);
  let cap = 0;
  const pone = (titulo: string, l: Nota[]) => sale.push(`### ${titulo}`, ...l.map((e) => `**${CLASE[e.clase]}${e.paso ? ` sobre "${e.paso.titulo}"` : ""}, ${new Date(e.t).toLocaleDateString("es-PE", { timeZone: LIMA, dateStyle: "long" })}.** ${e.texto.trim()}`));
  for (const f of fichas) {
    const l = notas.get(f.id);
    if (!l) continue;
    if (f.cap !== cap) { cap = f.cap; sale.push(`## Capítulo ${cap}`); }
    pone(f.titulo, l);
    notas.delete(f.id);
  }
  if (notas.size) sale.push("## Otras fichas"); // de una versión con otro temario
  for (const [id, l] of notas) pone(id, l);
  return `${sale.join("\n\n")}\n`;
}
