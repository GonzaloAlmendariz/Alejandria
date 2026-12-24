import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const pide = createRequire(import.meta.url);
const ipad = pide("../electron/ipad.cjs"), { creaAlmacen } = pide("../electron/avance.cjs");
const acceso = { anfitrion: "mac.red-de-prueba.ts.net", dueno: "ana@ejemplo.com" };
const buenas = { host: acceso.anfitrion, "tailscale-user-login": acceso.dueno };

describe("quién entra desde la red privada", () => {
  it("solo la cuenta dueña, por la dirección de Tailscale", () => {
    expect(ipad.rechazo(buenas, acceso, false)).toBe("");
    for (const [x, porque] of [
      [{ "tailscale-user-login": undefined }, "sin cuenta"], [{ "tailscale-user-login": "otra@ejemplo.com" }, "otra cuenta de la red"],
      [{ "tailscale-funnel-request": "?1" }, "desde internet"], [{ host: "127.0.0.1:5311" }, "un programa de la Mac"], [{ host: "pagina-ajena.com" }, "un dominio que apunta aquí"],
    ] as const) expect(ipad.rechazo({ ...buenas, ...x }, acceso, false), porque).not.toBe("");
    expect(ipad.rechazo(buenas, undefined, false), "apagado").not.toBe("");
  });
  it("el avance además pide el encabezado propio y el mismo origen", () => {
    const api = { ...buenas, "x-alejandria": "1" };
    expect(ipad.rechazo(buenas, acceso, true)).not.toBe("");
    expect(ipad.rechazo({ ...api, origin: "https://ejemplo.com" }, acceso, true)).not.toBe("");
    expect(ipad.rechazo({ ...api, origin: `https://${acceso.anfitrion}` }, acceso, true)).toBe("");
  });
});

describe("el servidor", () => {
  let tmp = "", s: http.Server, puerto = 0;
  beforeAll(async () => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-ipad-"));
    fs.mkdirSync(path.join(tmp, "dist")); fs.writeFileSync(path.join(tmp, "dist/index.html"), "hola"); fs.writeFileSync(path.join(tmp, "secreto.txt"), "no");
    const almacen = creaAlmacen({ carpeta: path.join(tmp, "a") });
    s = ipad.creaServidor({ raiz: path.join(tmp, "dist"), almacen: () => almacen, acceso: () => acceso });
    await new Promise<void>((r) => s.listen(0, "127.0.0.1", r)); puerto = (s.address() as AddressInfo).port;
  });
  afterAll(() => { s.close(); fs.rmSync(tmp, { recursive: true, force: true }); });
  const va = (ruta: string, headers: object, cuerpo?: string) => new Promise<{ codigo: number; dice: string }>((listo, falla) => {
    const p = http.request({ host: "127.0.0.1", port: puerto, path: ruta, method: cuerpo ? "POST" : "GET", headers: headers as http.OutgoingHttpHeaders }, (r) => { let dice = ""; r.on("data", (t) => { dice += t; }); r.on("end", () => listo({ codigo: r.statusCode!, dice })); });
    p.on("error", falla); p.end(cuerpo);
  });
  const fetchCrudo = (ruta: string, headers: object) => new Promise<{ cabeceras: http.IncomingHttpHeaders; datos: Buffer }>((listo, falla) => {
    http.get({ host: "127.0.0.1", port: puerto, path: ruta, headers: headers as http.OutgoingHttpHeaders }, (r) => { const t: Buffer[] = []; r.on("data", (x) => t.push(x)); r.on("end", () => listo({ cabeceras: r.headers, datos: Buffer.concat(t) })); }).on("error", falla);
  });
  it("entrega la app y nada fuera de su carpeta", async () => {
    expect(await va("/", buenas)).toEqual({ codigo: 200, dice: "hola" });
    for (const r of ["/../secreto.txt", "/%2e%2e/secreto.txt", "/..%2fsecreto.txt", "/%"]) expect((await va(r, buenas)).dice, r).not.toBe("no");
    expect((await va("/", { host: acceso.anfitrion })).codigo).toBe(403);
  });
  it("comprime los textos si el equipo lo acepta, y al cambiar un archivo entrega el nuevo", async () => {
    const trae = () => fetchCrudo("/app.js", { ...buenas, "accept-encoding": "gzip, br" }), ruta = path.join(tmp, "dist/app.js"), texto = "const a = 1;\n".repeat(2000);
    fs.writeFileSync(ruta, texto); fs.writeFileSync(path.join(tmp, "dist/letra.woff2"), "letra");
    const r = await trae();
    expect(r.cabeceras["content-encoding"]).toBe("gzip"); expect(r.cabeceras["content-type"]).toContain("javascript"); expect(r.datos.length).toBeLessThan(texto.length / 5);
    expect(gunzipSync(r.datos).toString()).toBe(texto);
    fs.writeFileSync(ruta, "const b = 2;"); expect(gunzipSync((await trae()).datos).toString()).toBe("const b = 2;");
    expect((await fetchCrudo("/app.js", buenas)).datos.toString()).toBe("const b = 2;");
    expect((await fetchCrudo("/letra.woff2", { ...buenas, "accept-encoding": "gzip" })).cabeceras["content-encoding"]).toBeUndefined();
    expect((await va("/falta.js", { ...buenas, "accept-encoding": "gzip" })).codigo).toBe(404);
  });
  it("recibir dos veces lo mismo no lo duplica", async () => {
    const api = { ...buenas, "x-alejandria": "1" }, e = JSON.stringify([{ v: 1, id: "evento-000001", t: 1, aparato: "eq-ipad", tipo: "abrio", ficha: "error-estandar" }]);
    await va("/api/avance", api, e); expect((await va("/api/avance", api, e)).codigo).toBe(200);
    expect(JSON.parse((await va("/api/avance", api)).dice).eventos).toHaveLength(1);
    expect((await va("/api/avance", api, "[{}]")).codigo).toBe(400);
  });
});

describe("lo que dice Tailscale", () => {
  const estado = { BackendState: "Running", Self: { DNSName: "mac.red-de-prueba.ts.net.", UserID: 7 }, User: { 7: { LoginName: acceso.dueno } } };
  const nuestro = { Handlers: { "/": { Proxy: `http://127.0.0.1:${ipad.PUERTO}` } } }, ajeno = { Handlers: { "/": { Proxy: "http://127.0.0.1:3000" } } }, n = "mac.red-de-prueba.ts.net";
  it("saca el nombre y la cuenta, y explica lo que falta", () => {
    expect(ipad.identidad(estado)).toEqual({ nombre: n, dueno: acceso.dueno });
    expect(() => ipad.identidad({ ...estado, BackendState: "Stopped" })).toThrow("no conectado");
    expect(() => ipad.identidad({ ...estado, User: {} })).toThrow("persona");
  });
  it("no pisa la dirección de otra app y nota si está abierta a internet", () => {
    expect(ipad.puertos({}, n)).toEqual({ nuestro: undefined, libre: 443, publico: false });
    expect(ipad.puertos({ TCP: { 443: { HTTPS: true } }, Web: { [`${n}:443`]: ajeno } }, n)).toEqual({ nuestro: undefined, libre: 8443, publico: false });
    expect(ipad.puertos({ TCP: { 443: { HTTPS: true } }, Web: { [`${n}:443`]: nuestro }, AllowFunnel: { [`${n}:443`]: true } }, n)).toMatchObject({ nuestro: 443, publico: true });
  });
});
