import fs from "node:fs";
import { expect, test } from "vitest";
import { compilaHistoria } from "../scripts/contenido.mjs";

const DIR = "contenido/historias/", todas = fs.readdirSync(DIR).map((a) => compilaHistoria(DIR + a)), fichas = new Set(fs.readdirSync("contenido/fichas").map((a) => a.slice(0, -3)));

test("los términos de las historias llevan a una ficha y no se repiten en un relato", () => {
  for (const h of todas) {
    const l = [...h.html.matchAll(/data-termino="([^"]+)"/g)].map((m) => m[1]);
    expect(l.filter((x) => !fichas.has(x)), h.id).toEqual([]);
    expect(new Set(l).size, h.id).toBe(l.length);
  }
});

test("con varias fuentes, cada una dice qué respalda", () => {
  for (const h of todas) {
    const l = [...h.fuentes.matchAll(/<li>(.*?)<\/li>/gs)].map((m) => m[1]);
    if (l.length > 1) for (const f of l) expect(f.replace(/<a.*?<\/a>/gs, "").trim().length, `${h.id}: ${f}`).toBeGreaterThan(8);
  }
});

test("una historia que pide estimar un dato no lo cuenta antes", () => {
  const h = todas.find((x) => x.id === "snow")!;
  expect(h.resultado).toMatch(/2\s547/);
  expect(h.html + h.queda + h.linea).not.toMatch(/2\s547|4\s245/);
});
