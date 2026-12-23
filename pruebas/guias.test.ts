import path from "node:path";
import { expect, it } from "vitest";
import { CUENTAS } from "../src/pantallas/Calculadora";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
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
