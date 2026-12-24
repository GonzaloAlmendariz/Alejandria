import { execFileSync } from "node:child_process";
import path from "node:path";
import { expect, it } from "vitest";
import { comoSeLee, CUENTAS, inicio, numeros } from "../src/pantallas/Calculadora";
import { leeLista } from "../src/comun/numeros";

/* Cada calculadora se rehace en Python por otro camino. Aquí se busca cada número en lo que muestra la app. */
type Caso = { datos: Record<string, string>; da: number[] };
const CASOS = JSON.parse(execFileSync("python3", [path.resolve(import.meta.dirname, "../verificacion/calculadoras.py")], { encoding: "utf8" })) as Record<string, Caso[]>;

/** Lo que da la calculadora si se escriben esos textos en sus campos. */
const usa = (cual: string, datos: Record<string, string>) => {
  const c = CUENTAS[cual], x = { ...inicio(cual), ...datos };
  return c.hace(numeros(cual, x), Object.fromEntries((c.listas ?? []).map((k) => [k, leeLista(x[k], comoSeLee(c.campos.find(([z]) => z === k)![1]))])));
};
const escritos = (t: string) => [...t.matchAll(/[−-]?\d+(?: \d{3})*(?:\.\d+)?/g)].map(([x]) => ({ n: Number(x.replace("−", "-").replace(/ /g, "")), d: x.split(".")[1]?.length ?? 0 }));
/** El número calculado, redondeado como lo escribe la app. En una frase, "bajó 5" puede ir sin signo. */
const esta = (t: string, y: number, conSigno: boolean) => escritos(t).some(({ n, d }) => Math.abs((conSigno ? n : Math.abs(n)) - (conSigno ? y : Math.abs(y))) <= 0.501 * 10 ** -d);

it("todas las calculadoras tienen su comprobación", () => expect(Object.keys(CASOS).sort()).toEqual(Object.keys(CUENTAS).sort()));

it.each(Object.entries(CASOS).flatMap(([k, l]) => l.map((c) => [k, c] as const)))("calculadora %s", (cual, { datos, da }) => {
  expect(Object.keys(datos).sort(), "faltan datos en el caso").toEqual(CUENTAS[cual].campos.map(([k]) => k).sort());
  const r = usa(cual, datos);
  if (typeof r === "string") throw new Error(`no calculó: ${r}`);
  expect(esta(r.valor, da[0], true), `el resultado es ${r.valor} y debe ser ${da[0]}`).toBe(true);
  for (const y of da) expect(esta(`${r.valor} ${r.dice}`, y, false), `falta ${y} en: ${r.valor} ${r.dice}`).toBe(true);
});

it.each(Object.keys(CUENTAS))("campos vacíos, cero y negativos en %s", (cual) => {
  for (const [k] of CUENTAS[cual].campos) for (const v of ["", "0", "-1", "1000000"]) {
    if (v === "" && !CUENTAS[cual].opcionales?.includes(k)) continue; // la pantalla avisa que falta antes de calcular
    const r = usa(cual, { [k]: v });
    expect(typeof r === "string" ? r : `${r.valor} ${r.dice}`, `${k} = "${v}"`).not.toMatch(/NaN|Infinity|undefined/);
  }
});

it("lo mismo escrito de otra forma da lo mismo", () => {
  const igual = (cual: string, a: Record<string, string>, b: Record<string, string>) => expect(usa(cual, a)).toEqual(usa(cual, b));
  igual("cuanta-gente", { N: "1,200", p: "0.4" }, { N: "1200", p: "40" });
  igual("cuanta-gente", { N: "1.200", p: "40 %" }, { N: "1 200", p: "40" });
  igual("deff", { n: "1,200", r: "0,05" }, { n: "1200", r: "5 %" });
  igual("estratos", { w: "0.5", a: "10,5" }, { w: "50 %", a: "10.5" });
  igual("ultimo", { z: "18.5; 25; 21" }, { z: "18.5, 25, 21" });
});
