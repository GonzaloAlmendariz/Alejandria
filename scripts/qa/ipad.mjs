// Dos equipos a la vez: la app de escritorio hace de Mac y un Chromium del tamaño de un iPad entra por https.
// En lugar de Tailscale hay un proxy local que pone los mismos encabezados. Necesita openssl.
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import electron from "electron";

const pide = createRequire(import.meta.url), { chromium, _electron } = pide("playwright"), { PUERTO } = pide("../../electron/ipad.cjs");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-ipad-")), datos = path.join(tmp, "datos"), carpeta = path.join(tmp, "carpeta"), fotos = process.argv[2];
const HTTPS = 8443, nombre = "mac.red-de-prueba.ts.net", anfitrion = `${nombre}:${HTTPS}`, url = `https://${anfitrion}/`, dueno = "ana@ejemplo.com";
fs.mkdirSync(datos);
fs.writeFileSync(path.join(datos, "ajustes.json"), JSON.stringify({ ipad: { anfitrion, dueno } }));
execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-subj", `/CN=${nombre}`, "-keyout", path.join(tmp, "llave"), "-out", path.join(tmp, "cert")], { stdio: "ignore" });

// El programa de Tailscale, que Ajustes consulta para saber qué paso de la activación toca.
const programa = path.join(tmp, "tailscale"), enRed = { BackendState: "Running", Self: { DNSName: `${nombre}.`, UserID: 7 }, User: { 7: { LoginName: dueno } }, Peer: { ipad: { OS: "iOS", UserID: 7 } } };
fs.writeFileSync(programa, `#!/bin/sh\nif [ "$1" = status ]; then echo '${JSON.stringify(enRed)}'; else echo '${JSON.stringify({ Web: { [anfitrion]: { Handlers: { "/": { Proxy: `http://127.0.0.1:${PUERTO}` } } } } })}'; fi\n`, { mode: 0o755 });

let cuenta = dueno, red = true, pierde = 0;
const tailscale = https.createServer({ key: fs.readFileSync(path.join(tmp, "llave")), cert: fs.readFileSync(path.join(tmp, "cert")) }, (q, r) => {
  if (!red) return q.socket.destroy();
  const p = http.request({ host: "127.0.0.1", port: PUERTO, path: q.url, method: q.method, headers: { ...q.headers, "tailscale-user-login": cuenta } }, (x) => {
    if (q.method === "POST" && pierde > 0) { pierde -= 1; x.resume(); x.on("end", () => q.socket.destroy()); return; } // la Mac guardó, pero la respuesta no llegó
    r.writeHead(x.statusCode, x.headers); x.pipe(r);
  });
  p.on("error", () => { r.writeHead(502); r.end(); });
  q.pipe(p);
}).listen(HTTPS, "127.0.0.1");

const abreMac = async () => { const a = await _electron.launch({ executablePath: electron, args: [".", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : [])], env: { ...process.env, ALEJANDRIA_DATOS: datos, ALEJANDRIA_CARPETA: carpeta, ALEJANDRIA_TAILSCALE: programa } }); const p = await a.firstWindow(); await p.waitForSelector("main h1"); return [a, p]; };
const lineas = () => fs.readdirSync(carpeta).flatMap((a) => fs.readFileSync(path.join(carpeta, a), "utf8").trim().split("\n")).map((l) => JSON.parse(l));
const nota = async (p, t) => { await p.locator(".notas textarea").fill(t); await p.getByText("Guardar la nota").click(); await p.locator(".notas li", { hasText: t }).waitFor(); };
const ficha = (p) => p.evaluate(() => { location.hash = "/ficha/error-estandar"; });
const hasta = async (f, que) => { for (let i = 0; i < 150; i += 1) { if (await f()) return; await new Promise((r) => setTimeout(r, 100)); } throw new Error(`no pasó: ${que}`); };
const vuelve = (p) => p.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); // como volver a la app en el iPad

