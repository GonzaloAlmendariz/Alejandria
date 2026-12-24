import path from "node:path";
import { expect, it } from "vitest";
import { CUENTAS, inicio, numeros } from "../src/pantallas/Calculadora";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
import { alAbrir, textoDe } from "../src/pantallas/textoGuia";
import type { Ficha, Guia } from "../src/tipos";

const { fichas, guias } = todo(path.resolve(import.meta.dirname, "..")) as { fichas: Ficha[]; guias: Guia[] };
const ids = new Set(fichas.map((f) => f.id));

it.each(guias.map((g) => [g.id, g] as const))("guía %s", (_, g) => {
  expect(g.pasos.length).toBeGreaterThanOrEqual(3);
  expect(g.pasos.length).toBeLessThanOrEqual(5);
  expect(g.preguntas.length).toBeGreaterThan(0);
  const t = JSON.stringify(g);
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

const guia = (id: string) => { const g = guias.find((x) => x.id === id)!; return { g, v: alAbrir(g), copia: g.pasos.find((p) => p.copia)!.copia! }; };
it("el texto para copiar no deja números sin poner", () => { for (const g of guias) for (const p of g.pasos) if (p.copia) expect(textoDe(g.id, p.copia, alAbrir(g)), g.id).toMatch(/^[^{}]+$/); });
it("el texto de la ficha técnica sigue a la calculadora", () => {
  const { g, v, copia } = guia("escribir-ficha");
  expect(textoDe(g.id, copia, v)).toMatch(/1000 entrevistas .*±4.2 puntos .*efecto de diseño de 1.8\./);
  expect(textoDe(g.id, copia, { deff: { ...v.deff, n: "2,000", b: "1" } })).toMatch(/2000 entrevistas .*±2.2 puntos .*efecto de diseño de 1\./);
});
it("una calculadora lee miles y porcentajes según el campo", () => {
  const de = (cual: string, x: Record<string, string>) => numeros(cual, { ...inicio(cual), ...x });
  expect(de("cuanta-gente", { N: "1.200", p: "40 %" })).toMatchObject({ N: 1200, p: 40 });
  expect(de("cuanta-gente", { p: "0.5", c: "0.95", e: "0.5" }), "0.5 en un campo de porcentaje es la mitad; en uno de puntos, medio punto").toMatchObject({ p: 50, c: 95, e: 0.5 });
  expect(de("deff", { n: "1,200", r: "5 %" })).toMatchObject({ n: 1200, r: 0.05 });
});
