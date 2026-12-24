import { describe, expect, it } from "vitest";
import { decimalesDe, juzga, leeRespuesta } from "../src/ejercicios/juzga";
import { todo } from "../scripts/contenido.mjs";
import type { Ficha, Problema } from "../src/tipos";

const una = (t: string) => leeRespuesta(t).valores[0];
it("lee cuentas, unidades y fracciones como se escriben en el papel", () => {
  for (const [t, v] of [["√(14/3)", Math.sqrt(14 / 3)], ["raíz de 13.5", Math.sqrt(13.5)], ["12 soles", 12], ["S/ 12.50", 12.5], ["2½", 2.5], ["½", 0.5], ["3 × 4 − 2", 10], ["3x4", 12], ["2(3+1)", 8], ["1,5*2", 3], ["1,200/√4", 600], ["1 1/2 + 1", 2.5], ["5²", 25], ["−√4", -2], ["2^-1", 0.5], ["−3/50", -0.06], ["= 7", 7], ["10 hogares.", 10]] as const) expect(una(t), t).toBeCloseTo(v, 10);
  for (const t of ["", "abc", "3 o 4", "√", "2+", "(3", "1..2+1", "3 4", "12 no sé"]) expect(leeRespuesta(t).valores, t).toEqual([]);
  expect(leeRespuesta("70.5 por ciento").unidad).toBe("%"); expect(leeRespuesta("√2").cuenta).toBe(true); expect(leeRespuesta("1/2").cuenta).toBe(false);
});
it("separa el error de escritura del error de concepto", () => {
  const que = (t: string, valor: number, tol: number, x = {}) => juzga(t, { valor, tol, ...x }, [{ valor: 13.5 }]).que;
  expect(que("3.67", 3.674, 0.02)).toBe("bien"); expect(que("3.7", 3.674, 0.02)).toBe("precision"); expect(que("4", 3.674, 0.02)).toBe("mal"); expect(que("3.6", 3.674, 0.02)).toBe("mal");
  expect(que("0.705", 70.5, 0.7, { unidad: "%" })).toBe("porcentaje"); expect(que("0.705", 70.5, 0.7)).toBe("mal"); expect(que("70.5", 0.705, 0.003, { proporcion: true })).toBe("proporcion"); expect(que("70.5 %", 0.705, 0.003)).toBe("bien"); expect(que("70.5 %", 70.5, 0.7, { dudoso: true })).toBe("bien");
  expect(que("5 soles", 5, 0.02, { unidad: "puntos" })).toBe("unidad"); expect(que("5 puntos", 5, 0.02, { unidad: "%" })).toBe("bien"); expect(que("nada", 5, 0.02)).toBe("vacio");
  expect(juzga("-3.674", { valor: 3.674, tol: 0.02 })).toMatchObject({ que: "mal", signo: true }); expect(juzga("13.5", { valor: 3.674, tol: 0.02 }, [{ valor: 13.5 }]).error).toEqual({ valor: 13.5 });
  expect(que("0", 0.3, 0.001), "un cero no es un redondeo").toBe("mal"); expect(que("11/3", 3.674, 0.001), "una fracción no se redondea").toBe("mal");
  expect([[0.6667, 0.0027], [70.5, 0.7], [3.674, 0.02], [500, 2]].map(([valor, tol]) => decimalesDe({ valor, tol }))).toEqual([3, 0, 2, 0]);
});
describe("con los problemas de las fichas", () => {
  const ps = (todo(process.cwd()).fichas as Ficha[]).flatMap((f) => (f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? []).map((p, k) => [`${f.id} ${k + 1}`, p] as const)).filter((x): x is readonly [string, Problema & { respuesta: { valor: number; tol: number } }] => Boolean(x[1].respuesta));
  it("cada respuesta se acepta con punto y con coma, y con los decimales que se piden", () => { for (const [id, { respuesta: r }] of ps) for (const t of [String(r.valor), String(r.valor).replace(".", ","), r.valor.toFixed(decimalesDe(r))]) expect(juzga(t, r).que, `${id}: ${t}`).toBe("bien"); });
  it("cada error previsto conserva su explicación", () => { for (const [id, p] of ps) for (const e of p.errores) expect(juzga(String(e.valor), { ...p.respuesta, proporcion: true, dudoso: true }, p.errores).error?.dice, `${id}: ${e.valor}`).toBeDefined(); });
});
