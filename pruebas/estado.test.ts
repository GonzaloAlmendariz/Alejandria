import { describe, expect, it } from "vitest";
import type { Guardado } from "../src/avance/almacen";
import { cuando, estadoDe } from "../src/avance/estado";
import { quitadas, reconoce, type Evento } from "../src/avance/eventos";
import { notasEnTexto, tablaDeRespuestas } from "../src/avance/salidas";

const t = (x: string) => Date.parse(`${x}-05:00`), ahora = t("2026-12-24T00:30");
const ev = (n: number, x: object) => ({ v: 1, id: `evento-${n}`, t: ahora, aparato: "eq-mac", ...x }) as Evento;
const base: Guardado = { eventos: [ev(1, { tipo: "abrio", ficha: "varianzas", t: t("2026-12-23T20:12") })], listo: true, carpeta: "/c", pendientes: 0, problema: "", enCarpeta: true, enRiesgo: 0, sinLeer: false, futuros: 0, danadas: 0 };

describe("el estado del avance", () => {
  it("dice las fechas en hora de Lima", () => {
    expect(cuando(t("2026-12-24T00:05"), ahora)).toBe("Hoy, 12:05 a. m.");
    expect(cuando(t("2026-12-23T23:59"), ahora)).toBe("Ayer, 11:59 p. m.");
    expect(cuando(t("2026-12-20T21:40"), ahora)).toBe("20 de diciembre, 9:40 p. m.");
    expect(cuando(t("2025-12-20T21:40"), ahora)).toContain("2025");
  });
  it("solo dice que está guardado cuando no falta nada", () => {
    expect(estadoDe(base, "mac", ahora)).toEqual({ clase: "bien", titulo: "Avance guardado", dice: "Último registro: ayer, 8:12 p. m." });
    for (const x of [{ enRiesgo: 1 }, { enCarpeta: false }, { pendientes: 2 }, { problema: "x" }, { sinLeer: true }]) expect(estadoDe({ ...base, ...x }, "mac", ahora).clase, JSON.stringify(x)).not.toBe("bien");
    expect(estadoDe({ ...base, enRiesgo: 1, pendientes: 1 }, "ipad", ahora)).toMatchObject({ clase: "mal", titulo: "1 registro sin guardar", accion: "descargar" });
    expect(estadoDe({ ...base, pendientes: 14, enCarpeta: false, problema: "Alejandría está cerrada en la Mac." }, "ipad", ahora)).toMatchObject({ clase: "espera", titulo: "14 registros solo en este iPad", accion: "copiar" });
    expect(estadoDe({ ...base, enCarpeta: false, problema: "La Mac no responde." }, "ipad", ahora).clase).toBe("bien"); // todo copiado: que la Mac duerma no es un problema
    expect(estadoDe({ ...base, enCarpeta: false, carpeta: "" }, "navegador", ahora).accion).toBe("descargar");
  });
});

describe("las descargas para leer fuera de la app", () => {
  const fichas = [{ id: "varianzas", titulo: "Cuatro varianzas", cap: 1 }, { id: "estratos", titulo: 'Estratos, "h"', cap: 5 }];
  it("una fila por respuesta, sin que una hoja de cálculo ejecute nada", () => {
    const x = tablaDeRespuestas([ev(1, { tipo: "respuesta", ficha: "estratos", ejercicio: "=1+1", clase: "calcular", bien: true, ayuda: false }), ev(2, { tipo: "nota", ficha: "varianzas", clase: "duda", texto: "no va" })], fichas);
    expect(x.startsWith("\ufefffecha,")).toBe(true);
    expect(x.split("\r\n")[1]).toBe(`2026-12-24 00:30:00,5,"Estratos, ""h""",'=1+1,calcular,1,0,eq-mac`);
    expect(x.trim().split("\r\n")).toHaveLength(2);
  });
  it("las notas van en el orden del temario y ninguna se queda fuera", () => {
    const n = (i: number, ficha: string, texto: string) => ev(i, { tipo: "nota", ficha, clase: "duda", texto });
    const x = notasEnTexto([n(1, "estratos", "b"), n(2, "vieja", "c"), n(3, "varianzas", "a")], fichas);
    expect(x.match(/^(#+ .*|\*\*.*)$/gm)).toEqual(["# Notas de Alejandría", "## Capítulo 1", "### Cuatro varianzas", "**Duda, 24 de diciembre de 2026.** a", "## Capítulo 5", '### Estratos, "h"', "**Duda, 24 de diciembre de 2026.** b", "## Otras fichas", "### vieja", "**Duda, 24 de diciembre de 2026.** c"]);
  });
});

it("una nota escrita junto a un paso dice cuál es, y la carpeta la acepta", () => {
  const e = ev(1, { tipo: "nota", ficha: "varianzas", clase: "duda", texto: "a", paso: { en: "demostracion", titulo: "2. Cuadrado" } });
  expect(reconoce(e)).toBe(true);
  expect(notasEnTexto([e], fichas)).toContain('**Duda sobre "2. Cuadrado", 24 de diciembre de 2026.** a');
});

it("quitar una búsqueda de la lista se puede deshacer", () => {
  const q = (i: number, valor: string) => ev(i, { tipo: "ajuste", clave: "busqueda-fuera:zapallito", valor });
  expect([...quitadas([q(1, "1")])]).toEqual(["zapallito"]);
  expect(quitadas([q(1, "1"), q(2, "")]).size).toBe(0);
});
