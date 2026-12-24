import { fork } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import type { Evento } from "../src/avance/eventos";

const pide = createRequire(import.meta.url), { creaDoble, ESPERA } = pide("../electron/doble.cjs"), { pasa } = pide("../electron/carpeta-aparte.cjs");
let n = 0, tmp = "", abiertos: { cierra(): void }[] = [];
const nota = (texto: string): Evento => ({ v: 1, id: `evento-${String(++n).padStart(6, "0")}`, t: 1e12 + n, aparato: "eq-prueba", tipo: "nota", ficha: "fpc", clase: "duda", texto });
const deCarpeta = (c = "a") => (fs.existsSync(path.join(tmp, c)) ? fs.readdirSync(path.join(tmp, c)).flatMap((a) => fs.readFileSync(path.join(tmp, c, a), "utf8").trim().split("\n")).filter(Boolean).map((l) => (JSON.parse(l) as { texto: string }).texto) : []);
beforeEach(() => { tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-doble-")); abiertos = []; });
afterEach(() => { abiertos.forEach((x) => x.cierra()); fs.rmSync(tmp, { recursive: true, force: true }); });

/** Una carpeta que contesta cuando la prueba quiere. */
function lenta() {
  const cola: (() => void)[] = [];
  const lanza = (alContestar: (r: unknown) => void) => ({ manda: (x: unknown) => { cola.push(() => alContestar(pasa(x))); }, mata: () => {} });
  return { cola, lanza };
}
const abre = (lanza: unknown, alCambiar = () => {}, paciencia = 30) => { const s = creaDoble({ carpeta: path.join(tmp, "a"), espejo: path.join(tmp, "b"), lanza, alCambiar, paciencia }); abiertos.push(s); return s; };

it("si la carpeta no responde, abre con la copia local y se pone al día cuando contesta", async () => {
  let avisos = 0;
  const { cola, lanza } = lenta(), s = abre(lanza, () => { avisos += 1; });
  const g = await s.guardar([nota("uno")]);
  expect(g).toMatchObject({ enCarpeta: false, errores: [ESPERA] }); expect(g.guardados).toHaveLength(1);
  await s.guardar([nota("dos")]);
  expect((await s.leer()).eventos).toHaveLength(2); expect(deCarpeta()).toEqual([]);
  while (cola.length) { cola.shift()!(); await new Promise((r) => setTimeout(r, 5)); }
  expect(deCarpeta()).toEqual(["uno", "dos"]); expect(avisos).toBeGreaterThan(0);
});
it("trae lo que otro equipo dejó en la carpeta", async () => {
  fs.mkdirSync(path.join(tmp, "a")); fs.writeFileSync(path.join(tmp, "a", "avance-eq-otro.jsonl"), `${JSON.stringify({ ...nota("de otro"), aparato: "eq-otro" })}\n`);
  const s = abre((oye: (r: unknown) => void) => ({ manda: (x: unknown) => { setTimeout(() => oye(pasa(x))); }, mata: () => {} }), undefined, 500), r = await s.leer();
  expect(r).toMatchObject({ enCarpeta: true, errores: [] }); expect(r.eventos).toHaveLength(1); expect(deCarpeta("b")).toEqual(["de otro"]);
});
it("con un proceso de verdad, y si se cierra solo, se abre otro", async () => {
  let hijo: ReturnType<typeof fork>;
  const lanza = (oye: (r: unknown) => void, muere: () => void) => { const h = hijo = fork(path.resolve(import.meta.dirname, "../electron/carpeta-aparte.cjs")); let vivo = true; h.on("message", oye); h.on("exit", () => { if (vivo) muere(); }); return { manda: (x: object) => h.send(x), mata: () => { vivo = false; h.kill(); } }; };
  const s = abre(lanza, undefined, 5000);
  expect(await s.guardar([nota("uno")])).toMatchObject({ enCarpeta: true }); expect(deCarpeta()).toEqual(["uno"]);
  hijo!.kill(); await new Promise((r) => setTimeout(r, 100));
  expect(await s.guardar([nota("dos")])).toMatchObject({ enCarpeta: true }); expect(deCarpeta()).toEqual(["uno", "dos"]);
});
it("un archivo ilegible no deja fuera a los demás", () => {
  fs.mkdirSync(path.join(tmp, "a", "avance-eq-malo.jsonl"), { recursive: true }); // una carpeta con nombre de archivo no se puede leer
  const s = pide("../electron/avance.cjs").creaAlmacen({ carpeta: path.join(tmp, "a") });
  expect(s.guardar([nota("uno")]).guardados).toHaveLength(1);
  const r = s.leer(); expect(r.eventos).toHaveLength(1); expect(r.errores).toHaveLength(1); expect(r.enCarpeta).toBe(true);
});
