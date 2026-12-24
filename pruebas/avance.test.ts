import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { asignadas, avanceDe, dia, masParaHoy, paraHoy, reconoce, sinAbrir, une, vigentes, type Evento } from "../src/avance/eventos";
import { preguntaDe } from "../src/avance/repaso";
import type { Problema } from "../src/tipos";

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
  it("practicar antes de que toque no adelanta el plazo ni mueve la fecha", () => {
    const seguidos = [0, 1, 2, 3, 4].map((d) => responde(d));
    expect(avanceDe("error-estandar", seguidos)).toMatchObject({ escalon: 1, debe: dia(cero) + 9 });
    expect(avanceDe("error-estandar", [responde(0), responde(1)]).debe).toBe(dia(cero) + 2);
    expect(avanceDe("error-estandar", [responde(0), responde(30)]).debe, "si llegó tarde y salió, ese tiempo cuenta").toBe(dia(cero) + 90);
    expect(avanceDe("error-estandar", [...seguidos, responde(5, false)]).debe, "una falla vuelve a los dos días").toBe(dia(cero) + 7);
  });
  it("un acierto cuenta desde el 60 % del plazo y sube un solo escalón", () => {
    const e = [responde(0), responde(2)]; // el plazo siguiente es de 7 días: el 60 % se cumple al quinto
    expect(avanceDe("error-estandar", [...e, responde(6)])).toMatchObject({ escalon: 1, debe: dia(cero) + 9 });
    expect(avanceDe("error-estandar", [...e, responde(7)])).toMatchObject({ escalon: 2, debe: dia(cero) + 28 });
    expect(avanceDe("error-estandar", [...e, responde(15)]), "13 días no alcanzan para saltarse el plazo de 21").toMatchObject({ escalon: 2, debe: dia(cero) + 36 });
  });
  it("una ficha con una sola clase de pregunta también llega a dominada", () => {
    const e = [responde(0), responde(2), responde(30)];
    expect(avanceDe("error-estandar", e).estado).toBe("en marcha"); expect(avanceDe("error-estandar", e, 1).estado).toBe("dominada");
  });
  it("con ayuda no cuenta como acierto y el mismo día no sube", () => {
    expect(avanceDe("error-estandar", [responde(0, true, { ayuda: true })]).estado).toBe("por afirmar");
    expect(avanceDe("error-estandar", [responde(0), responde(0)]).debe).toBe(dia(cero) + 2);
  });
  it("el día cambia a medianoche de Lima", () => {
    expect(dia(Date.UTC(2026, 0, 6, 4, 59))).toBe(dia(Date.UTC(2026, 0, 5, 12)));
    expect(dia(Date.UTC(2026, 0, 6, 5, 0))).toBe(dia(Date.UTC(2026, 0, 5, 12)) + 1);
  });
  it("nunca pone más de cinco y prefiere capítulos distintos", () => {
    const f = ["a", "b", "c", "d", "e", "g"].map((id, i) => ({ id, cap: i < 2 ? 1 : i })), e = f.map((x, i) => responde(i === 0 ? 0 : 1, true, { ficha: x.id }));
    expect(paraHoy(f, e, dia(cero) + 10).map((x) => x.id)).toEqual(["a", "c", "d", "e", "g"]);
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
  const nota = (texto: string): Evento => ({ v: 1, id: `evento-${String(++n).padStart(6, "0")}`, t: cero, aparato: "eq-prueba", tipo: "nota", ficha: "error-estandar", clase: "duda", texto });
  it("una nota de varias páginas se copia y se vuelve a leer", () => {
    const larga = nota("ñandú ".repeat(20_000)), s = abre();
    expect(s.guardar([larga, responde(0)]).guardados).toHaveLength(2);
    expect(s.leer()).toMatchObject({ danadas: 0 }); expect(s.leer().eventos.find((e: Evento) => e.id === larga.id)).toEqual(larga);
  });
  it("un registro que no se reconoce no detiene a los demás", () => {
    const a = responde(0), malo = { ...responde(1), tipo: "del-futuro" };
    expect(abre().guardar([malo, a]).guardados).toEqual([a.id]);
    expect(() => abre().guardar([malo])).toThrow();
  });
  it("con el disco lleno no da por guardado un registro cortado, y lo repone cuando hay sitio", () => {
    const s = creaAlmacen({ carpeta: path.join(tmp, "a") }), a = responde(0), b = responde(1), de = fs.writeSync;
    s.guardar([a]);
    let sitio = 40;
    const espia = vi.spyOn(fs, "writeSync").mockImplementation(((fd: number, x: Buffer | string, i = 0, largo?: number) => {
      const t = Buffer.from(x as string).subarray(i, largo === undefined ? undefined : i + largo);
      if (!sitio) throw new Error("ENOSPC");
      const k = Math.min(sitio, t.length); sitio -= k;
      return de(fd, t, 0, k);
    }) as typeof fs.writeSync);
    try { expect(() => s.guardar([b])).toThrow("ENOSPC"); } finally { espia.mockRestore(); }
    expect(s.leer().eventos).toHaveLength(1);
    expect(s.guardar([b]).guardados).toEqual([b.id]); expect(s.leer().eventos).toHaveLength(2);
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

describe("fechas, copias y límite del día", () => {
  const f = ["a", "b", "c", "d", "e"].map((id, i) => ({ id, cap: i + 1 })), hoy = dia(cero) + 10;
  it("un registro con fecha futura se conserva y no mueve el repaso", () => {
    const a = responde(0), futuro = responde(400), nota: Evento = { v: 1, id: "nota-futura-1", t: futuro.t, aparato: "eq-prueba", tipo: "nota", ficha: "a", clase: "duda", texto: "x" };
    const v = vigentes([a, futuro, nota], cero + 5 * D);
    expect(v.map((e) => e.id)).toEqual([a.id, nota.id]); expect(vigentes([a, futuro], cero + 401 * D)).toHaveLength(2);
  });
  it("cinco preguntas al día, contando las ya respondidas", () => {
    const f = ["a", "b", "c", "d", "e", "g", "h"].map((id, i) => ({ id, cap: i + 1 })), e = f.map((x) => responde(0, true, { ficha: x.id })), hechas = (n: number) => f.slice(0, n).map((x, i) => responde(10, i < 4, { ficha: x.id }));
    expect(paraHoy(f, e, hoy)).toHaveLength(5);
    expect(paraHoy(f, [...e, ...hechas(1)], hoy).map((x) => x.id)).toEqual(["b", "c", "d", "e"]);
    expect(paraHoy(f, [...e, ...hechas(5)], hoy)).toEqual([]);
    expect(paraHoy(f, [...e, responde(10, true, { ficha: "otra" })], hoy), "lo que no tocaba repasar no cuenta").toHaveLength(5);
  });
  it("al terminar se pueden pedir más, sin repetir las de hoy", () => {
    const f = ["a", "b", "c", "d", "e", "g", "h"].map((id, i) => ({ id, cap: i + 1 })), e = f.map((x) => responde(0, true, { ficha: x.id })), hechas = f.slice(0, 5).map((x) => responde(10, false, { ficha: x.id }));
    expect(masParaHoy(f, [...e, ...hechas], hoy).map((x) => x.id)).toEqual(["g", "h"]);
    expect(masParaHoy(f, [...e, ...hechas], hoy, ["g"]).map((x) => x.id), "la que se dejó para otra sesión no vuelve").toEqual(["h"]);
  });
  it("la app y la carpeta reconocen los mismos registros", () => {
    const a = responde(0);
    for (const x of [a, { ...a, tipo: "del-futuro" }, { ...a, id: "x" }, { ...a, aparato: "../a" }, { ...a, v: 2 }, { ...a, t: "hoy" }, null, [], { ...a, tipo: "nota", texto: "n".repeat(30_000) }, { ...a, tipo: "busqueda", texto: "n".repeat(30_000) }]) expect(reconoce(x), JSON.stringify(x)?.slice(0, 80)).toBe(eventoValido(x));
  });
  it("un problema gemelo no manda a Repaso una ficha sin abrir", () => {
    const g = responde(0, false, { ficha: "a", ejercicio: "laboratorio-filtro" }), abrio: Evento = { v: 1, id: "abrio-prueba-1", t: g.t - 1000, aparato: "eq-prueba", tipo: "abrio", ficha: "a" };
    expect(paraHoy(f, [g], hoy)).toEqual([]); expect(avanceDe("a", [g]).estado).toBe("sin ver"); expect(paraHoy(f, [abrio, g], hoy).map((x) => x.id)).toEqual(["a"]);
  });
  it("vale la última ficha asignada a una búsqueda", () => {
    const aj = (valor: string, t: number): Evento => ({ v: 1, id: `ajuste-${valor}-0001`, t, aparato: "eq-prueba", tipo: "ajuste", clave: "alias:zzq", valor });
    expect(asignadas(vigentes([aj("poblacion", 1), aj("esperanza", 2)])).get("zzq")).toBe("esperanza");
  });
  it("si lo último falló, vuelve ese problema", () => {
    const ps = [1, 2, 3].map((k) => ({ titulo: String(k) })) as Problema[], r = (ejercicio: string, bien: boolean) => responde(0, bien, { ejercicio });
    expect(preguntaDe("error-estandar", [], ps, [r("error-estandar-p2", false)])).toMatchObject({ k: 1 });
    expect(preguntaDe("error-estandar", ["var"], ps, [r("var@3", false)])).toMatchObject({ e: "var", semilla: 3 });
    expect(preguntaDe("error-estandar", [], ps, [r("error-estandar-p2", false), r("error-estandar-p2", true)])).toMatchObject({ k: 2 });
  });
});
it("las búsquedas cerradas sin abrir nada salen una vez, la última primero, y se pueden quitar", () => {
  const aj = (q: string, valor: string, t: number): Evento => ({ v: 1, id: `ajuste-cerrada-${t}`, t, aparato: "eq-prueba", tipo: "ajuste", clave: `sin-abrir:${q}`, valor });
  expect(sinAbrir([aj("uno", "1", 1), aj("dos", "1", 2), aj("uno", "1", 3)])).toEqual(["uno", "dos"]);
  expect(sinAbrir([aj("uno", "1", 1), aj("dos", "1", 2), aj("uno", "", 3)])).toEqual(["dos"]);
});
