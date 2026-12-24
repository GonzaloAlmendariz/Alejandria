import path from "node:path";
import { describe, expect, it } from "vitest";
import { cercanos, vecinos } from "../src/comun/cercanos";
import { CODIGO, conNombres, conNumeros, enR, nombresDe } from "../src/comun/codigoR";
import { CUENTAS, inicio, numeros } from "../src/comun/cuentas";
import { numerosDe, propioPara } from "../src/comun/propios";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
import type { Ficha } from "../src/tipos";

const { fichas } = todo(path.resolve(import.meta.dirname, "..")) as { fichas: Ficha[] };
const limpia = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&(lt|#60);/g, "<").replace(/&(gt|#62);/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const codigos = (f: Ficha) => [...(f.secciones.find((s) => s.tipo === "r")?.html ?? "").matchAll(/<pre[^>]*><code>([\s\S]*?)<\/code>/g)].map(([, c]) => limpia(c));
const une = (t: { t: string }[]) => t.map((x) => x.t).join("");

describe("código de R con los números de la calculadora", () => {
  it.each(Object.keys(CODIGO))("%s", (cual) => {
    const f = fichas.find((x) => x.calculadora === cual)!, [original] = codigos(f), v = numeros(cual, inicio(cual)), t = conNumeros(original, cual, v);
    expect(original).toBeTruthy(); expect(t).not.toMatch(/NaN|undefined|Infinity|−/);
    // Lo que sigue a las primeras líneas usa la base y no cambia.
    const i = original.indexOf("\n\n"); if (i > 0) expect(t.endsWith(original.slice(i))).toBe(true);
    for (const [k] of CUENTAS[cual].campos) if (!CUENTAS[cual].opcionales?.includes(k)) expect(conNumeros(original, cual, { ...v, [k]: v[k] * 0.9 }), k).not.toBe(t);
  });
  it("solo se usan números cambiados y completos", () => {
    const de = inicio("deff");
    expect(numerosDe("deff", de)).toBeNull(); expect(numerosDe("deff", { ...de, n: "" })).toBeNull(); expect(numerosDe("deff", { ...de, r: "3" })).toBeNull();
    expect(numerosDe("deff", { ...de, r: "0,05" })).toEqual({ n: 1200, b: 20, r: 0.05 });
  });
});

describe("código de R con los nombres de la base", () => {
  const con = fichas.flatMap((f) => codigos(f).flatMap((c) => { const n = nombresDe(c); return n ? [[f.id, c, n] as const] : []; }));
  it("se ofrece donde el diseño usa una base propia", () => expect(con.map(([id]) => id).sort()).toEqual(["agrupados", "conglomerados", "cuotas", "dos-etapas", "estratos", "peso", "pesos-regresion", "replicas", "sistemas", "subgrupos", "ultimo"]));
  it.each(con)("%s", (_, c, n) => {
    expect(une(conNombres(c, n, {}))).toBe(c);
    const t = une(conNombres(c, n, { base: "enc", peso: "factor", conglomerado: "id upm", estrato: "zona2" })), d = nombresDe(t.replace(/data = enc/g, "data = base"));
    if (n.peso) expect(d?.peso).toBe("factor"); if (n.estrato) expect(d?.estrato).toBe("zona2"); if (n.conglomerado) expect(t).toContain("ids = ~`id upm`");
    expect(t).toContain("data = enc");
    expect([...t.matchAll(/#.*$/gm)].map(String)).toEqual([...c.matchAll(/#.*$/gm)].map(String));
  });
  it("no toca argumentos ni comentarios", () => {
    expect(une(conNombres("f(peso = 1, x = base$peso) # peso", { peso: "peso" }, { peso: "w" }))).toBe("f(peso = 1, x = base$w) # peso");
    expect(["peso", "factor 1", "año", "1a", "if", "a`b"].map(enR)).toEqual(["peso", "`factor 1`", "año", "`1a`", "`if`", "ab"]);
  });
});

describe("valores cercanos y números de otra calculadora", () => {
  it("el valor de ahora está siempre y da lo mismo que la calculadora", () => {
    for (const cual of ["cuanta-gente", "deff", "emd"]) for (const cambio of [{}, { e: "3.3", b: "1", n: "15000" }]) {
      const x = { ...inicio(cual), ...Object.fromEntries(Object.entries(cambio).filter(([k]) => k in inicio(cual))) }, t = cercanos(cual, x)!, actuales = t.filas.flatMap((f) => f.celdas).filter((c) => c?.actual);
      expect(t.columnas).toHaveLength(5); expect(t.filas).toHaveLength(3); expect(actuales).toHaveLength(1);
      expect(actuales[0]!.valor).toBe((CUENTAS[cual].hace(numeros(cual, x), {}) as { valor: string }).valor);
    }
    expect(cercanos("ji", inicio("ji"))).toBeNull();
    expect(vecinos(20, [1, 2, 3, 10, 20], 5)).toEqual([1, 2, 3, 10, 20]); expect(vecinos(4, [1, 2, 3, 5, 6, 7], 5)).toEqual([2, 3, 4, 5, 6]);
  });
  it("se ofrece un resultado propio y no el del ejemplo", () => {
    const g = inicio("cuanta-gente"), d = inicio("deff");
    expect(propioPara("deff", d, {})).toBeNull(); expect(propioPara("deff", d, { "cuanta-gente": g })).toBeNull();
    expect(propioPara("deff", d, { "cuanta-gente": { ...g, e: "3" } })).toMatchObject({ campo: "n", valor: "1068" });
    expect(propioPara("deff", { ...d, n: "800" }, { "cuanta-gente": { ...g, e: "3" } }), "ya escribió otro número").toBeNull();
    expect(propioPara("tamano", inicio("tamano"), { deff: { ...d, b: "10", r: "0.05" } })).toMatchObject({ campo: "f", valor: "1.45" });
  });
});
