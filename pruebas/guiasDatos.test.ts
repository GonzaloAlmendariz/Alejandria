import { execFileSync } from "node:child_process";
import path from "node:path";
import { expect, it } from "vitest";
import { MODELOS } from "../src/guias";
import { reparte } from "../src/guias/regiones";
import { alAbrir, calcula, registro, type Resultado } from "../src/guias/modelo";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
import type { Ficha, Guia } from "../src/tipos";

/* Las guías con datos propios se rehacen en Python por otro camino. */
type Caso = { datos: Record<string, string>; cifras: (string | number)[]; dice: string[]; calla: string[]; avisos: number; filas?: string[][]; titulo?: string };
const raiz = path.resolve(import.meta.dirname, ".."), CASOS = JSON.parse(execFileSync("python3", [path.join(raiz, "verificacion/guias_datos.py")], { encoding: "utf8" })) as Record<string, Caso[]>;
const { guias, fichas } = todo(raiz) as { guias: Guia[]; fichas: Ficha[] }, ids = new Set(fichas.map((f) => f.id));
const junta = (t: string) => t.replace(/\u00a0/g, "");

it("cada guía con datos propios tiene su comprobación", () => expect(Object.keys(CASOS).sort()).toEqual(Object.keys(MODELOS).sort()));

it.each(Object.entries(CASOS).flatMap(([k, l]) => l.map((c) => [k, JSON.stringify(c.datos), c] as const)))("%s con %s", (id, _, c) => {
  const m = MODELOS[id];
  for (const k of Object.keys(c.datos)) expect(Object.keys(m.campos), k).toContain(k);
  const r = calcula(m, { ...alAbrir(m), ...c.datos }) as Resultado;
  expect(typeof r === "string" ? r : r.cifras.map((x) => junta(x.v))).toEqual(c.cifras.map(String));
  expect(r.titulo).toBe(c.titulo); if (c.filas) expect(r.filas).toEqual(c.filas);
  for (const f of r.fichas ?? []) expect(ids.has(f), f).toBe(true);
  for (const t of c.dice) expect(junta(r.texto ?? "")).toContain(t);
  for (const t of c.calla) expect(junta(r.texto ?? "")).not.toContain(t);
  expect(r.avisos?.length ?? 0, r.avisos?.join(" ")).toBe(c.avisos);
});

it.each(Object.keys(MODELOS))("%s: cada campo está en un solo paso y ningún dato raro rompe el resultado", (id) => {
  const m = MODELOS[id], g = guias.find((x) => x.id === id)!, de = alAbrir(m), claves = Object.keys(m.campos);
  expect(g.pasos.flatMap((p) => p.campos ?? []).sort()).toEqual(claves.sort());
  const elige = Object.entries(m.campos).filter(([, c]) => c.opciones && !c.opciones.some((o) => o.pone)), salidas = [de, ...elige.flatMap(([k, c]) => c.opciones!.map((o) => ({ ...de, [k]: o.v })))];
  for (const x of salidas) for (const k of Object.keys(de)) for (const v of m.campos[k].opciones || m.campos[k].tabla ? [] : ["", "0", "-1", "1", "1000000", "hola"]) {
    const y = { ...x, [k]: v };
    expect(JSON.stringify(calcula(m, y)), `${JSON.stringify(y)}`).not.toMatch(/NaN|Infinity|undefined|null|·|—|;/);
    registro("Guía", m, y, "hoy");
  }
});

it("lo que se copia dice los datos del cálculo", () => {
  const m = MODELOS["cuanta-gente"], t = registro("Tamaño de la muestra", m, { ...alAbrir(m), N: "1,200" }, "24 de diciembre de 2026")!;
  expect(t).toContain("Población: 1200\n"); expect(t).toContain("Dato fijo del estudio: Margen de error\n"); expect(t).toContain("Entrevistas: 382\n"); expect(t).not.toContain("Presupuesto");
});

it("el reparto entre regiones suma siempre el total y respeta el mínimo", () => {
  for (const N of [[5, 5, 5], [1, 10, 100, 1000], [70, 20, 9, 1]]) for (const n of [40, 97, 1200]) for (const p of ["total", "igual", "ambos"]) {
    const e = reparte(N, n, p, 10);
    expect(e.reduce((a, b) => a + b)).toBe(n); if (p === "ambos") expect(Math.min(...e)).toBeGreaterThanOrEqual(10);
  }
});
it("una tabla con datos raros dice qué falta", () => {
  const m = MODELOS["entre-regiones"], con = (t: string) => calcula(m, { ...alAbrir(m), t });
  expect(con("Costa|\nSierra|10")).toBe("Falta la población de Costa."); expect(con("|x\nSierra|10")).toBe("Falta la población de Región 1.");
  expect(con("Costa|100\nSierra|100000")).toMatch(/menos personas/); expect(typeof con("Costa|1,200,000\nSierra|900 000")).toBe("object");
});
