import path from "node:path";
import { expect, it } from "vitest";
import { CUENTAS, inicio, numeros } from "../src/comun/cuentas";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
import type { Ficha, Guia } from "../src/tipos";

const { fichas, guias } = todo(path.resolve(import.meta.dirname, "..")) as { fichas: Ficha[]; guias: Guia[] };
const ids = new Set(fichas.map((f) => f.id));

it.each(guias.map((g) => [g.id, g] as const))("guía %s", (_, g) => {
  expect(g.pasos.length).toBeGreaterThanOrEqual(3);
  expect(g.pasos.length).toBeLessThanOrEqual(5);
  expect(g.preguntas.length).toBeGreaterThan(0);
  // Los trazos de un signo de raíz llevan comas entre números: no son texto.
  const t = JSON.stringify(g).replace(/<path d=\\"[^"]*"/g, "");
  expect(t).not.toMatch(/:::|·|—|“|”|\d,\d/);
  const van = [...t.matchAll(/data-termino=\\"([^"\\]+)/g)].map((m) => m[1]);
  expect(van.length).toBeGreaterThan(0);
  for (const x of van) expect(ids.has(x), x).toBe(true);
  for (const { calculadora: c } of g.pasos) if (c) {
    const cuenta = CUENTAS[c.cual];
    expect(cuenta, c.cual).toBeTruthy();
    for (const k of Object.keys(c.datos)) expect(cuenta.campos.map(([x]) => x), `${c.cual} no tiene ${k}`).toContain(k);
  }
});

it("una calculadora lee miles y porcentajes según el campo", () => {
  const de = (cual: string, x: Record<string, string>) => numeros(cual, { ...inicio(cual), ...x });
  expect(de("cuanta-gente", { N: "1.200", p: "40 %" })).toMatchObject({ N: 1200, p: 40 });
  expect(de("cuanta-gente", { p: "0.5", c: "0.95", e: "0.5" }), "0.5 en un campo de porcentaje es la mitad; en uno de puntos, medio punto").toMatchObject({ p: 50, c: 95, e: 0.5 });
  expect(de("deff", { n: "1,200", r: "5 %" })).toMatchObject({ n: 1200, r: 0.05 });
});
