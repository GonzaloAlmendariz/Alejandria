/** El avance es una lista de hechos que solo crece. Todo lo demás se calcula a partir de ella. */
export type Datos =
  | { tipo: "respuesta"; ficha: string; ejercicio: string; semilla?: number; bien: boolean; ayuda: boolean; clase: Clase }
  | { tipo: "abrio"; ficha: string }
  | { tipo: "nota"; ficha: string; clase: "duda" | "ejemplo" | "correccion" | "explicacion"; texto: string }
  | { tipo: "anula"; de: string }
  | { tipo: "ajuste"; clave: string; valor: string }
  | { tipo: "busqueda"; texto: string }
  | { tipo: "dinamica"; dinamica: string; apuesta: number; seguridad: Seguridad; real: number; cerca: boolean; decision: string; semilla: number };
export type Seguridad = "tanteo" | "creo" | "seguro";
export type Clase = "calcular" | "elegir" | "explicar" | "demostrar";
export type Evento = Datos & { v: 1; id: string; t: number; aparato: string };

export const ESCALERA = [2, 7, 21, 60, 120];
export type Estado = "sin ver" | "vista" | "en marcha" | "por afirmar" | "dominada";
export type Avance = { estado: Estado; escalon: number; debe: number | null; ultimo: number | null };

/** Número de día en Lima (UTC−5 todo el año). */
export const dia = (t: number) => Math.floor((t - 5 * 3_600_000) / 86_400_000);

export const vigentes = (eventos: Evento[]) => {
  const fuera = new Set(eventos.flatMap((e) => (e.tipo === "anula" ? [e.de] : [])));
  return eventos.filter((e) => e.tipo !== "anula" && !fuera.has(e.id)).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
};

export function avanceDe(ficha: string, eventos: Evento[]): Avance {
  const suyos = eventos.filter((e) => "ficha" in e && e.ficha === ficha);
  const r = suyos.filter((e) => e.tipo === "respuesta");
  if (!r.length) return { estado: suyos.length ? "vista" : "sin ver", escalon: 0, debe: null, ultimo: null };
  let escalon = 0, recaida = false, ultimo: number | null = null, lejos = false;
  const dias = new Set<number>(), clases = new Set<Clase>();
  for (const e of r) {
    const hoy = dia(e.t), sola = e.bien && !e.ayuda, paso: number | null = ultimo === null ? null : hoy - ultimo;
    if (paso === null) recaida = !sola;
    else if (!sola) { if (!recaida && paso >= 1) escalon = Math.max(0, escalon - 1); recaida = true; }
    else if (paso >= 1) {
      if (recaida) recaida = false;
      else {
        escalon = Math.min(escalon + 1, ESCALERA.length - 1);
        while (escalon < ESCALERA.length - 1 && paso >= ESCALERA[escalon]) escalon++; // llegó tarde y salió: ese tiempo cuenta
      }
    }
    if (sola) { dias.add(hoy); clases.add(e.clase); if (paso !== null && paso >= 21) lejos = true; }
    ultimo = hoy;
  }
  const dominada = !recaida && dias.size >= 3 && clases.size >= 2 && lejos;
  return { estado: recaida ? "por afirmar" : dominada ? "dominada" : "en marcha", escalon, ultimo, debe: ultimo! + (recaida ? 2 : ESCALERA[escalon]) };
}

/** Hasta tres fichas que ya tocan: las más atrasadas, de capítulos distintos mientras se pueda. */
export function paraHoy(fichas: { id: string; cap: number }[], eventos: Evento[], hoy: number, cupo = 3) {
  const v = fichas.map((f) => ({ ...f, debe: avanceDe(f.id, eventos).debe })).filter((f) => f.debe !== null && f.debe <= hoy).sort((a, b) => a.debe! - b.debe! || a.id.localeCompare(b.id));
  const r: typeof v = [];
  for (const f of v) if (r.length < cupo && !r.some((x) => x.cap === f.cap)) r.push(f);
  for (const f of v) if (r.length < cupo && !r.includes(f)) r.push(f);
  return r;
}

export function une(...listas: Evento[][]) {
  const m = new Map<string, Evento>();
  for (const l of listas) for (const e of l) if (!m.has(e.id)) m.set(e.id, e);
  return [...m.values()];
}

/** Fichas marcadas para estudiar después, en el orden en que se guardaron. Manda la última marca de cada una. */
export function guardadas(eventos: Evento[]) {
  const m = new Map<string, boolean>();
  for (const e of eventos) if (e.tipo === "ajuste" && e.clave.startsWith("guardada:")) { const k = e.clave.slice(9); m.delete(k); m.set(k, Boolean(e.valor)); }
  return [...m].filter(([, v]) => v).map(([k]) => k);
}
