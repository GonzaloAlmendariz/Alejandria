"use strict";

/* Alejandría en el iPad, por la red privada de Tailscale.
 *
 * El servidor solo escucha en esta Mac (127.0.0.1). Tailscale Serve lo muestra
 * con https a los aparatos de la red privada y dice en un encabezado de quién es
 * cada pedido; aquí se atiende solo a la cuenta dueña de la Mac. Nunca se usa
 * Funnel, que es lo que abriría la app a internet. */

const { execFile, spawn } = require("node:child_process");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const zlib = require("node:zlib");

const PUERTO = 5311;
const PUERTOS_HTTPS = [443, 8443, 10443];
const MAX_CUERPO = 20_000_000;
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8" };

// Las letras woff2 y las imágenes png ya vienen comprimidas.
const COMPRIME = new Set([".html", ".js", ".css", ".svg", ".json", ".webmanifest", ".ttf", ".woff"]);

/** Lee un archivo y lo comprime una sola vez: la app entera baja al iPad en la quinta parte de los datos. */
function lector() {
  const hechos = new Map();
  return async (archivo, acepta) => {
    if (!COMPRIME.has(path.extname(archivo)) || !/\bgzip\b/.test(acepta ?? "")) return { datos: await fs.promises.readFile(archivo) };
    const { mtimeMs, size } = await fs.promises.stat(archivo), marca = `${mtimeMs} ${size}`;
    let hecho = hechos.get(archivo);
    if (hecho?.marca !== marca) {
      const datos = fs.promises.readFile(archivo).then((d) => new Promise((listo, falla) => zlib.gzip(d, (e, x) => (e ? falla(e) : listo(x)))));
      hechos.set(archivo, hecho = { marca, datos });
      datos.catch(() => hechos.delete(archivo));
    }
    return { datos: await hecho.datos, comprimido: true };
  };
}

/** Por qué no se atiende un pedido, o "" si se atiende. `acceso` es { anfitrion, dueno }. */
function rechazo(cabeceras, acceso, esApi) {
  if (!acceso?.anfitrion || !acceso.dueno) return "El acceso del iPad está apagado.";
  // El nombre exacto del sitio corta a una página ajena que apunte su dominio a esta máquina.
  if ((cabeceras.host ?? "").toLowerCase() !== acceso.anfitrion.toLowerCase()) return "Esta dirección no es la de Alejandría.";
  if (cabeceras["tailscale-funnel-request"]) return "Alejandría no se abre desde internet.";
  if ((cabeceras["tailscale-user-login"] ?? "").toLowerCase() !== acceso.dueno.toLowerCase()) return "Esta cuenta de Tailscale no es la de la Mac.";
  if (esApi && (cabeceras["x-alejandria"] !== "1" || (cabeceras.origin && cabeceras.origin.toLowerCase() !== `https://${acceso.anfitrion}`.toLowerCase()))) return "El pedido no viene de Alejandría.";
  return "";
}

