// La app de escritorio de verdad: responde, cierra, borra los datos de la ventana, vuelve a abrir y busca lo guardado.
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import electron from "electron";
const { _electron } = createRequire(import.meta.url)("playwright");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-escritorio-")), datos = path.join(tmp, "datos"), carpeta = path.join(tmp, "carpeta");
const abre = async () => { const a = await _electron.launch({ executablePath: electron, args: [".", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])], env: { ...process.env, ALEJANDRIA_DATOS: datos, ALEJANDRIA_CARPETA: carpeta } }); const p = await a.firstWindow(); await p.waitForSelector("main h1"); return [a, p]; };
let [a, p] = await abre();
await p.evaluate(() => { location.hash = "/ficha/error-estandar"; });
await p.locator(".notas textarea").fill("Desde el escritorio"); await p.getByText("Guardar la nota").click(); await p.waitForTimeout(500);
if (process.argv[2]) await p.screenshot({ path: process.argv[2] });
await a.close();
for (const x of fs.readdirSync(datos)) if (x !== "avance") fs.rmSync(path.join(datos, x), { recursive: true, force: true });
[a, p] = await abre();
await p.evaluate(() => { location.hash = "/ficha/error-estandar"; });
await p.getByText("Desde el escritorio").waitFor({ timeout: 8000 });
assert(fs.readdirSync(carpeta).length === 1);
// Una ficha en otra ventana: se abre una sola vez, lo escrito en una llega a la otra y cerrarla no cierra la app.
const abreOtra = () => p.locator("section", { has: p.getByRole("heading", { name: "Conceptos parecidos" }) }).getByRole("button", { name: /en otra ventana$/ }).first().click();
const [q] = await Promise.all([a.waitForEvent("window"), abreOtra()]); await q.locator("[data-ficha]").waitFor(); const cual = await q.locator("[data-ficha]").getAttribute("data-ficha");
assert(new URL(q.url()).search === "?otra" && cual !== "error-estandar"); if (process.argv[2]) await q.screenshot({ path: process.argv[2].replace(".png", "-otra.png") });
await abreOtra(); await p.waitForTimeout(600); assert.equal(a.windows().length, 2, "la misma ficha se abrió dos veces");
await p.evaluate((x) => { location.hash = `/ficha/${x}`; }, cual); await p.locator(`[data-ficha=${cual}]`).waitFor(); await q.locator(".notas textarea").fill("Desde la otra ventana"); await q.getByText("Guardar la nota").click();
await p.locator(".notas li", { hasText: "Desde la otra ventana" }).waitFor({ timeout: 5000 }); await p.locator(".notas textarea").fill("Desde la principal"); await p.getByText("Guardar la nota").click(); await q.locator(".notas li", { hasText: "Desde la principal" }).waitFor({ timeout: 5000 });
await q.close(); await p.getByText("Desde la principal").waitFor(); console.log("1b. Dos ventanas comparten las notas y la misma ficha no se abre dos veces");
await a.close();
console.log("1. La nota volvió después de borrar los datos de la ventana");

// Un archivo que no contesta, como los de iCloud Drive sin descargar: leer una tubería sin nadie al otro lado detiene a quien la lee.
const lento = path.join(carpeta, "avance-eq-lento.jsonl"); execFileSync("mkfifo", [lento]);
const antes = Date.now();
[a, p] = await abre();
assert(Date.now() - antes < 8000, "tardó en abrir");
await p.evaluate(() => { location.hash = "/ficha/fpc"; });
await p.locator("[data-ficha=fpc]").waitFor(); // la app reabre en la ficha anterior, que también tiene notas
await p.locator(".notas textarea").fill("Con la carpeta detenida"); await p.getByText("Guardar la nota").click();
await p.locator(".notas li", { hasText: "Con la carpeta detenida" }).waitFor({ timeout: 3000 });
await p.locator(".aviso-guardado", { hasText: "no responde" }).waitFor({ timeout: 8000 });
await p.evaluate(() => { location.hash = "/ajustes"; }); await p.getByText("Copia pendiente en la carpeta").waitFor({ timeout: 3000 });
if (process.argv[2]) await p.screenshot({ path: process.argv[2].replace(".png", "-detenida.png") });
const fd = fs.openSync(lento, fs.constants.O_RDWR | fs.constants.O_NONBLOCK); fs.rmSync(lento); fs.closeSync(fd); // la carpeta contesta
const texto = () => fs.readdirSync(carpeta).map((x) => fs.readFileSync(path.join(carpeta, x), "utf8")).join("");
for (let i = 0; i < 100 && !texto().includes("Con la carpeta detenida"); i += 1) await new Promise((r) => setTimeout(r, 200));
assert(texto().includes("Con la carpeta detenida"));
await p.locator(".aviso-guardado", { hasText: "no responde" }).waitFor({ state: "detached", timeout: 40_000 });
await a.close();
console.log("2. Con la carpeta detenida la app abre, guarda y avisa; al contestar, copia lo que faltaba y retira el aviso");
fs.rmSync(tmp, { recursive: true, force: true });
