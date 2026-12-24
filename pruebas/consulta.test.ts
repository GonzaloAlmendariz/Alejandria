import { createRequire } from "node:module";
import { expect, it } from "vitest";

const { ATAJOS, creaConsulta } = createRequire(import.meta.url)("../electron/consulta.cjs");
const arma = (ocupados: string[] = [], guardado = "") => {
  const puestos = new Set<string>(); let queda = guardado;
  const c = creaConsulta({ atajos: { register: (a: string) => !ocupados.includes(a) && Boolean(puestos.add(a)), unregister: (a: string) => puestos.delete(a) }, abre: () => null, lee: () => queda, guarda: (a: string) => { queda = a; }, donde: () => ({}) });
  return { c, puestos, guardado: () => queda };
};

it("el atajo viene apagado, se cambia y se apaga", () => {
  const { c, puestos, guardado } = arma();
  c.retoma(); expect([...puestos]).toEqual([]);
  c.pon(ATAJOS[0]); c.pon(ATAJOS[1]); expect([...puestos]).toEqual([ATAJOS[1]]); expect(guardado()).toBe(ATAJOS[1]);
  c.pon(""); expect([...puestos]).toEqual([]); expect(c.estado().atajo).toBe("");
});
it("si otro programa lo ocupa, conserva el anterior y lo dice", () => {
  const { c, puestos, guardado } = arma([ATAJOS[1]]);
  c.pon(ATAJOS[0]); expect(() => c.pon(ATAJOS[1])).toThrow("Otro programa"); expect([...puestos]).toEqual([ATAJOS[0]]); expect(guardado()).toBe(ATAJOS[0]);
  expect(() => c.pon("Command+Q")).toThrow();
});
it("al abrir la app retoma el guardado, y uno ocupado aparece desactivado", () => {
  const a = arma([], ATAJOS[0]); a.c.retoma(); expect(a.c.estado().atajo).toBe(ATAJOS[0]);
  const b = arma([ATAJOS[0]], ATAJOS[0]); b.c.retoma(); expect(b.c.estado().atajo).toBe("");
});