function creaServidor({ raiz, almacen, acceso, alGuardar = () => {}, alEntrar = () => {} }) {
  const base = path.resolve(raiz), lee = lector();
  return http.createServer((pedido, respuesta) => {
    const manda = (codigo, cuerpo, tipo, extra = {}) => {
      respuesta.writeHead(codigo, { "Content-Type": tipo, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "no-referrer", ...extra });
      respuesta.end(pedido.method === "HEAD" ? undefined : cuerpo);
    };
    const contesta = (codigo, datos) => manda(codigo, JSON.stringify(datos), TIPOS[".json"]);
    let ruta;
    try { ruta = decodeURIComponent(new URL(pedido.url, "http://local").pathname); } catch { return contesta(400, { ok: false, mensaje: "Dirección inválida." }); }
    const esApi = ruta === "/api/avance", no = rechazo(pedido.headers, acceso(), esApi);
    if (no) return contesta(403, { ok: false, mensaje: no });

    if (esApi) {
      alEntrar({ version: String(pedido.headers["x-alejandria-version"] ?? "").slice(0, 40), icono: pedido.headers["x-alejandria-modo"] === "icono" });
      const intenta = async (f) => { try { contesta(200, { ok: true, ...(await f()) }); } catch (e) { contesta(400, { ok: false, mensaje: e.message }); } };
      if (pedido.method === "GET") return intenta(() => almacen().leer());
      if (pedido.method !== "POST") return contesta(405, { ok: false, mensaje: "Operación no permitida." });
      const trozos = [];
      let largo = 0;
      pedido.on("data", (t) => { largo += t.length; if (largo > MAX_CUERPO) pedido.destroy(); else trozos.push(t); });
      pedido.on("end", () => intenta(async () => { const r = await almacen().guardar(JSON.parse(Buffer.concat(trozos).toString("utf8"))); alGuardar(); return r; }));
      return undefined;
    }

    if (pedido.method !== "GET" && pedido.method !== "HEAD") return contesta(405, { ok: false, mensaje: "Operación no permitida." });
    const archivo = path.resolve(base, `.${ruta === "/" ? "/index.html" : ruta}`);
    if (!archivo.startsWith(base + path.sep)) return contesta(404, { ok: false, mensaje: "No existe." });
    lee(archivo, pedido.headers["accept-encoding"]).then(
      ({ datos, comprimido }) => manda(200, datos, TIPOS[path.extname(archivo)] ?? "application/octet-stream", { "Cache-Control": "no-cache", Vary: "Accept-Encoding", "Content-Length": datos.length, ...(comprimido ? { "Content-Encoding": "gzip" } : {}) }),
      () => contesta(404, { ok: false, mensaje: "No existe." }),
    );
    return undefined;
  });
}

const PROGRAMAS = ["/Applications/Tailscale.app/Contents/MacOS/Tailscale", "/opt/homebrew/bin/tailscale", "/usr/local/bin/tailscale"];
// La variable es solo para las pruebas.
const buscaPrograma = (existe = fs.existsSync) => [process.env.ALEJANDRIA_TAILSCALE, ...PROGRAMAS].find((p) => p && existe(p)) ?? "";
// Sin esta variable, el programa de la Mac abre su ventana en vez de contestar.
const entorno = () => ({ ...process.env, TAILSCALE_BE_CLI: "1" });

function pregunta(programa, args) {
  return new Promise((listo, falla) => execFile(programa, args, { env: entorno(), timeout: 15_000, maxBuffer: 20_000_000 }, (e, salida, error) => {
    if (e) return falla(new Error(/not running|failed to connect|is stopped/i.test(error) ? "Tailscale no está abierto en esta Mac. Ábrelo y vuelve a esta pantalla." : (error || e.message).trim()));
    try { return listo(JSON.parse(salida || "{}")); } catch { return falla(new Error("Tailscale dio una respuesta que la app no reconoce.")); }
  }));
}

/** De `tailscale status --json`: el nombre de la Mac en la red y la cuenta dueña. */
function identidad(estado) {
  if (estado?.BackendState !== "Running") throw new Error("Tailscale está instalado, pero no conectado. Ábrelo y entra con tu cuenta.");
  const nombre = (estado.Self?.DNSName ?? "").replace(/\.$/, ""), dueno = estado.User?.[estado.Self?.UserID]?.LoginName ?? "";
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.ts\.net$/i.test(nombre)) throw new Error("La Mac no tiene nombre en tu red. Activa MagicDNS en la página DNS de Tailscale.");
  if (!dueno || dueno === "tagged-devices") throw new Error("Esta Mac no está a nombre de una persona en Tailscale. Entra con tu cuenta.");
  return { nombre, dueno };
}

