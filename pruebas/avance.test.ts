import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { avanceDe, dia, paraHoy, une, vigentes, type Evento } from "../src/avance/eventos";

const { creaAlmacen, eventoValido } = createRequire(import.meta.url)("../electron/avance.cjs");
const politica = createRequire(import.meta.url)("../electron/politica.cjs");
const D = 86_400_000, cero = Date.UTC(2026, 0, 5, 17);
let n = 0;
const responde = (d: number, bien = true, x: Partial<Extract<Evento, { tipo: "respuesta" }>> = {}): Evento => ({ v: 1, id: `evento-${String(++n).padStart(6, "0")}`, t: cero + d * D, aparato: "eq-prueba", tipo: "respuesta", ficha: "error-estandar", ejercicio: "a", bien, ayuda: false, clase: "calcular", ...x });

describe("repaso", () => {
  it("vuelve a los 2, 7 y 21 días cuando sale sin ayuda", () => {
    const e = [responde(0)];
    expect(avanceDe("error-estandar", e).debe).toBe(dia(cero) + 2);
    e.push(responde(2)); expect(avanceDe("error-estandar", e).debe).toBe(dia(cero) + 9);
    e.push(responde(9)); expect(avanceDe("error-estandar", e).debe).toBe(dia(cero) + 30);
  });
  it("dominada pide tres días, dos clases y uno lejano; una falla la devuelve en dos días", () => {
    const e = [responde(0), responde(2), responde(9)];
    expect(avanceDe("error-estandar", e).estado).toBe("en marcha");
    e.push(responde(30, true, { clase: "elegir" })); expect(avanceDe("error-estandar", e).estado).toBe("dominada");
    e.push(responde(90, false)); expect(avanceDe("error-estandar", e)).toMatchObject({ estado: "por afirmar", debe: dia(cero) + 92 });
  });
  it("con ayuda no cuenta como acierto y el mismo día no sube", () => {
    expect(avanceDe("error-estandar", [responde(0, true, { ayuda: true })]).estado).toBe("por afirmar");
    expect(avanceDe("error-estandar", [responde(0), responde(0)]).debe).toBe(dia(cero) + 2);
  });
  it("el día cambia a medianoche de Lima", () => {
    expect(dia(Date.UTC(2026, 0, 6, 4, 59))).toBe(dia(Date.UTC(2026, 0, 5, 12)));
    expect(dia(Date.UTC(2026, 0, 6, 5, 0))).toBe(dia(Date.UTC(2026, 0, 5, 12)) + 1);
  });
  it("nunca pone más de tres y prefiere capítulos distintos", () => {
    const f = ["a", "b", "c", "d"].map((id, i) => ({ id, cap: i < 2 ? 1 : i })), e = f.map((x, i) => responde(i === 0 ? 0 : 1, true, { ficha: x.id }));
    expect(paraHoy(f, e, dia(cero) + 10).map((x) => x.id)).toEqual(["a", "c", "d"]);
  });
  it("unir dos aparatos no duplica ni pierde, y anular esconde", () => {
    const a = responde(0), b = responde(1), q: Evento = { v: 1, id: "anula-000001", t: cero + 2 * D, aparato: "eq-prueba", tipo: "anula", de: a.id };
    expect(une([a, b], [b, q])).toHaveLength(3);
    expect(vigentes(une([a, b], [q])).map((e) => e.id)).toEqual([b.id]);
  });
});

describe("carpeta del avance", () => {
  let tmp = "";
  beforeEach(() => { tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-prueba-")); });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const abre = () => creaAlmacen({ carpeta: path.join(tmp, "a"), espejo: path.join(tmp, "b") });
  const archivo = (c: string) => path.join(tmp, c, "avance-eq-prueba.jsonl");
  it("solo agrega y no repite", () => {
    const s = abre(), a = responde(0), b = responde(1);
    s.guardar([a]); const antes = fs.readFileSync(archivo("a"), "utf8");
    s.guardar([a, b, b]);
    expect(fs.readFileSync(archivo("a"), "utf8").startsWith(antes)).toBe(true);
    expect(s.leer().eventos).toHaveLength(2);
  });
  it("si se borra una copia, la otra la repone", () => {
    const s = abre(); s.guardar([responde(0), responde(1)]);
    fs.rmSync(path.join(tmp, "a"), { recursive: true });
    expect(s.leer().eventos).toHaveLength(2);
    expect(fs.readFileSync(archivo("a"), "utf8").trim().split("\n")).toHaveLength(2);
  });
  it("una línea cortada no arrastra a las demás ni daña la siguiente", () => {
    const s = creaAlmacen({ carpeta: path.join(tmp, "a") }); s.guardar([responde(0)]);
    fs.appendFileSync(archivo("a"), '{"v":1,"id":"cort'); s.guardar([responde(1)]);
    const l = s.leer(); expect(l.eventos).toHaveLength(2); expect(l.danadas).toBe(1);
  });
  it("si la carpeta no se puede escribir, guarda en la copia y avisa", () => {
    fs.writeFileSync(path.join(tmp, "a"), "no soy una carpeta");
    const r = abre().guardar([responde(0)]);
    expect(r.guardados).toHaveLength(1); expect(r.errores).toHaveLength(1);
  });
  it("rechaza lo que no tiene forma de evento", () => {
    expect(() => abre().guardar([{ hola: 1 }])).toThrow();
    expect(eventoValido({ ...responde(0), aparato: "../../fuera" })).toBe(false);
    expect(eventoValido({ ...responde(0), tipo: "dinamica" }), "las apuestas del laboratorio también se guardan").toBe(true);
  });
});

it("la app instalada ignora las variables de prueba y solo confía en sí misma", () => {
  expect(politica.servidorDev({ ALEJANDRIA_DEV_URL: "http://x" }, true)).toBeUndefined();
  expect(politica.esConfiable("alejandria://app/index.html")).toBe(true);
  expect(politica.esConfiable("https://app/index.html")).toBe(false);
  expect(politica.esConfiable("file:///etc/passwd")).toBe(false);
});
