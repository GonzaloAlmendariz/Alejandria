"use strict";

const { app, BrowserWindow, Menu, dialog, ipcMain, protocol, session, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const politica = require("./politica.cjs");
const { carpetaSugerida, creaAlmacen } = require("./avance.cjs");

const { ESQUEMA, ANFITRION } = politica;
const DEV = politica.servidorDev(process.env, app.isPackaged);
const HUMO = politica.humo(process.env, app.isPackaged);
const DATOS = politica.datosDePrueba(process.env, app.isPackaged);
if (DATOS) app.setPath("userData", DATOS);

// El nombre lleva tilde y Electron lo pone en el User-Agent; con una letra que no es ASCII, el protocolo propio falla.
app.userAgentFallback = app.userAgentFallback.replaceAll(/[^\x20-\x7e]+/g, "i");

protocol.registerSchemesAsPrivileged([{ scheme: ESQUEMA, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: false } }]);

const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".json": "application/json; charset=utf-8" };
let ventana = null;
let almacen = null;
const confiable = (url) => politica.esConfiable(url, DEV);

function rutaDe(url) {
  const u = new URL(url);
  if (u.protocol !== `${ESQUEMA}:` || u.host !== ANFITRION) return null;
  let pedido;
  try { pedido = decodeURIComponent(u.pathname === "/" ? "/index.html" : u.pathname); } catch { return null; }
  const raiz = path.join(app.getAppPath(), "dist");
  const ruta = path.resolve(raiz, `.${pedido}`);
  return ruta.startsWith(raiz + path.sep) ? ruta : null;
}

const rutaAjustes = () => path.join(app.getPath("userData"), "ajustes.json");

function abreAlmacen() {
  let carpeta = politica.carpetaDePrueba(process.env, app.isPackaged);
  if (!carpeta) {
    try { carpeta = JSON.parse(fs.readFileSync(rutaAjustes(), "utf8")).carpeta; } catch { /* todavía no hay ajustes */ }
  }
  almacen = creaAlmacen({ carpeta: carpeta || carpetaSugerida(), espejo: path.join(app.getPath("userData"), "avance") });
}

function puente(canal, accion) {
  ipcMain.handle(canal, async (evento, dato) => {
    if (!confiable(evento.senderFrame?.url ?? "")) return { ok: false, mensaje: "La ventana no está autorizada." };
    try { return { ok: true, ...(await accion(dato)) }; } catch (e) { return { ok: false, mensaje: e instanceof Error ? e.message : String(e) }; }
  });
}

function instalaPuentes() {
  puente("avance:leer", () => almacen.leer());
  puente("avance:guardar", (eventos) => almacen.guardar(eventos));
  puente("avance:mostrar", () => { fs.mkdirSync(almacen.carpeta, { recursive: true }); void shell.openPath(almacen.carpeta); return {}; });
  puente("avance:elegir", async () => {
    const r = await dialog.showOpenDialog(ventana, { title: "Carpeta del avance", buttonLabel: "Guardar aquí", properties: ["openDirectory", "createDirectory"] });
    if (r.canceled || !r.filePaths[0]) return almacen.leer();
    const leido = almacen.mudar(r.filePaths[0]);
    fs.writeFileSync(rutaAjustes(), JSON.stringify({ carpeta: r.filePaths[0] }, null, 2));
    return leido;
  });
}

function afuera(url) {
  try { if (new URL(url).protocol === "https:") void shell.openExternal(url); } catch { /* dirección inválida */ }
}

