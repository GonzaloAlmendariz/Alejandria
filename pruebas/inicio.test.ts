import { describe, expect, it } from "vitest";
import { avanceDe, dia, type Datos, type Evento } from "../src/avance/eventos";
import { avances, consultas, estudio, pasoDe, siguiente } from "../src/avance/inicio";
import type { Resumen } from "../src/tipos";

const D = 86_400_000, cero = Date.UTC(2026, 0, 5, 17);
let n = 0;
const e = (d: number, x: Datos, aparato = "eq-mac"): Evento => ({ v: 1, id: `inicio-${String(++n).padStart(6, "0")}`, t: cero + d * D + n, aparato, ...x });
const abre = (d: number, ficha: string, a?: string) => e(d, { tipo: "abrio", ficha }, a);
const responde = (d: number, ficha: string, k: number, a?: string) => e(d, { tipo: "respuesta", ficha, ejercicio: `${ficha}-p${k}`, bien: true, ayuda: false, clase: "calcular" }, a);
const paso = (d: number, ficha: string, valor: string, a?: string) => e(d, { tipo: "ajuste", clave: `paso:${ficha}`, valor }, a);
const ficha = (id: string, cap: number, necesita: string[] = [], problemas = 4) => ({ id, cap, necesita, titulo: id, escrita: true, clases: 2, problemas: Array.from({ length: problemas }, (_, i) => String(i)) }) as unknown as Resumen;
const fichas = [ficha("uno", 1), ficha("dos", 1, ["uno"]), ficha("tres", 2, ["dos"]), ficha("cuatro", 3, ["tres"])], porId = new Map(fichas.map((f) => [f.id, f]));
const todos = (d: number, id: string) => [abre(d, id), ...[1, 2, 3, 4].map((k) => responde(d, id, k))];

describe("estudio en curso", () => {
  it("consultar otra ficha no borra la que se estudia", () => {
    const r = estudio([abre(0, "uno"), responde(0, "uno", 1), abre(1, "tres")], porId);
    expect(r.curso).toMatchObject({ hechos: 1, total: 4, terminada: false }); expect(r.curso!.f.id).toBe("uno"); expect([...r.visitas.keys()]).toEqual(["tres"]);
  });
  it("estudiar en un equipo y consultar en otro no se mezclan", () => {
    expect(estudio([abre(0, "uno", "eq-mac"), abre(0, "tres", "eq-ipad"), responde(0, "uno", 1, "eq-mac")], porId).curso!.f.id).toBe("uno");
  });
  it("seguir en otro equipo la última ficha abierta cuenta como estudio", () => {
    expect(estudio([abre(0, "uno", "eq-mac"), responde(0, "uno", 1, "eq-ipad")], porId).curso!.f.id).toBe("uno");
  });
  it("abrir una guía no cambia el estudio ni cuenta como ficha abierta", () => {
    const l = [abre(0, "uno"), responde(0, "uno", 1), abre(1, "guia:g"), responde(1, "uno", 2)], r = estudio(l, porId);
    expect(r.curso).toMatchObject({ hechos: 2 }); expect([...r.visitas.keys()]).toEqual(["guia:g"]);
    expect([...avances(l, fichas).values()].filter((x) => x.estado !== "sin ver")).toHaveLength(1);
  });
  it("repasar una ficha terminada no la vuelve la actual", () => {
    const r = estudio([...todos(0, "uno"), abre(1, "dos"), responde(1, "dos", 1), abre(3, "uno"), responde(3, "uno", 1)], porId);
    expect(r.curso!.f.id).toBe("dos"); expect(r.otra).toBeNull();
  });
  it("responder sin abrir la ficha, como en los problemas mezclados, tampoco", () => {
    expect(estudio([abre(0, "uno"), responde(0, "uno", 1), responde(0, "tres", 1)], porId).curso!.f.id).toBe("uno");
  });
  it("una segunda ficha a medias no se pierde", () => {
    const r = estudio([abre(0, "uno"), paso(0, "uno", "2/8/teorema"), abre(1, "tres"), responde(1, "tres", 1)], porId);
    expect(r.curso!.f.id).toBe("tres"); expect(r.otra).toMatchObject({ paso: { va: 3, de: 8 } }); expect(r.otra!.f.id).toBe("uno");
  });
  it("el paso vacío da la ficha por terminada", () => {
    expect(estudio([abre(0, "uno"), paso(0, "uno", "2/8"), paso(0, "uno", "")], porId).curso).toMatchObject({ terminada: true, paso: null });
    expect(["", "9/8", "x", undefined].map(pasoDe)).toEqual([null, null, null, null]);
  });
  it("una ficha que ya no existe no rompe nada", () => {
    const r = estudio([abre(0, "vieja"), responde(0, "vieja", 1), paso(0, "vieja", "1/8")], porId);
    expect(r.curso).toBeNull(); expect(r.visitas.size).toBe(0);
  });
});

describe("ficha siguiente", () => {
  it("sigue el orden y no repite", () => { expect(siguiente("uno", fichas, porId, new Map([["uno", 1]]))!.f.id).toBe("dos"); expect(siguiente("uno", fichas, porId, new Map(fichas.map((f) => [f.id, 1])))).toBeNull(); });
  it("si falta una previa, va esa y dice para cuál", () => { const s = siguiente(undefined, [porId.get("tres")!], porId, new Map([["uno", 1]]))!; expect([s.f.id, s.para!.id]).toEqual(["dos", "tres"]); });
});

it("consultas: las dos últimas y las dos más usadas, sin las que se piden fuera", () => {
  const { visitas } = estudio([abre(0, "uno"), abre(1, "uno"), abre(2, "guia:g"), abre(3, "dos"), abre(4, "tres"), abre(5, "cuatro")], porId);
  expect(consultas(visitas, [], dia(cero) + 5)).toEqual(["cuatro", "tres", "uno", "dos"]);
  expect(consultas(visitas, ["tres"], dia(cero) + 5)).toEqual(["cuatro", "dos", "uno", "guia:g"]);
  expect(consultas(visitas, [], dia(cero) + 200)).toEqual([]);
});

it("repartir los registros por ficha da lo mismo que recorrerlos todos", () => {
  const l = [...todos(0, "uno"), responde(2, "uno", 1), ...todos(3, "dos"), responde(9, "uno", 2)], a = avances(l, fichas);
  for (const f of fichas) expect(a.get(f.id)).toEqual(avanceDe(f.id, l, f.clases));
});
