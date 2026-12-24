import { expect, test } from "vitest";
import { apuestaGuardada, comoVa, escribePaso, pasoGuardado, previaDe, repetidos } from "../src/avance/estudio";
import { dia, type Evento } from "../src/avance/eventos";
import { fichas } from "../src/catalogo";

let n = 0;
const ev = (x: object) => ({ id: `e${++n}`, t: n, ...x }) as Evento;
const paso = (valor: string, ficha = "deff") => ev({ tipo: "ajuste", clave: `paso:${ficha}`, valor });
const resp = (ejercicio: string, bien: boolean, mas: object = {}) => ev({ tipo: "respuesta", ficha: ejercicio.replace(/-p\d+$/, ""), ejercicio, bien, ...mas });

test("el paso guardado es el último, y vacío no hay ninguno", () => {
  expect(pasoGuardado("deff", [])).toBeNull();
  expect(pasoGuardado("deff", [paso(escribePaso(4, 9, "demostracion")), paso("2/9/idea", "otra")])).toMatchObject({ i: 4, total: 9, nombre: "demostracion" });
  expect(pasoGuardado("deff", [paso("4/9/demostracion"), paso("")])).toBeNull();
  expect(pasoGuardado("deff", [paso("cualquier cosa")])).toBeNull();
});

test("la apuesta guardada distingue la opción 0 de no haber apostado", () => {
  expect(apuestaGuardada("deff", [])).toBe(-1);
  expect(apuestaGuardada("deff", [ev({ tipo: "ajuste", clave: "apuesta:deff", valor: "0" })])).toBe(0);
});

test("un problema va como su última respuesta, con cualquier semilla", () => {
  expect(comoVa("deff-p1", [])).toBe("falta");
  expect(comoVa("deff-p1", [resp("deff-p1", false), resp("deff-p1", true)])).toBe("bien");
  expect(comoVa("deff-p1", [resp("deff-p1", true, { ayuda: true })])).toBe("ayuda");
  expect(comoVa("media", [resp("media@8", true), resp("media@9", false)])).toBe("mal");
  expect(comoVa("deff-p1", [resp("deff-p10", true)])).toBe("falta");
});

test("un error se repite por su familia o por su número, y quitarlo reinicia la cuenta", () => {
  const familiaDe = (e: string) => (e.startsWith("fpc") ? undefined : "f"), mal = (e: string) => resp(e, false, { error: "3" });
  expect(repetidos("deff", [mal("deff-p1")], familiaDe)).toEqual([]);
  const dos = [mal("deff-p1"), mal("icc-p2")];
  expect(repetidos("deff", dos, familiaDe)).toMatchObject([{ clave: "f", veces: 2, ejercicios: ["deff-p1", "icc-p2"] }]);
  expect(repetidos("otra", dos, familiaDe)).toEqual([]);
  expect(repetidos("fpc", [mal("fpc-p1"), mal("fpc-p2")], familiaDe)).toEqual([]);
  expect(repetidos("fpc", [mal("fpc-p1"), mal("fpc-p1")], familiaDe)).toMatchObject([{ clave: "fpc-p1:3", familia: undefined }]);
  expect(repetidos("deff", [...dos, ev({ tipo: "ajuste", clave: "error-visto:f", valor: "si" }), mal("deff-p1")], familiaDe)).toEqual([]);
});

test("la ficha previa se ofrece con dos problemas incorrectos", () => {
  const f = (id: string, necesita: string[] = []) => ({ id, necesita, mejor: [], escrita: true }), T = [f("a"), f("b"), f("c", ["a", "b"])], v = (l: Evento[]) => previaDe("c", T, l, dia(1)) && previaDe("c", T, l, dia(1))!.id;
  expect(v([resp("c-p1", false)])).toBeNull();
  expect(v([resp("c-p1", false), resp("c-p1", false)])).toBeNull();
  const dos = [resp("c-p1", false), resp("c-p2", false)];
  expect(previaDe("c", T, dos, dia(1))).toEqual({ id: "b", errores: false, en: "c-p2" });
  expect(previaDe("c", T, dos, dia(1) + 3)).toBeNull();
  expect(v([resp("a-p1", false), ...dos])).toBe("a");
  expect(v([resp("b-p1", true), ...dos])).toBe("a");
  expect(v([resp("a-p1", true), resp("b-p1", true), ...dos])).toBeNull();
  expect(v([...dos, resp("c-p1", true)])).toBeNull();
});

test("el catálogo trae la familia de los errores previstos", () => {
  expect(fichas.flatMap((f) => Object.keys(f.familias ?? {})).length).toBeGreaterThan(100);
});
