import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { reabre } from "../src/comun/reapertura";

const pide = createRequire(import.meta.url), { creaInicio } = pide("../electron/inicio.cjs"), { lugarDeVentana, mitadDerecha } = pide("../electron/ventana.cjs");

describe("tamaño de la ventana", () => {
  const mac = { x: 0, y: 25, width: 1440, height: 875 }, otra = { x: 1440, y: 0, width: 2560, height: 1440 };
  it("conserva el tamaño y el lugar", () => expect(lugarDeVentana({ x: 1600, y: 80, width: 1200, height: 900 }, [mac, otra])).toEqual({ x: 1600, y: 80, width: 1200, height: 900 }));
  it("vuelve a la vista si falta la pantalla donde estaba", () => expect(lugarDeVentana({ x: 1600, y: 80, width: 2000, height: 1300 }, [mac])).toEqual({ width: 1440, height: 875 }));
  it("una ficha en otra ventana ocupa la mitad derecha, sin quedar angosta", () => { expect(mitadDerecha(otra)).toEqual({ x: 2720, y: 0, width: 1280, height: 1440 }); expect(mitadDerecha(mac, 1)).toEqual({ x: 720, y: 53, width: 720, height: 847 }); expect(mitadDerecha({ ...mac, width: 1000 }).width).toBe(720); });
  it("usa el tamaño de siempre si no hay nada guardado o está dañado", () => { for (const g of [undefined, null, {}, { width: "a" }]) expect(lugarDeVentana(g, [mac])).toEqual({ width: 1440, height: 932 }); });
});

describe("inicio con la sesión", () => {
  it("se activa y se desactiva con un archivo válido, y solo en una Mac con el lanzador", () => {
    const casa = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-inicio-")), i = creaInicio({ casa, plataforma: "darwin" });
    expect(i.estado()).toBe(null); expect(() => i.pon(true)).toThrow();
    const lanzador = path.join(casa, "Applications/Alejandría.app/Contents/MacOS/Alejandria");
    fs.mkdirSync(path.dirname(lanzador), { recursive: true }); fs.writeFileSync(lanzador, "");
    expect(creaInicio({ casa, plataforma: "linux" }).estado()).toBe(null);
    expect(i.estado()).toBe(false); i.pon(true); expect(i.estado()).toBe(true);
    const leido = JSON.parse(execFileSync("python3", ["-c", "import json,plistlib,sys;print(json.dumps(plistlib.load(open(sys.argv[1],'rb'))))", path.join(casa, "Library/LaunchAgents/com.alejandria.inicio.plist")], { encoding: "utf8" }));
    expect(leido).toMatchObject({ ProgramArguments: [lanzador], RunAtLoad: true, EnvironmentVariables: { ALEJANDRIA_OCULTA: "1" } });
    expect(leido.KeepAlive).toBeUndefined();
    i.pon(false); expect(i.estado()).toBe(false);
    fs.rmSync(casa, { recursive: true });
  });
});

describe("reapertura en el mismo lugar", () => {
  const T = 1_800_000_000_000, u = (x: object = {}) => JSON.stringify({ ruta: "#/ficha/varianzas", t: T, version: "a", recuerdo: { y: 900 }, ...x });
  it("vuelve a la ficha y a la posición antes de doce horas", () => { expect(reabre(u(), T + 11 * 3.6e6, "a")).toMatchObject({ ruta: "#/ficha/varianzas", recuerdo: { y: 900 } }); expect(reabre(u(), T + 12 * 3.6e6, "a")).toBe(null); });
  it("con otra versión abre la ficha desde el principio", () => expect(reabre(u(), T, "b")).toMatchObject({ ruta: "#/ficha/varianzas", recuerdo: {} }));
  it("abre la Portada si se cerró ahí o en Ajustes, o si lo guardado no sirve", () => { for (const c of [u({ ruta: "#/" }), u({ ruta: "" }), u({ ruta: "#/ajustes" }), u({ ruta: "javascript:1" }), u({ t: T + 9e9 }), "{", null]) expect(reabre(c, T, "a")).toBe(null); });
});
