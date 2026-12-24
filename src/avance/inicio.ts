import type { Resumen } from "../tipos";
import { avanceDe, dia, type Evento } from "./eventos";

/* Lo que la Portada saca del avance: qué se estudia, qué se consulta y qué sigue. Nada de esto se guarda, siempre se calcula. */

/** Las guías se anotan con el mismo registro que las fichas, para que las versiones anteriores de la app también lo lean. */
export const DE_GUIA = "guia:";
type Catalogo = Map<string, Resumen>;
type Visita = { dias: Set<number>; ultima: number };
export type Paso = { va: number; de: number };

/** "4/8/demostracion" es el quinto paso de ocho. Vacío quiere decir que la ficha se terminó. */
export function pasoDe(valor: string | undefined): Paso | null {
  const m = /^(\d+)\/(\d+)(?:\/|$)/.exec(valor ?? "");
  return m && Number(m[1]) < Number(m[2]) ? { va: Number(m[1]) + 1, de: Number(m[2]) } : null;
}

/** Estudiar es responder, explicar o pasar de un paso a otro en la ficha abierta. Abrirla sin más es consultar. */
export function estudio(eventos: Evento[], porId: Catalogo) {
  const hechos = new Map<string, Set<string>>(), pasos = new Map<string, string>(), visitas = new Map<string, Visita>(), estudiadas = new Map<string, number>(), diasDe = new Map<string, number>();
  /** Cada equipo tiene su ficha abierta: estudiar en la Mac y consultar en el iPad no se mezclan. */
  const equipos = new Map<string, { ficha: string; antes?: Visita }>();
  /** La ficha no anota otra apertura si ya era la última abierta, aunque fuera en otro equipo. */
  let curso = "", abierta: { ficha: string; antes?: Visita } | undefined;
  const terminada = (id: string) => pasos.get(id) === "" || (hechos.get(id)?.size ?? 0) >= porId.get(id)!.problemas.length;

  for (const e of eventos) {
    if (e.tipo === "abrio") {
      const v = visitas.get(e.ficha), guia = e.ficha.startsWith(DE_GUIA);
      if (!guia && !porId.has(e.ficha)) continue;
      visitas.set(e.ficha, { dias: new Set(v?.dias).add(dia(e.t)), ultima: e.t });
      if (!guia) equipos.set(e.aparato, (abierta = { ficha: e.ficha, antes: v }));
      continue;
    }
    const id = e.tipo === "respuesta" || (e.tipo === "nota" && e.clase === "explicacion") ? e.ficha : e.tipo === "ajuste" && e.clave.startsWith("paso:") ? e.clave.slice(5) : "";
    if (!porId.has(id)) continue;
    // Una ficha terminada que vuelve otro día es un repaso: no reemplaza a la que se estudia.
    const repaso = e.tipo === "respuesta" && id !== curso && terminada(id) && diasDe.get(id) !== dia(e.t);
    if (e.tipo === "respuesta") { hechos.set(id, (hechos.get(id) ?? new Set()).add(e.ejercicio.split("@")[0])); if (!repaso) diasDe.set(id, dia(e.t)); }
    if (e.tipo === "ajuste") pasos.set(id, e.valor);
    const suya = equipos.get(e.aparato), q = suya?.ficha === id ? suya : abierta;
    if (repaso || q?.ficha !== id) continue;
    curso = id; estudiadas.set(id, e.t);
    // La apertura que terminó en estudio no cuenta como consulta.
    if (!q.antes) visitas.delete(id); else visitas.set(id, q.antes);
  }

  const de = (id: string) => ({ f: porId.get(id)!, hechos: hechos.get(id)?.size ?? 0, total: porId.get(id)!.problemas.length, paso: pasoDe(pasos.get(id)), ultimo: estudiadas.get(id)!, terminada: terminada(id) });
  const ahora = curso ? de(curso) : null;
  /** Otra ficha que quedó a medias en los últimos 30 días, con menos de la mitad de los problemas. */
  const otra = [...estudiadas.keys()].map(de).filter((x) => ahora && x.f.id !== curso && !x.terminada && x.hechos * 2 < x.total && dia(ahora.ultimo) - dia(x.ultimo) <= 30).sort((a, b) => b.ultimo - a.ultimo)[0] ?? null;
  return { curso: ahora, otra, hechos, visitas };
}

/** La que sigue a `de` entre `suyas`, sin repetir. Si le falta una previa, va primero esa, y `para` dice cuál la necesita. */
export function siguiente(de: string | undefined, suyas: Resumen[], porId: Catalogo, hechos: Map<string, unknown>): { f: Resumen; para?: Resumen } | null {
  const i = suyas.findIndex((f) => f.id === de), meta = [...suyas.slice(i + 1), ...suyas.slice(0, i + 1)].find((f) => f.escrita && !hechos.has(f.id));
  if (!meta) return null;
  let f = meta;
  for (let previa; (previa = f.necesita.map((x) => porId.get(x)).find((x) => x?.escrita && !hechos.has(x.id))); ) f = previa;
  return f === meta ? { f } : { f, para: meta };
}

/** Hasta cuatro: las dos últimas y las dos que se abrieron en más días de los últimos 90. */
export function consultas(visitas: Map<string, Visita>, sin: (string | undefined)[], hoy: number) {
  const v = [...visitas].filter(([id]) => !sin.includes(id)).map(([id, x]) => ({ id, dias: [...x.dias].filter((d) => d > hoy - 90).length, ultima: x.ultima })).filter((x) => x.dias).sort((a, b) => b.ultima - a.ultima);
  return [...v.slice(0, 2), ...v.slice(2).sort((a, b) => b.dias - a.dias || b.ultima - a.ultima)].slice(0, 4).map((x) => x.id);
}

/** Cómo va cada ficha. Los registros se reparten una sola vez, para que la Portada no se ponga lenta con los años. */
export function avances(eventos: Evento[], fichas: Resumen[]) {
  const suyos = new Map<string, Evento[]>();
  for (const e of eventos) if ("ficha" in e) { const l = suyos.get(e.ficha); if (l) l.push(e); else suyos.set(e.ficha, [e]); }
  return new Map(fichas.map((f) => [f.id, avanceDe(f.id, suyos.get(f.id) ?? [], f.clases)]));
}