function menu() {
  const mac = process.platform === "darwin";
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{ label: app.name, submenu: [{ role: "about", label: "Acerca de Alejandría" }, { type: "separator" }, { role: "hide", label: "Ocultar Alejandría" }, { role: "hideOthers", label: "Ocultar las demás" }, { role: "unhide", label: "Mostrar todo" }, { type: "separator" }, { role: "quit", label: "Salir de Alejandría" }] }] : []),
    { label: "Editar", submenu: [{ role: "undo", label: "Deshacer" }, { role: "redo", label: "Rehacer" }, { type: "separator" }, { role: "cut", label: "Cortar" }, { role: "copy", label: "Copiar" }, { role: "paste", label: "Pegar" }, { role: "selectAll", label: "Seleccionar todo" }] },
    { label: "Ver", submenu: [{ role: "reload", label: "Volver a cargar" }, { type: "separator" }, { role: "resetZoom", label: "Tamaño normal" }, { role: "zoomIn", label: "Acercar" }, { role: "zoomOut", label: "Alejar" }, { type: "separator" }, { role: "togglefullscreen", label: "Pantalla completa" }] },
    { label: "Ventana", submenu: [{ role: "minimize", label: "Minimizar" }, mac ? { role: "front", label: "Traer al frente" } : { role: "close", label: "Cerrar" }] },
  ]));
}

function terminaHumo(datos, codigo) {
  console.log(`${codigo ? "ALEJANDRIA_HUMO_ERROR" : "ALEJANDRIA_HUMO"} ${JSON.stringify(datos)}`);
  app.exit(codigo);
}

async function pruebaDeHumo(win) {
  let r = null;
  for (let i = 0; i < 100; i += 1) {
    r = await win.webContents.executeJavaScript(`(async()=>({titulo:document.title,montada:Boolean(document.querySelector('#raiz')?.children.length),puente:window.alejandriaEscritorio?.escritorio===true,protocolo:location.protocol,letras:document.body.innerText.length,avance:(await window.alejandriaEscritorio?.leer())?.ok===true}))()`);
    if (r.montada && r.letras > 200) break;
    await new Promise((s) => setTimeout(s, 100));
  }
  const bien = r.titulo.includes("Alejandría") && r.montada && r.puente && r.letras > 200 && r.avance && r.protocolo === `${ESQUEMA}:`;
  terminaHumo(r, bien ? 0 : 1);
}

async function abreVentana() {
  const win = new BrowserWindow({
    title: "Alejandría", width: 1440, height: 932, minWidth: 380, minHeight: 600, show: false, backgroundColor: "#ffffff",
    webPreferences: { preload: path.join(__dirname, "preload.cjs"), contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true, spellcheck: false },
  });
  ventana = win;
  win.once("ready-to-show", () => { if (!HUMO) win.show(); });
  win.on("closed", () => { if (ventana === win) ventana = null; });
  win.webContents.setWindowOpenHandler(({ url }) => { afuera(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (evento, url) => { if (!confiable(url)) { evento.preventDefault(); afuera(url); } });
  if (HUMO) {
    win.webContents.on("did-fail-load", (_e, codigo, detalle) => terminaHumo({ codigo, detalle }, 1));
    win.webContents.on("did-finish-load", () => pruebaDeHumo(win).catch((e) => terminaHumo({ mensaje: String(e) }, 1)));
  }
  await win.loadURL(DEV || `${ESQUEMA}://${ANFITRION}/index.html`);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", () => { if (ventana) { if (ventana.isMinimized()) ventana.restore(); ventana.focus(); } });
  app.whenReady().then(async () => {
    if (!app.isPackaged && process.platform === "darwin") app.dock?.setIcon(path.join(__dirname, "assets", "Alejandria-1024.png"));
    session.defaultSession.setPermissionRequestHandler((_w, _p, responde) => responde(false));
    abreAlmacen();
    instalaPuentes();
    menu();
    if (!DEV) protocol.handle(ESQUEMA, async (pedido) => {
      const ruta = rutaDe(pedido.url);
      if (!ruta) return new Response("No existe", { status: 404 });
      try { return new Response(await fs.promises.readFile(ruta), { headers: { "Content-Type": TIPOS[path.extname(ruta)] ?? "application/octet-stream" } }); } catch { return new Response("No existe", { status: 404 }); }
    });
    await abreVentana();
    app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) void abreVentana(); });
  }).catch((e) => { console.error(e); if (HUMO) terminaHumo({ mensaje: String(e) }, 1); else app.quit(); });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
}
