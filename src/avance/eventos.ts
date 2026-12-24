/** El avance es una lista de hechos que solo crece. Todo lo demás se calcula a partir de ella. */
export type Datos =
  | { tipo: "respuesta"; ficha: string; ejercicio: string; semilla?: number; bien: boolean; ayuda: boolean; clase: Clase; /** El error previsto que se reconoció: su número en la ficha, o su nombre en un ejercicio con números que cambian. */ error?: string; /** Solo en el Repaso: qué tan segura fue la respuesta. */ seguridad?: Seguridad }
  | { tipo: "abrio"; ficha: string }
  | { tipo: "nota"; ficha: string; clase: "duda" | "ejemplo" | "correccion" | "explicacion"; texto: string; /** Solo si se escribió junto a un paso de la ficha. */ paso?: PasoDeNota }
  /** Quita un registro sin borrarlo. Si a este lo anula otro, el registro vuelve. `carga` dice que se quitó al deshacer una copia cargada. */
  | { tipo: "anula"; de: string; carga?: string }
  | { tipo: "ajuste"; clave: string; valor: string }
  | { tipo: "busqueda"; texto: string }
  /** La apuesta en cuanto se hace. El resultado llega después, en un registro "dinamica" con la misma semilla. */
  | { tipo: "apuesta"; dinamica: string; apuesta: number; seguridad: Seguridad; semilla: number; mandos: number[] }
  | { tipo: "dinamica"; dinamica: string; apuesta: number; seguridad: Seguridad; real: number; /** Falta donde nadie conoce el valor real. */ cerca?: boolean; decision: string; semilla: number };
export type Seguridad = "tanteo" | "creo" | "seguro";
export type Clase = "calcular" | "elegir" | "explicar" | "demostrar";
/** El paso de una nota: el tipo de sección y el título, sin fórmulas armadas. */
export type PasoDeNota = { en: string; titulo: string };
export type Evento = Datos & { v: 1; id: string; t: number; aparato: string };
export type Nota = Extract<Evento, { tipo: "nota" }>;

export const ESCALERA = [2, 7, 21, 60, 120];
/** Parte del plazo que debe haber pasado para que un acierto lo alargue. */
const CASI = 0.6;
export type Estado = "sin ver" | "vista" | "en marcha" | "por afirmar" | "dominada";
export type Avance = { estado: Estado; escalon: number; debe: number | null; ultimo: number | null };

/** Número de día en Lima (UTC−5 todo el año). */
export const dia = (t: number) => Math.floor((t - 5 * 3_600_000) / 86_400_000);

/** Lo mismo que exige la carpeta (electron/avance.cjs). Lo que no pasa por aquí no se podría copiar. */
export function reconoce(x: unknown): x is Evento {
  const e = x as Partial<Evento> | null, tipos = ["respuesta", "abrio", "nota", "anula", "ajuste", "busqueda", "apuesta", "dinamica"];
  return Boolean(e) && typeof e === "object" && !Array.isArray(e) && e!.v === 1 && typeof e!.id === "string" && /^[A-Za-z0-9-]{8,64}$/.test(e!.id)
    && typeof e!.aparato === "string" && /^[a-z0-9-]{4,40}$/.test(e!.aparato) && Number.isFinite(e!.t) && tipos.includes(e!.tipo as string)
    && JSON.stringify(e).length <= (e!.tipo === "nota" ? 2_000_000 : 20_000);
}

/** Con el reloj de un equipo adelantado, un registro llega con una fecha que todavía no existe. Se conserva, pero no mueve el repaso hasta ese día. */
export const deOtroDia = (e: Evento, ahora = Date.now()) => dia(e.t) > dia(ahora) && ["respuesta", "abrio", "ajuste"].includes(e.tipo);

/** Los registros quitados, con el "anula" que vale. Un "anula" que a su vez se anuló no cuenta: así se recupera un registro. */
export function quitados(eventos: Evento[]) {
  const sobre = new Map<string, (Evento & { tipo: "anula" })[]>(), vale = new Map<string, boolean>();
  for (const e of eventos) if (e.tipo === "anula") { const v = sobre.get(e.de); if (v) v.push(e); else sobre.set(e.de, [e]); }
  const activo = (e: Evento): boolean => {
    const ya = vale.get(e.id);
    if (ya !== undefined) return ya;
    vale.set(e.id, true); // un archivo dañado podría formar un círculo
    const r = !(sobre.get(e.id) ?? []).some(activo);
    vale.set(e.id, r);
    return r;
  };
  return new Map([...sobre].flatMap(([de, v]) => { const a = v.find(activo); return a ? [[de, a] as const] : []; }));
}

export const vigentes = (eventos: Evento[], ahora = Date.now()) => {
  const fuera = quitados(eventos);
  return eventos.filter((e) => e.tipo !== "anula" && !fuera.has(e.id) && !deOtroDia(e, ahora)).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
};

/** Una respuesta alarga el plazo si ya pasó el 60 % de él. Practicar antes se guarda, pero no mueve la fecha.
 *  El ajuste "repaso:<ficha>" manda sobre la fecha: "dentro" trae una ficha sin respuestas a los dos días, "fuera" la quita y vacío lo deshace.
 *  `clasesQueTiene` es cuántas clases de pregunta hay en la ficha. Para dominarla se piden dos, o una si no hay más. */
export function avanceDe(ficha: string, eventos: Evento[], clasesQueTiene = 2): Avance {
  // El problema gemelo del Laboratorio cuenta solo si la ficha ya se había abierto o respondido: no manda a Repaso lo que no se ha leído.
  let leida = false;
  const suyos = eventos.filter((e) => {
    if (!("ficha" in e) || e.ficha !== ficha) return false;
    const gemelo = e.tipo === "respuesta" && e.ejercicio.startsWith("laboratorio-");
    if (e.tipo === "abrio" || (e.tipo === "respuesta" && !gemelo)) leida = true;
    return !gemelo || leida;
  });
  const r = suyos.filter((e) => e.tipo === "respuesta"), marca = eventos.findLast((e) => e.tipo === "ajuste" && e.clave === `repaso:${ficha}`), pide = marca?.tipo === "ajuste" ? marca.valor : "";
  if (!r.length && pide) return { estado: suyos.length ? "vista" : "sin ver", escalon: 0, debe: pide === "dentro" ? dia(marca!.t) + ESCALERA[0] : null, ultimo: null };
  if (!r.length) { const t = conocidas(eventos).get(ficha); return { estado: suyos.length ? "vista" : "sin ver", escalon: 0, debe: t === undefined ? null : dia(t) + PLAZO_CONOCIDA, ultimo: null }; }
  let escalon = 0, recaida = false, ultimo: number | null = null, desde = 0, lejos = false;
  const dias = new Set<number>(), clases = new Set<Clase>();
  for (const e of r) {
    const hoy = dia(e.t), sola = e.bien && !e.ayuda, paso: number | null = ultimo === null ? null : hoy - ultimo;
    if (paso === null) { recaida = !sola; desde = hoy; }
    else if (!sola) { if (!recaida && paso >= 1) escalon = Math.max(0, escalon - 1); recaida = true; desde = hoy; }
    else if (recaida) { if (paso >= 1) { recaida = false; desde = hoy; } }
    else if (hoy - desde >= CASI * ESCALERA[escalon]) {
      const van = hoy - desde;
      // Un acierto al tanteo repite el mismo plazo.
      if (e.seguridad !== "tanteo") {
        if (escalon < ESCALERA.length - 1) escalon++;
        while (escalon < ESCALERA.length - 1 && van >= ESCALERA[escalon]) escalon++; // si llegó tarde y salió, ese tiempo cuenta
      }
      desde = hoy;
    }
    if (sola) { dias.add(hoy); clases.add(e.clase); if (paso !== null && paso >= 21) lejos = true; }
    ultimo = hoy;
  }
  const dominada = !recaida && dias.size >= 3 && clases.size >= Math.min(2, clasesQueTiene || 1) && lejos;
  return { estado: recaida ? "por afirmar" : dominada ? "dominada" : "en marcha", escalon, ultimo, debe: pide === "fuera" ? null : desde + (recaida ? 2 : ESCALERA[escalon]) };
}

