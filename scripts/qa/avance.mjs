// Comprueba en Chromium que el avance vuelve después de borrar los datos del navegador.
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-avance-")), carpeta = path.join(tmp, "carpeta"), port = 5396, url = `http://127.0.0.1:${port}/`;
const enciende = async () => { const s = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview"], { env: { ...process.env, PORT: String(port), ALEJANDRIA_CARPETA: carpeta, ALEJANDRIA_ESPEJO: path.join(tmp, "espejo") }, stdio: ["ignore", "ignore", "inherit"] }); for (let i = 0; i < 100; i++) { try { await fetch(url); return s; } catch { await new Promise((r) => setTimeout(r, 100)); } } throw new Error("no abrió"); };
const lineas = () => fs.readdirSync(carpeta).flatMap((a) => fs.readFileSync(path.join(carpeta, a), "utf8").trim().split("\n")).map((l) => JSON.parse(l));
/** Espera a que algo llegue a la carpeta, hasta diez segundos: con la máquina ocupada, medio segundo no alcanza. */
const llega = async (que, cumple) => { for (let i = 0; i < 100; i++) { try { if (cumple()) return; } catch { /* la carpeta todavía no existe */ } await new Promise((r) => setTimeout(r, 100)); } assert(cumple(), `no llegó a la carpeta: ${que}`); };
let s = await enciende();
const b = await chromium.launch();
try {
  let c = await b.newContext(), p = await c.newPage();
  await p.goto(`${url}#/ficha/error-estandar`);
  const li = p.locator("#s-problemas .pro > li").nth(1);
  await li.locator("input").fill("2.1"); await li.locator("form button:not(.dos)").click();
  await p.locator(".notas textarea").fill("Mi nota de prueba"); await p.getByText("Guardar la nota").click();
  await p.waitForFunction(() => document.querySelector(".notas li"));
  await llega("la respuesta y la nota", () => lineas().some((e) => e.tipo === "respuesta") && lineas().some((e) => e.tipo === "nota"));
  const antes = lineas();
  assert(antes.some((e) => e.tipo === "respuesta" && e.bien) && antes.some((e) => e.tipo === "nota"));
  console.log(`1. ${antes.length} registros llegaron a la carpeta`);

  await p.evaluate(async () => { localStorage.clear(); await new Promise((r) => { const q = indexedDB.deleteDatabase("alejandria"); q.onsuccess = q.onerror = q.onblocked = r; }); });
  await c.close(); // un contexto nuevo no conserva nada del anterior
  c = await b.newContext(); p = await c.newPage();
  await p.goto(`${url}#/ficha/error-estandar`);
  await p.getByText("Mi nota de prueba").waitFor();
  await p.getByText("Has respondido 1 problema").waitFor();
  console.log("2. Navegador borrado: la nota y la respuesta volvieron desde la carpeta");

  s.kill(); await new Promise((r) => setTimeout(r, 400));
  await p.locator(".notas textarea").fill("Escrita sin servidor"); await p.getByText("Guardar la nota").click();
  await p.getByText("no se pudo copiar a la carpeta").waitFor();
  s = await enciende();
  await p.reload(); await p.getByText("Escrita sin servidor").waitFor();
  await llega("la nota escrita sin servidor", () => lineas().some((e) => e.texto === "Escrita sin servidor"));
  console.log("3. Con la carpeta caída avisó, guardó en el navegador y la copió al volver");

  fs.rmSync(carpeta, { recursive: true });
  await p.reload(); await p.getByText("Mi nota de prueba").waitFor();
  await llega("lo que había antes", () => lineas().length >= antes.length + 1);
  console.log("4. Carpeta borrada: se repuso desde la copia local");

  // iCloud Drive falla un momento: en el lugar de la carpeta hay un archivo y no se puede escribir. La copia local sí guarda.
  const aparte = `${carpeta}-aparte`; fs.renameSync(carpeta, aparte); fs.writeFileSync(carpeta, "");
  await p.locator(".notas textarea").fill("Escrita sin iCloud"); await p.getByText("Guardar la nota").click();
  await p.getByText("no se pudo copiar a la carpeta").waitFor();
  fs.rmSync(carpeta); fs.renameSync(aparte, carpeta);
  await p.getByText("no se pudo copiar a la carpeta").waitFor({ state: "detached", timeout: 40_000 });
  assert(lineas().some((e) => e.texto === "Escrita sin iCloud"));
  await p.locator(".notas textarea").fill("Escrita al volver"); await p.getByText("Guardar la nota").click(); await p.waitForTimeout(500);
  assert.equal(new Set(lineas().map((e) => e.id)).size, lineas().length);
  console.log("5. Tras una falla momentánea de la carpeta, el aviso siguió hasta que se copió lo que faltaba");

  const ajena = await fetch(`${url}api/avance`, { headers: { Origin: "https://ejemplo.com", "X-Alejandria": "1" } });
  assert.equal(ajena.status, 403);
  console.log("6. Una página ajena no puede leer el avance");
} finally { await b.close(); s.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }
