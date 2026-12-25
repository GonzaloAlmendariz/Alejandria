import path from "node:path";
import { describe, expect, it } from "vitest";
import { avanceDe, conocidas, dia, paraHoy, type Datos, type Evento } from "../src/avance/eventos";
import { pendientes, puntoDePartida, sabidas, siguientes } from "../src/avance/siguiente";
import { todo } from "../scripts/contenido.mjs";

type Nodo = { id: string; cap: number; titulo: string; necesita: string[]; escrita: boolean };
const t = todo(path.resolve(import.meta.dirname, "..")) as { temario: Omit<Nodo, "escrita">[]; fichas: { id: string }[] }, hechas = new Set(t.fichas.map((f) => f.id));
const fichas: (Nodo & { clases: number })[] = t.temario.map((f) => ({ ...f, clases: 2, escrita: hechas.has(f.id) })), porId = new Map(fichas.map((f) => [f.id, f]));
const DIA = 86_400_000, cero = Date.UTC(2026, 0, 5, 15);
let n = 0;
const ev = (d: Datos, t = cero): Evento => ({ v: 1, id: `evento-${++n}-prueba`, t: t + n, aparato: "eq-prueba", ...d });
const responde = (ficha: string, t?: number) => ev({ tipo: "respuesta", ficha, ejercicio: "x", bien: true, ayuda: false, clase: "calcular" }, t);
const marca = (ficha: string, valor = "si") => ev({ tipo: "ajuste", clave: `conocida:${ficha}`, valor });

describe("ficha siguiente", () => {
  it("sin respuestas empieza por el comienzo del temario", () => expect(siguientes(fichas, [])[0]).toMatchObject({ id: fichas[0].id, motivos: ["Es el comienzo del temario.", expect.any(String)] }));
  it("siguiéndola se recorren todas las fichas, siempre con sus previas", () => {
    const e: Evento[] = [], vistas = new Set<string>();
    let cambios = 0, cap = 0;
    for (let x = siguientes(fichas, e)[0]; x; x = siguientes(fichas, e)[0]) {
      const f = porId.get(x.id)!;
      expect(f.necesita.every((y) => vistas.has(y)), x.id).toBe(true); expect(vistas.has(x.id)).toBe(false);
      if (f.cap !== cap) { cambios++; cap = f.cap; }
      vistas.add(x.id); e.push(responde(x.id));
    }
    expect(vistas.size).toBe(fichas.filter((f) => f.escrita).length); // Lo mínimo es un cambio por capítulo: se admite volver a uno de cada cuatro.
    expect(cambios).toBeLessThan(1.25 * new Set(fichas.map((f) => f.cap)).size);
  });
  it("después de una sola ficha, sea cual sea, propone algo relacionado con ella", () => {
    for (const f of fichas) {
      const x = porId.get(siguientes(fichas, [responde(f.id)])[0].id)!, previas = pendientes(f.id, fichas, new Set()).map((y) => y.id);
      expect(x.cap === f.cap || x.necesita.includes(f.id) || previas.includes(x.id) || pendientes(fichas.findLast((y) => y.cap === f.cap)!.id, fichas, new Set()).some((y) => y.id === x.id), `${f.id} -> ${x.id}`).toBe(true);
    }
  });
  it("no repite la ficha abierta ni una respondida, y el objetivo pasa adelante", () => {
    const e = [responde(fichas[0].id)], l = siguientes(fichas, e, { desde: fichas[0].id });
    expect(l.some((x) => x.id === fichas[0].id)).toBe(false);
    const otra = l.at(-1)!.id; expect(siguientes(fichas, e, { prefiere: new Set([otra]) })[0].id).toBe(otra);
  });
  it("«Ya la conozco» la quita, vuelve en el Repaso a los 7 días y se puede deshacer", () => {
    const id = fichas[0].id, m = marca(id), hoy = dia(cero);
    expect(siguientes(fichas, [m]).some((x) => x.id === id)).toBe(false); expect(sabidas([m]).has(id)).toBe(true);
    expect(avanceDe(id, [m]).debe).toBe(hoy + 7); expect(paraHoy(fichas, [m], hoy + 6)).toEqual([]); expect(paraHoy(fichas, [m], hoy + 7).map((x) => x.id)).toEqual([id]);
    expect(conocidas([m, marca(id, "")]).size).toBe(0); expect(avanceDe(id, [m, marca(id, "")]).debe).toBeNull();
    expect(avanceDe(id, [m, responde(id, cero + 7 * DIA)]).debe, "con una respuesta manda la respuesta").toBe(hoy + 9);
  });
  it("el capítulo abre por su primera ficha, sigue la misma regla que la ficha y nombra lo que falta de otros capítulos", () => {
    const suyas = (n: number) => fichas.filter((f) => f.cap === n), hoy = dia(cero), parte = (n: number, e: Evento[], d = hoy) => puntoDePartida(n, fichas, e, d);
    for (const n of new Set(fichas.map((f) => f.cap))) expect(parte(n, [])).toMatchObject({ ficha: { id: suyas(n)[0].id }, que: "estudiar" });
    const x = parte(8, [])!; expect(x.antes).toEqual(x.ficha.necesita.filter((y) => porId.get(y)!.cap !== 8));
    const uno = [responde(suyas(1)[0].id)]; expect(parte(1, uno)!.ficha.id).toBe(siguientes(fichas, uno, { desde: suyas(1)[0].id }).find((y) => porId.get(y.id)!.cap === 1)!.id);
    const todas = suyas(1).map((f) => responde(f.id)); expect(parte(1, todas)).toBeNull(); expect(parte(1, todas, hoy + 2)).toMatchObject({ que: "repasar" });
    expect(parte(1, [...todas, ev({ tipo: "respuesta", ficha: suyas(1)[3].id, ejercicio: "x", bien: false, ayuda: false, clase: "calcular" })])).toMatchObject({ que: "consolidar", ficha: { id: suyas(1)[3].id } });
  });
});