/** De `tailscale status --json`: si hay un iPad o un iPhone de la misma cuenta en la red, aunque ahora esté desconectado. */
const hayIpad = (estado) => Object.values(estado?.Peer ?? {}).some((p) => p?.OS === "iOS" && p.UserID === estado.Self?.UserID);

/** Lo que Ajustes necesita para decir qué paso toca, sin cambiar nada en Tailscale. */
async function mira(programa) {
  const estado = await pregunta(programa, ["status", "--json"]);
  try { identidad(estado); return { conectado: true, motivo: "", ipadEnRed: hayIpad(estado) }; } catch (e) { return { conectado: false, motivo: e.message, ipadEnRed: hayIpad(estado) }; }
}

const destino = `http://127.0.0.1:${PUERTO}`;
const sitio = (nombre, puerto) => (puerto === 443 ? nombre : `${nombre}:${puerto}`);

/** De `tailscale serve status --json`: el puerto que ya es de Alejandría y el primero libre. No se toca lo que use otra app. */
function puertos(config, nombre) {
  const web = config?.Web ?? {}, tcp = config?.TCP ?? {};
  const nuestro = PUERTOS_HTTPS.find((p) => web[`${nombre}:${p}`]?.Handlers?.["/"]?.Proxy === destino);
  const libre = PUERTOS_HTTPS.find((p) => !tcp[p] && !web[`${nombre}:${p}`]);
  return { nuestro, libre, publico: Boolean(nuestro && config?.AllowFunnel?.[`${nombre}:${nuestro}`]) };
}

async function revisa(programa) {
  const { nombre, dueno } = identidad(await pregunta(programa, ["status", "--json"]));
  const p = puertos(await pregunta(programa, ["serve", "status", "--json"]), nombre);
  if (p.publico) throw new Error("Esa dirección está abierta a internet con Tailscale Funnel. Apaga Funnel antes de seguir.");
  return { nombre, dueno, ...p };
}

/** Pide a Tailscale que muestre el servidor. Si falta un permiso, `alPermiso` recibe la página donde se da. */
async function publica(programa, alPermiso = () => {}) {
  const antes = await revisa(programa);
  if (!antes.nuestro) {
    if (!antes.libre) throw new Error("Otras apps ya usan las direcciones de Tailscale de esta Mac.");
    await new Promise((listo, falla) => {
      const p = spawn(programa, ["serve", "--bg", "--yes", `--https=${antes.libre}`, destino], { env: entorno(), stdio: ["ignore", "pipe", "pipe"] });
      let dicho = "", avisado = false;
      const reloj = setTimeout(() => p.kill(), 300_000);
      const oye = (t) => {
        dicho += t;
        const url = dicho.match(/https:\/\/login\.tailscale\.com\/\S+(?=\s)/)?.[0];
        if (url && !avisado) { avisado = true; alPermiso(url); }
      };
      p.stdout.on("data", oye); p.stderr.on("data", oye);
      p.on("error", (e) => { clearTimeout(reloj); falla(e); });
      p.on("close", (codigo) => { clearTimeout(reloj); if (codigo && !avisado) falla(new Error(dicho.trim() || "Tailscale no pudo mostrar Alejandría.")); else listo(); });
    });
  }
  const r = await revisa(programa);
  if (!r.nuestro) throw new Error("Falta dar el permiso en la página de Tailscale. Dalo y vuelve a activar.");
  return { anfitrion: sitio(r.nombre, r.nuestro), dueno: r.dueno };
}

async function retira(programa) {
  const r = await revisa(programa);
  if (r.nuestro) await new Promise((listo, falla) => execFile(programa, ["serve", `--https=${r.nuestro}`, "off"], { env: entorno(), timeout: 15_000 }, (e, _s, error) => (e ? falla(new Error((error || e.message).trim())) : listo())));
}

module.exports = { PUERTO, TIPOS, buscaPrograma, creaServidor, hayIpad, identidad, mira, puertos, publica, rechazo, retira, revisa, sitio };
