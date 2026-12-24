import { expect, it } from "vitest";
import { CUENTAS, inicio } from "../src/comun/cuentas";
import { ejemplo, FRASES, mueve, partes } from "../src/comun/frases";

it.each(Object.keys(FRASES))("la frase de %s", (cual) => {
  const F = FRASES[cual], de = ejemplo(cual), t = partes(cual, de), n = Object.keys(F.limites);
  expect(t.flatMap((p) => (p.es === "mueve" ? [p.k] : [])).sort()).toEqual([...n].sort());
  expect(t.map((p) => p.t).join("")).toContain((CUENTAS[cual].hace(de, {}) as { valor: string }).valor);
  for (const k of n) expect(mueve(F.limites[k], de[k]), `${k}: el ejemplo cae en un paso`).toBe(Number(inicio(cual)[k]));
  // En ninguna combinación de extremos se rompe la frase ni se sale la barra.
  for (let i = 0; i < 2 ** n.length; i++) {
    const v = { ...de, ...Object.fromEntries(n.map((k, j) => [k, F.limites[k][(i >> j) & 1]])) }, texto = partes(cual, v).map((p) => p.t).join(""), b = F.barra(v);
    expect(texto, JSON.stringify(v)).not.toMatch(/NaN|Infinity|undefined|  |\{/); expect(partes(cual, v).every((p) => p.t)).toBe(true);
    expect(b, JSON.stringify(v)).toBeGreaterThanOrEqual(0); expect(b).toBeLessThanOrEqual(1.0001);
  }
});
