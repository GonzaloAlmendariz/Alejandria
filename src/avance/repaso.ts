import { avanceDe, dia, ESCALERA, paraHoy, POR_DIA, type Avance, type Evento, type Seguridad } from "./eventos";
import { claveGemelo } from "../laboratorio/apuestas";
import type { Ficha, Problema, Seccion } from "../tipos";

export type Pregunta = { e: string; semilla: number } | { p: Problema; k: number };

/** Qué preguntar en el repaso de una ficha. Si lo último falló, vuelve ese problema, con otros números si los tiene. Si no, da la vuelta a todos.
 *  `cambia` dice si un problema de la ficha, "deff-p2", tiene versiones con otros números. Se anota como "deff-p2@7" y cuenta como ese problema. */
export function preguntaDe(ficha: string, variantes: string[], problemas: Problema[], eventos: Evento[], cambia: (id: string) => boolean = () => false): Pregunta | null {
  const r = eventos.flatMap((e) => (e.tipo === "respuesta" && e.ficha === ficha ? [e] : [])), veces = r.length, u = r.at(-1), semilla = veces + 2;
  const t: Pregunta[] = [...variantes.map((e) => ({ e, semilla })), ...problemas.map((p, k) => { const e = `${ficha}-p${k + 1}`; return cambia(e) ? { e, semilla } : { p, k }; })];
  if (u && (!u.bien || u.ayuda)) {
    const cual = u.ejercicio.split("@")[0], q = t.find((x) => cual === ("e" in x ? x.e : `${ficha}-p${x.k + 1}`));
    if (q) return q;
  }
  return t.length ? t[veces % t.length] : null;
}

/** Lo que hay que mostrar junto a un problema que sale fuera de su ficha y se apoya en algo dicho antes. */
export function contextoDe(f: Ficha, p: Problema): ({ titulo: string; p: Problema } | { titulo: string; s: Seccion })[] {
  const ps = f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [];
  return (p.contexto ?? []).map((x) => {
    if (/^p\d+$/.test(x)) return { titulo: "Enunciado anterior", p: ps[Number(x.slice(1)) - 1] };
    const s = f.secciones.find((y) => y.tipo === x)!;
    return { titulo: s.tipo === "ejemplo" ? "Ejemplo de la ficha" : `${s.titulo} de la ficha`, s };
  });
}

const dias = (n: number) => (n === 1 ? "un día" : `${n} días`);
/** Por qué la ficha vuelve en esa fecha. `antes` y `ahora` son su avance sin y con la respuesta. */
export function motivoDe(antes: Avance, ahora: Avance, r: { bien: boolean; ayuda: boolean; seguridad?: Seguridad }, hoy: number): string {
  const plazo = ESCALERA[ahora.escalon], de = ESCALERA[antes.escalon];
  if (!r.bien || r.ayuda) return `${r.bien ? "La ayuda abierta hoy cuenta como un error. " : ""}Con un acierto, el plazo siguiente será de ${dias(plazo)}.`;
  if (antes.ultimo === null) return "Es la primera respuesta de esta ficha.";
  if (antes.debe === ahora.debe) return "La respuesta llegó antes de tiempo y la fecha no cambia.";
  if (antes.estado === "por afirmar") return `Error corregido. El plazo vuelve a ser de ${dias(plazo)}.`;
  if (r.seguridad === "tanteo") return `Un acierto al tanteo no alarga el plazo, que sigue en ${dias(plazo)}.`;
  return `Acertaste ${dias(hoy - antes.debe! + de)} después del último repaso. El plazo era de ${dias(de)}.`;
}

/** La fecha de un día contado como en `dia`. */
export const fecha = (d: number) => new Date(d * 86_400_000 + 17 * 3_600_000).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "America/Lima" });

