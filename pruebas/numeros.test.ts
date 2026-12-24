import { describe, expect, it } from "vitest";
import { CUENTAS } from "../src/pantallas/Calculadora";
import { combina, cuantil, lecturas, lee, leeLista, mezcla, num, Phi, S2, Sxy } from "../src/comun/numeros";

it("lee lo que escribe una persona", () => {
  for (const [t, v] of [["−3/50", -0.06], ["0,5", 0.5], [".25", 0.25], ["40 %", 0.4], ["-2", -2]] as const) expect(lee(t)).toBeCloseTo(v, 12);
  for (const t of ["", "abc", "1/", "1/2/3", "--2"]) expect(lee(t)).toBeNaN();
});
it("lee miles, números mixtos y porcentajes", () => {
  for (const [t, v] of [["1,200", 1200], ["1 200", 1200], ["1,200.5", 1200.5], ["1.200,5", 1200.5], ["25'000,000", 25e6], ["1.200.000", 12e5], ["0,500", 0.5], ["12,5", 12.5], ["1 1/2", 1.5], ["−1 1/2", -1.5], ["1,200/3", 400], ["70.5%", 0.705]] as const) expect(lee(t), t).toBeCloseTo(v, 12);
  for (const t of ["3 4", "1,20.5", "12,34,5", "1/0", "1,2,3", "%"]) expect(lee(t), t).toBeNaN();
  expect(lee("70.5 %", { enPorcentaje: true })).toBe(70.5);
  expect(lee("1.200")).toBe(1.2); expect(lee("1.200", { conteo: true })).toBe(1200); expect(lee("12.5", { conteo: true })).toBe(12.5);
  expect(lecturas("1,314"), "las dos lecturas, para no marcar mal un decimal con coma").toEqual([1314, 1.314]);
  for (const [t, v] of [["0.5", 50], ["0.95", 95], ["0.5 %", 0.5], ["50", 50], ["0", 0], ["1", 1]] as const) expect(lee(t, { enPorcentaje: true, proporcion: true }), t).toBe(v);
  expect(lecturas("2.40")).toEqual([2.4]);
});
it("lee varios números en un campo", () => {
  for (const t of ["18, 25, 21", "18,25,21", "18 25 21", "18; 25; 21", " 18, 25, 21, "]) expect(leeLista(t), t).toEqual([18, 25, 21]);
  expect(leeLista("1,200, 2,400")).toEqual([1200, 2400]); expect(leeLista("0,5; 1,5")).toEqual([0.5, 1.5]);
  expect(leeLista("10 % 20 %", { enPorcentaje: true })).toEqual([10, 20]); expect(leeLista("2, x")[1]).toBeNaN();
});
it("mezcla sin perder ninguna y deja cada una en cualquier lugar", () => {
  const primeras = new Set(Array.from({ length: 200 }, () => { const m = mezcla(3); expect([...m].sort()).toEqual([0, 1, 2]); return m[0]; }));
  expect(primeras.size).toBe(3);
});
it("varianza, covarianza y combinaciones", () => { expect(S2([2, 4, 6, 8])).toBeCloseTo(20 / 3, 12); expect(Sxy([1, 2, 3], [2, 4, 6])).toBe(2); expect(combina([1, 2, 3, 4, 5], 2)).toHaveLength(10); });
it("la normal coincide con valores conocidos", () => { expect(Phi(1.96)).toBeCloseTo(0.9750021, 6); expect(Phi(-1)).toBeCloseTo(0.1586553, 6); expect(Phi(3.5)).toBeCloseTo(0.9997674, 6); expect(cuantil(0.975)).toBeCloseTo(1.959964, 5); });
it("el menos es tipográfico y no hay menos cero", () => { expect(num(-0.001)).toBe("0"); expect(num(-1.5)).toBe("−1.5"); });

describe("calculadoras con pocos casos", () => {
  const hace = (cual: string, x: Record<string, number>) => { const r = CUENTAS[cual].hace(x, {}); return typeof r === "string" ? r : `${r.valor} ${r.dice}`; };
  it("el intervalo usa el valor de la t", () => { expect(hace("error-estandar", { s: 9, n: 5, N: NaN, m: 21.6 })).toContain("va de 10.43 a 32.77. Con 4 grados de libertad, el error se multiplica por 2.78."); expect(hace("error-estandar", { s: 9, n: 1, N: NaN, m: 21.6 })).toContain("no se puede calcular el intervalo"); });
  // Con efecto de 2.8016 errores estándar, 30 000 simulaciones dan 69.1 %, 75.6 % y 77.7 %.
  it.each([[5, 69], [10, 75], [20, 78], [2000, 80]])("poder con %i casos por grupo", (n, p) => expect(hace("poder", { d: 2.8016, s: Math.sqrt(n / 2), n, f: 1 })).toMatch(new RegExp(`^${p} %`)));
  it("sin efecto, el poder es la significancia", () => expect(hace("poder", { d: 0, s: 9, n: 40, f: 1 })).toMatch(/^5 %/));
  it("avisa cuando se esperan menos de 10 casos", () => {
    expect(hace("cuanta-gente", { e: 2, p: 2, N: NaN, c: 95 })).toContain("se esperan 3.8 casos"); expect(hace("cuanta-gente", { e: 5, p: 50, N: NaN, c: 95 })).not.toContain("Wilson");
    expect(hace("sesgo-varianza", { n: 50, p: 98, f: 1, b: 0 })).toContain("se esperan 1.0 casos"); expect(hace("curvatura", { k: 1, n: 50 })).toContain("no es válido");
  });
  it("no acepta participaciones imposibles", () => expect(hace("iv", { y: 1, x: 0, d: 120, c: 0 })).toContain("entre 0 y 100"));
});