/** Preguntas de repaso por día. La Portada y el Repaso toman de aquí el mismo número. */
export const POR_DIA = 5;

/** Las preguntas de repaso que faltan hoy, POR_DIA como máximo contando las ya respondidas: las más atrasadas, de capítulos distintos mientras se pueda. */
export function paraHoy(fichas: { id: string; cap: number }[], eventos: Evento[], hoy: number, tope = POR_DIA) {
  const antes = eventos.filter((e) => dia(e.t) < hoy), respondidas = new Set(eventos.flatMap((e) => (e.tipo === "respuesta" && dia(e.t) === hoy ? [e.ficha] : [])));
  const tocaba = (id: string) => { const d = avanceDe(id, antes).debe; return d !== null && d <= hoy; };
  const cupo = tope - fichas.filter((f) => respondidas.has(f.id) && tocaba(f.id)).length;
  const v = fichas.map((f) => ({ ...f, debe: avanceDe(f.id, eventos).debe })).filter((f) => f.debe !== null && f.debe <= hoy).sort((a, b) => a.debe! - b.debe! || a.id.localeCompare(b.id));
  const r: typeof v = [];
  for (const f of v) if (r.length < cupo && !r.some((x) => x.cap === f.cap)) r.push(f);
  for (const f of v) if (r.length < cupo && !r.includes(f)) r.push(f);
  return r;
}

/** Otras preguntas para quien pide más al terminar. Dejan fuera las de `vistas` y lo que ya se respondió hoy. */
export function masParaHoy(fichas: { id: string; cap: number }[], eventos: Evento[], hoy: number, vistas: string[] = []) {
  const fuera = new Set([...vistas, ...eventos.flatMap((e) => (e.tipo === "respuesta" && dia(e.t) === hoy ? [e.ficha] : []))]);
  return paraHoy(fichas.filter((f) => !fuera.has(f.id)), eventos, hoy);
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

/** La ficha asignada a cada búsqueda sin resultado. Vale la última elección. */
export const asignadas = (eventos: Evento[]) => new Map(eventos.flatMap((e) => (e.tipo === "ajuste" && e.clave.startsWith("alias:") ? [[e.clave.slice(6), e.valor] as const] : [])));

/** Búsquedas que se cerraron sin abrir ningún resultado, de la más reciente a la más antigua. Un valor vacío la quita de la lista. */
export const SIN_ABRIR = "sin-abrir:";
export function sinAbrir(eventos: Evento[]) {
  const m = new Map<string, boolean>();
  for (const e of eventos) if (e.tipo === "ajuste" && e.clave.startsWith(SIN_ABRIR)) { const k = e.clave.slice(SIN_ABRIR.length); m.delete(k); m.set(k, Boolean(e.valor)); }
  return [...m].filter(([, v]) => v).map(([k]) => k).reverse();
}

/** Días hasta la pregunta que comprueba una ficha marcada como conocida. */
export const PLAZO_CONOCIDA = 7;
/** Fichas marcadas con "Ya la conozco" y cuándo. Vale la última marca; una vacía la deshace. En cuanto hay una respuesta, manda la respuesta. */
export function conocidas(eventos: Evento[]) {
  const m = new Map<string, number>();
  for (const e of eventos) if (e.tipo === "ajuste" && e.clave.startsWith("conocida:")) { const k = e.clave.slice(9); if (e.valor) m.set(k, e.t); else m.delete(k); }
  return m;
}
/** Prefijo del ajuste que saca una búsqueda de la lista de Ajustes. */
export const FUERA = "busqueda-fuera:";
export const quitadas = (eventos: Evento[]) => {
  const m = new Map(eventos.flatMap((e) => (e.tipo === "ajuste" && e.clave.startsWith(FUERA) ? [[e.clave.slice(FUERA.length), e.valor] as const] : [])));
  return new Set([...m].filter(([, v]) => v).map(([k]) => k));
};