/** Fichas que la persona sacó del repaso. */
export function quitadas(eventos: Evento[]) {
  const m = new Map<string, string>();
  for (const e of eventos) if (e.tipo === "ajuste" && e.clave.startsWith("repaso:")) m.set(e.clave.slice(7), e.valor);
  return [...m].filter(([, v]) => v === "fuera").map(([k]) => k);
}

/** En cuántos días distintos se abrió una ficha. */
export const diasAbierta = (ficha: string, eventos: Evento[]) => new Set(eventos.flatMap((e) => (e.tipo === "abrio" && e.ficha === ficha ? [dia(e.t)] : []))).size;

/** Las fichas que una guía enlaza, sin repetir y en su orden. */
export const fichasDe = (g: { html: string; pasos: { html: string }[] }) => [...new Set([...[g.html, ...g.pasos.map((p) => p.html)].join(" ").matchAll(/data-termino="([a-z0-9-]+)/g)].map((m) => m[1]))];

type ConGemelo = { id: string; fichas: string[] };
/** El problema gemelo del Laboratorio que toca hoy: el de la apuesta más antigua, desde el segundo día y si no se ha respondido. Uno por día, y solo de fichas ya abiertas que siguen en el repaso. */
export function gemeloDe<D extends ConGemelo>(dinamicas: D[], eventos: Evento[], hoy: number): D | null {
  const cuando = new Map<string, number>(), hechos = new Map<string, number>(), leidas = new Set<string>(), hoyVan = new Set<string>(), fuera = new Set(quitadas(eventos));
  for (const e of eventos) {
    if (e.tipo === "dinamica" && !cuando.has(e.dinamica)) cuando.set(e.dinamica, dia(e.t));
    if (e.tipo === "abrio") leidas.add(e.ficha);
    if (e.tipo !== "respuesta") continue;
    if (e.ejercicio.startsWith("laboratorio-")) hechos.set(e.ejercicio, dia(e.t)); else leidas.add(e.ficha);
    if (dia(e.t) === hoy) hoyVan.add(e.ficha);
  }
  if ([...hechos.values()].includes(hoy)) return null;
  const espera = dinamicas.filter((d) => { const t = cuando.get(d.id), f = d.fichas[0]; return t !== undefined && hoy - t >= ESCALERA[0] && !hechos.has(claveGemelo(d.id)) && leidas.has(f) && !fuera.has(f) && !hoyVan.has(f); });
  return espera.sort((a, b) => cuando.get(a.id)! - cuando.get(b.id)!)[0] ?? null;
}

/** Las fichas de la sesión de hoy, que la Portada y el Repaso cuentan igual. El gemelo ocupa uno de los lugares y no agrega otro. */
export function sesionDe<F extends { id: string; cap: number }>(fichas: F[], dinamicas: ConGemelo[], eventos: Evento[], hoy: number): F[] {
  // Un gemelo respondido hoy usa un lugar aunque su ficha todavía no tocara.
  const antes = eventos.filter((e) => dia(e.t) < hoy), tocaba = (id: string) => { const d = avanceDe(id, antes).debe; return d !== null && d <= hoy; };
  const suyo = eventos.find((e) => e.tipo === "respuesta" && dia(e.t) === hoy && e.ejercicio.startsWith("laboratorio-")), usado = suyo?.tipo === "respuesta" && !tocaba(suyo.ficha) ? 1 : 0;
  const ids = paraHoy(fichas, eventos, hoy, POR_DIA - usado).map((x) => x.id), g = gemeloDe(dinamicas, eventos, hoy)?.fichas[0];
  if (g && !ids.includes(g)) {
    const libres = POR_DIA - new Set(eventos.flatMap((e) => (e.tipo === "respuesta" && dia(e.t) === hoy && tocaba(e.ficha) ? [e.ficha] : []))).size;
    if (libres > 0) { if (ids.length >= libres) ids.length = libres - 1; ids.push(g); }
  }
  return ids.flatMap((x) => fichas.find((f) => f.id === x) ?? []);
}
