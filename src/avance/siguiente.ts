import { avanceDe, conocidas, type Evento } from "./eventos";

/* La ficha que conviene después, con su motivo. Es una sola regla para la ficha, la Portada y el capítulo:
   así la app no sugiere dos cosas distintas. No guarda nada: se calcula con el temario y las respuestas. */

type Nodo = { id: string; cap: number; titulo: string; necesita: string[]; escrita: boolean };
export type Sugerida = { id: string; motivos: string[] };

/** Con esto ya no hace falta sugerirla: tiene alguna respuesta o se marcó como conocida. */
export const sabidas = (eventos: Evento[]) => new Set([...eventos.flatMap((e) => (e.tipo === "respuesta" ? [e.ficha] : [])), ...conocidas(eventos).keys()]);

/** Las previas que faltan de varias fichas juntas, recorridas una sola vez. */
function previasDe(ids: string[], porId: ReadonlyMap<string, Nodo>, sabe: ReadonlySet<string>) {
  const v = new Set<string>();
  const entra = (x: string) => { for (const y of porId.get(x)?.necesita ?? []) if (!v.has(y) && !sabe.has(y)) { v.add(y); entra(y); } };
  ids.forEach(entra);
  return v;
}

/** Todo lo que hace falta antes de una ficha y todavía no se sabe, en el orden del temario, que siempre deja las previas antes. */
export function pendientes<T extends Nodo>(id: string, temario: T[], sabe: ReadonlySet<string>) {
  const v = previasDe([id], new Map(temario.map((f) => [f.id, f])), sabe);
  return temario.filter((f) => v.has(f.id));
}

/** De la más conveniente a la menos. Solo entran fichas escritas, sin respuestas y con sus previas ya respondidas.
 *  Todo parte de `desde`, que si no se indica es la última ficha respondida: primero lo que sigue en su capítulo, después lo que la continúa,
 *  después las previas que le faltan, y al final lo que se relaciona con las demás respuestas.
 *  `prefiere` es el objetivo de estudio, si lo hay: sus fichas pasan adelante sin cambiar el orden entre ellas. */
export function siguientes(temario: Nodo[], eventos: Evento[], { desde, prefiere }: { desde?: string; prefiere?: ReadonlySet<string> } = {}): Sugerida[] {
  const sabe = sabidas(eventos), porId = new Map(temario.map((f) => [f.id, f])), lugar = new Map(temario.map((f, i) => [f.id, i]));
  const ultima = eventos.findLast((e) => e.tipo === "respuesta" && porId.has(e.ficha));
  const base = porId.get(desde ?? (ultima?.tipo === "respuesta" ? ultima.ficha : ""));
  const listas = temario.filter((f) => f.escrita && f.id !== base?.id && !sabe.has(f.id) && f.necesita.every((x) => sabe.has(x) || x === base?.id));
  const orden: { f: Nodo; motivo: string }[] = [], van = new Set<string>();
  const pone = (l: Nodo[], motivo: string) => l.forEach((f) => { if (!van.has(f.id)) { van.add(f.id); orden.push({ f, motivo }); } });
  const faltan = (ids: string[]) => { const s = previasDe(ids, porId, sabe); return listas.filter((f) => s.has(f.id)); };
  if (base) {
    const suyo = listas.filter((f) => f.cap === base.cap), aqui = lugar.get(base.id)!;
    pone(suyo.filter((f) => lugar.get(f.id)! > aqui), `Sigue en el capítulo ${base.cap}.`);
    pone(listas.filter((f) => f.necesita.includes(base.id)), `Continúa ${base.titulo}.`);
    pone(faltan([base.id]), `Es previa de ${base.titulo}.`);
    pone(suyo, `Está pendiente en el capítulo ${base.cap}.`);
    pone(faltan(temario.filter((f) => f.cap === base.cap && !sabe.has(f.id)).map((f) => f.id)), `Hace falta para terminar el capítulo ${base.cap}.`);
  }
  pone(listas.filter((f) => f.necesita.some((x) => sabe.has(x))), "Continúa fichas ya respondidas.");
  pone(faltan([...sabe]), "Es previa de fichas ya respondidas.");
  pone(listas, base ? "Es la primera pendiente del temario." : "Es el comienzo del temario.");
  if (prefiere) orden.sort((a, b) => Number(prefiere.has(b.f.id)) - Number(prefiere.has(a.f.id)));
  const usos = new Map<string, number>();
  for (const x of temario) for (const y of new Set(x.necesita)) usos.set(y, (usos.get(y) ?? 0) + 1);
  return orden.map(({ f, motivo }) => {
    const usan = usos.get(f.id) ?? 0, m = [motivo];
    if (prefiere?.has(f.id)) m.push("Forma parte del objetivo elegido.");
    const [previa, otra] = f.necesita;
    if (otra) m.push("Sus fichas previas ya están estudiadas."); else if (previa && motivo !== `Continúa ${porId.get(previa)!.titulo}.`) m.push(`Su ficha previa ya está estudiada: ${porId.get(previa)!.titulo}.`);
    if (usan > 1) m.push(`Es previa de otras ${usan} fichas.`);
    return { id: f.id, motivos: m };
  });
}

/** Por dónde seguir dentro de un capítulo: lo que sigue a la última ficha respondida en él, o su primera ficha sin respuestas. Con todas respondidas, una por consolidar y, si no hay, la que ya toca repasar. */
export function puntoDePartida(cap: number, temario: (Nodo & { clases: number })[], eventos: Evento[], hoy: number) {
  const suyas = temario.filter((f) => f.cap === cap && f.escrita), ids = new Set(suyas.map((f) => f.id)), sabe = sabidas(eventos);
  const ultima = eventos.findLast((e) => e.tipo === "respuesta" && ids.has(e.ficha)), sigue = ultima?.tipo === "respuesta" && siguientes(temario, eventos, { desde: ultima.ficha }).find((x) => ids.has(x.id));
  const nueva = (sigue && suyas.find((f) => f.id === sigue.id)) || suyas.find((f) => !sabe.has(f.id));
  if (nueva) return { ficha: nueva, que: "estudiar" as const, antes: nueva.necesita.filter((x) => !ids.has(x) && !sabe.has(x)) };
  const con = suyas.map((f) => ({ f, a: avanceDe(f.id, eventos, f.clases) })), floja = con.find((x) => x.a.estado === "por afirmar");
  if (floja) return { ficha: floja.f, que: "consolidar" as const, antes: [] };
  const toca = con.filter((x) => x.a.debe !== null && x.a.debe <= hoy).sort((x, y) => x.a.debe! - y.a.debe!)[0];
  return toca ? { ficha: toca.f, que: "repasar" as const, antes: [] } : null;
}
