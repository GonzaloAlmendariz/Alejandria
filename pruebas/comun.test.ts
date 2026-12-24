import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { dia, type Evento } from "../src/avance/eventos";
import { creaTurnos, PREFIJO, rechazadaHoy } from "../src/comun/sugerencias";
import * as T from "../src/comun/tiempos";

const src = path.resolve(import.meta.dirname, "../src"), lee = (...p: string[]) => fs.readFileSync(path.join(src, ...p), "utf8");

it("los tiempos y las curvas son los mismos en los estilos y en las figuras", () => {
  const v = lee("estilos/variables.css"), de = (n: string) => v.match(new RegExp(`--${n}:([^;]+);`))?.[1].replace(/(?<!\d)\./g, "0.").replace(/,\s*/g, ",");
  expect([de("m-pulsar"), de("m-estado"), de("m-cierre"), de("m-pantalla"), de("m-figura")]).toEqual([T.RESPUESTA, T.CAMBIO, T.CIERRE, T.PANTALLA, T.FIGURA].map((x) => `${x}ms`));
  expect([de("curva-entra"), de("curva-cambia")]).toEqual([T.ENTRA, T.CAMBIA].map((c) => `cubic-bezier(${c.join(",")})`));
});
it("nada elige su propia duración", () => {
  for (const d of ["figuras", "figuras/recorridos", "laboratorio"]) for (const a of fs.readdirSync(path.join(src, d)).filter((x) => x.endsWith(".ts"))) expect(lee(d, a).match(/\banima\([^,]*\d[^,]*,|\bms: ?\d+/)?.[0], a).toBeUndefined();
  for (const a of fs.readdirSync(path.join(src, "estilos")).filter((x) => x !== "variables.css")) expect(lee("estilos", a).match(/(?:transition|animation)[^;}]*?[\s:]\.?\d[\d.]*m?s\b/)?.[0], a).toBeUndefined();
});
it("la curva empieza en 0, termina en 1 y nunca retrocede", () => {
  const f = T.curva(...T.CAMBIA), v = Array.from({ length: 101 }, (_, i) => f(i / 100));
  expect([v[0], v[100]]).toEqual([0, 1]);
  expect(v.every((x, i) => !i || x >= v[i - 1])).toBe(true);
  expect(T.curva(0.25, 0.25, 0.75, 0.75)(0.3)).toBeCloseTo(0.3, 4);
});

const HOY = Date.UTC(2026, 11, 24, 15), DIA = 86_400_000;
const dijo = (clave: string, valor: string, t: number) => ({ v: 1, id: `id-${t}-${valor}`, aparato: "eq-prueba", t, tipo: "ajuste", clave: PREFIJO + clave, valor }) as Evento;
it("una sugerencia rechazada no vuelve ese día, y al siguiente sí", () => {
  const e = [dijo("previa:deff", "rechazada", HOY)];
  expect(rechazadaHoy("previa:deff", e, dia(HOY))).toBe(true);
  expect(rechazadaHoy("previa:deff", e, dia(HOY + DIA))).toBe(false);
  expect(rechazadaHoy("previa:icc", e, dia(HOY))).toBe(false);
  expect(rechazadaHoy("previa:deff", [...e, dijo("previa:deff", "deshecha", HOY + 1000)], dia(HOY))).toBe(false);
});
it("sale una sugerencia por pantalla: la de orden más bajo y, si empatan, la primera", () => {
  const t = creaTurnos(), a = t.pide("a", 1);
  t.pide("b", 1);
  expect(t.primera()).toBe("a");
  const c = t.pide("c", 0);
  expect(t.primera()).toBe("c");
  c(); a();
  expect(t.primera()).toBe("b");
});