let [mac, m] = await abreMac();
const perfil = path.join(tmp, "perfil"), abreIpad = () => chromium.launchPersistentContext(perfil, { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, hasTouch: true, serviceWorkers: "allow", args: ["--ignore-certificate-errors", `--host-resolver-rules=MAP ${nombre} 127.0.0.1`], proxy: { server: "http://127.0.0.1:9", bypass: ".ts.net" } });
let ipad = await abreIpad(), p = await ipad.newPage();
try {
  cuenta = "otra@ejemplo.com";
  assert.equal((await p.goto(url)).status(), 403);
  assert.equal(await fetch(`http://127.0.0.1:${PUERTO}/`).then((r) => r.status), 403);
  cuenta = dueno;
  console.log("1. Otra cuenta de la red, o alguien directo al puerto, no entra");

  await ficha(m); await nota(m, "Escrita en la Mac");
  assert.equal((await p.goto(url)).headers()["content-encoding"], "gzip"); await ficha(p); await p.getByText("Escrita en la Mac").waitFor();
  await nota(p, "Escrita en el iPad"); await m.getByText("Escrita en el iPad").waitFor();
  console.log("2. Lo de la Mac aparece en el iPad, y lo del iPad en la ventana abierta de la Mac");

  await p.evaluate(() => { location.hash = "/ajustes"; }); await p.getByText("Lista para usar sin internet").waitFor({ timeout: 60_000 });
  if (fotos) { await p.screenshot({ path: path.join(fotos, "ipad-ajustes.png") }); await m.evaluate(() => { location.hash = "/ajustes"; }); await m.getByRole("heading", { name: "iPad y iPhone" }).waitFor(); await m.screenshot({ path: path.join(fotos, "mac-ajustes.png") }); await ficha(m); }
  await ipad.close(); red = false; ipad = await abreIpad(); p = await ipad.newPage();
  await p.goto(url); await p.waitForSelector("main h1"); await ficha(p); await p.getByText("Escrita en la Mac").waitFor();
  await nota(p, "Sin internet"); await nota(m, "Mientras tanto en la Mac");
  await p.getByText("por copiar a la Mac").waitFor({ timeout: 30_000 });
  if (fotos) await p.getByText("por copiar a la Mac").screenshot({ path: path.join(fotos, "ipad-aviso.png") });
  // Fichas que nunca abrió: tienen que estar guardadas
  for (const id of ["estratos", "rao-scott"]) { await p.evaluate((x) => { location.hash = `/ficha/${x}`; }, id); await p.waitForFunction(() => document.querySelectorAll("#s-problemas .pro > li").length > 0); }
  console.log("3. Cerrado y abierto sin conexión: la app, las fichas y el avance están, y avisa lo que falta copiar");

  await ipad.close(); ipad = await abreIpad(); p = await ipad.newPage(); await p.goto(url); await p.waitForSelector("main h1");
  red = true; pierde = 1; await vuelve(p);
  await hasta(() => lineas().some((e) => e.texto === "Sin internet"), "llega a la carpeta");
  await vuelve(p); await ficha(p); await p.getByText("Mientras tanto en la Mac").waitFor(); await m.getByText("Sin internet").waitFor();
  console.log("4. Al volver se juntan los dos, aunque la primera respuesta se pierda en el camino");

  await mac.close(); await nota(p, "Con Alejandría cerrada en la Mac"); await p.getByText("Alejandría está cerrada en la Mac").waitFor();
  [mac, m] = await abreMac(); await hasta(() => fetch(`http://127.0.0.1:${PUERTO}/`).then(() => true, () => false), "el servidor vuelve"); await vuelve(p);
  await hasta(() => lineas().some((e) => e.texto === "Con Alejandría cerrada en la Mac"), "se copia al volver");
  await ficha(m); await m.getByText("Con Alejandría cerrada en la Mac").waitFor();
  console.log("5. Con la app cerrada en la Mac el iPad espera, y copia cuando se abre");

  await p.evaluate(async () => { await new Promise((r) => { const q = indexedDB.deleteDatabase("alejandria"); q.onsuccess = q.onerror = q.onblocked = r; }); });
  await ipad.close(); ipad = await abreIpad(); p = await ipad.newPage(); await p.goto(url); await ficha(p);
  await p.getByText("Escrita en el iPad").waitFor(); await p.getByText("Mientras tanto en la Mac").waitFor();
  console.log("6. Si Safari borra lo guardado, el avance vuelve desde la Mac");

  const sw = "dist/sw.js", antes = fs.readFileSync(sw, "utf8");
  try {
    fs.writeFileSync(sw, antes.replace(/alejandria-\w+/, "alejandria-otra"));
    await vuelve(p); await p.getByText("Hay una versión nueva").waitFor({ timeout: 30_000 });
    await Promise.all([p.waitForEvent("load"), p.getByRole("button", { name: "Actualizar" }).click()]);
    await p.getByText("Escrita en el iPad").waitFor();
    assert.deepEqual(await p.evaluate(() => caches.keys()), ["alejandria-otra"]);
  } finally { fs.writeFileSync(sw, antes); }
  console.log("7. Una versión nueva se ofrece, se instala con un toque y no toca el avance");

  await m.evaluate(() => { location.hash = "/ajustes"; });
  await m.getByRole("heading", { name: "Primera copia" }).waitFor(); // el iPad de esta prueba entra por el navegador, sin ícono
  await new Promise((r) => { http.get({ host: "127.0.0.1", port: PUERTO, path: "/api/avance", headers: { Host: anfitrion, "Tailscale-User-Login": dueno, "X-Alejandria": "1", "X-Alejandria-Modo": "icono" } }, (x) => { x.resume(); x.on("end", r); }); });
  await m.getByText("Código para otro equipo").click(); await m.getByRole("button", { name: "Copiar la dirección" }).click(); await m.getByText("Copiado.").waitFor();

  const todas = lineas(), ids = new Set(todas.map((e) => e.id)), notas = todas.filter((e) => e.tipo === "nota").map((e) => e.texto).sort();
  assert.equal(ids.size, todas.length);
  assert.deepEqual(notas, ["Con Alejandría cerrada en la Mac", "Escrita en el iPad", "Escrita en la Mac", "Mientras tanto en la Mac", "Sin internet"].sort());
  assert.equal(new Set(todas.map((e) => e.aparato)).size, 2);
  assert.equal(await p.locator(".notas li").count(), 5);
  console.log(`8. ${todas.length} registros en la carpeta, de dos equipos, ninguno repetido ni perdido`);
} finally { await ipad.close().catch(() => {}); await mac.close().catch(() => {}); tailscale.close(); tailscale.closeAllConnections(); fs.rmSync(tmp, { recursive: true, force: true }); }
