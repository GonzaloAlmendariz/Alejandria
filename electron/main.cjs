"use strict";

const { spawn } = require("node:child_process");
const { app, BrowserWindow, Menu, dialog, globalShortcut, ipcMain, protocol, screen, session, shell, utilityProcess } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const politica = require("./politica.cjs");
const { carpetaSugerida } = require("./avance.cjs");
const { creaDoble } = require("./doble.cjs");
const ipad = require("./ipad.cjs");
const { creaConsulta } = require("./consulta.cjs");
const { creaInicio } = require("./inicio.cjs");
const { MINIMO, lugarDeVentana, mitadDerecha } = require("./ventana.cjs");

const { ESQUEMA, ANFITRION } = politica;
const DEV = politica.servidorDev(process.env, app.isPackaged);
const HUMO = politica.humo(process.env, app.isPackaged);
const DATOS = politica.datosDePrueba(process.env, app.isPackaged);
if (DATOS) app.setPath("userData", DATOS);

// El nombre lleva tilde y Electron lo pone en el User-Agent; con una letra que no es ASCII, el protocolo propio falla.
app.userAgentFallback = app.userAgentFallback.replaceAll(/[^\x20-\x7e]+/g, "i");

protocol.registerSchemesAsPrivileged([{ scheme: ESQUEMA, privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: false } }]);

const { TIPOS } = ipad;
let ventana = null;
/** Fichas abiertas en otra ventana. La principal manda en el menú, salvo que una de estas esté al frente. */
const otras = new Map();
const alFrente = () => [...otras.values()].find((w) => w.isFocused()) ?? ventana;
const avisaCambio = (menos) => { for (const w of [ventana, ...otras.values()]) if (w && w.webContents !== menos) w.webContents.send("avance:cambio"); };
let almacen = null;
const inicio = creaInicio({ casa: app.getPath("home") });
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
const anteriores = () => `${rutaAjustes()}.anterior`;
function ajustes() {
  for (const r of [rutaAjustes(), anteriores()]) { try { return JSON.parse(fs.readFileSync(r, "utf8")); } catch { /* no hay, o quedó a medias: se prueba con el anterior */ } }
  return {};
}
/** Escribe aparte y cambia el nombre al final: un corte de luz no deja el archivo a medias. */
function ajusta(cambio) {
  const texto = JSON.stringify({ ...ajustes(), ...cambio }, null, 2), nuevo = `${rutaAjustes()}.nuevo`;
  for (const destino of [anteriores(), rutaAjustes()]) {
    const fd = fs.openSync(nuevo, "w");
    try { fs.writeFileSync(fd, texto); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    fs.renameSync(nuevo, destino);
  }
}

function abreAlmacen() {
  const carpeta = politica.carpetaDePrueba(process.env, app.isPackaged) || ajustes().carpeta;
  almacen = creaDoble({
    carpeta: carpeta || carpetaSugerida(),
    espejo: path.join(app.getPath("userData"), "avance"),
    lanza(alContestar, alMorir) {
      const p = utilityProcess.fork(path.join(__dirname, "carpeta-aparte.cjs"), [], { serviceName: "Alejandría: carpeta del avance" });
      let vivo = true;
      p.on("message", alContestar);
      p.on("exit", () => { if (vivo) alMorir(); });
      return { manda: (x) => p.postMessage(x), mata: () => { vivo = false; p.kill(); } };
    },
    alCambiar: () => avisaCambio(),
  });
  app.on("will-quit", () => almacen.cierra());
}

/* El iPad: un servidor que solo oye en esta Mac y Tailscale delante. */
let servidor = null;
let activando = "";
let problemaIpad = "";
let vistoIpad = null;
/** Cuándo entró el iPad por última vez. Se escribe una vez por minuto como mucho, o si cambia la versión o la forma de abrirla. */
function anotaIpad(datos) {
  const antes = vistoIpad ?? ajustes().ipadVisto;
  // Haber entrado una vez desde el ícono basta para dar por hecho ese paso, aunque después se abra en Safari.
  datos = { ...datos, icono: datos.icono || Boolean(antes?.icono) };
  vistoIpad = { ...datos, t: Date.now() };
  if (antes && vistoIpad.t - antes.t < 60_000 && antes.version === datos.version && antes.icono === datos.icono) { vistoIpad.guardado = antes.guardado; if (vistoIpad.t - (antes.guardado ?? 0) < 60_000) return; }
  vistoIpad.guardado = vistoIpad.t;
  try { ajusta({ ipadVisto: vistoIpad }); } catch { /* solo se muestra en Ajustes: no detiene la copia */ }
}
const direccionAnterior = () => { const { ipad: a, ipadAnterior: b } = ajustes(); return a && b && b !== a.anfitrion ? `https://${b}/` : ""; };
const estadoIpad = () => ({ hay: Boolean(ipad.buscaPrograma()), activo: Boolean(ajustes().ipad && servidor), activando, direccion: ajustes().ipad ? `https://${ajustes().ipad.anfitrion}/` : "", anterior: direccionAnterior(), dueno: ajustes().ipad?.dueno ?? "", problema: problemaIpad, visto: vistoIpad ?? ajustes().ipadVisto ?? null, inicio: inicio.estado() });

/** En la versión de desarrollo la ventana usa Vite, así que lo que recibe el iPad se construye aparte. */
function construyeParaIpad() {
  const raiz = app.getAppPath();
  if (!DEV) return Promise.resolve(path.join(raiz, "dist"));
  const sale = path.join(raiz, ".ipad");
  return new Promise((listo, falla) => {
    const p = spawn(process.execPath, [path.join(raiz, "node_modules/vite/bin/vite.js"), "build", "--outDir", sale, "--emptyOutDir"], { cwd: raiz, env: { ...process.env, ELECTRON_RUN_AS_NODE: "1" }, stdio: ["ignore", "ignore", "inherit"] });
    p.on("error", falla);
    p.on("exit", (codigo) => (codigo ? falla(new Error("No se pudo preparar la versión del iPad.")) : listo(sale)));
  });
}

async function enciendeIpad() {
  if (servidor) return;
  const raiz = await construyeParaIpad();
  const s = ipad.creaServidor({ raiz, almacen: () => almacen, acceso: () => ajustes().ipad, alGuardar: () => avisaCambio(), alEntrar: anotaIpad });
  await new Promise((listo, falla) => {
    s.once("error", (e) => falla(e.code === "EADDRINUSE" ? new Error(`Otro programa usa el puerto ${ipad.PUERTO} de esta Mac.`) : e));
    s.listen(ipad.PUERTO, "127.0.0.1", listo);
  });
  servidor = s;
}
function apagaServidor() { servidor?.close(); servidor?.closeAllConnections(); servidor = null; }

/** Al abrir la app: enciende lo que ya estaba activado y avisa si Tailscale cambió por su cuenta. */
async function retomaIpad() {
  const acceso = ajustes().ipad;
  if (!acceso) return;
  try {
    await enciendeIpad();
    const programa = ipad.buscaPrograma();
    if (!programa) throw new Error("Tailscale ya no está instalado en esta Mac.");
    const r = await ipad.revisa(programa);
    if (!r.nuestro || ipad.sitio(r.nombre, r.nuestro) !== acceso.anfitrion || r.dueno !== acceso.dueno) throw new Error("La dirección cambió en Tailscale. Vuelve a activar el acceso.");
    problemaIpad = "";
  } catch (e) { problemaIpad = e.message; }
}

function puente(canal, accion) {
  ipcMain.handle(canal, async (evento, dato) => {
    if (!confiable(evento.senderFrame?.url ?? "")) return { ok: false, mensaje: "La ventana no está autorizada." };
    try { return { ok: true, ...(await accion(dato, evento)) }; } catch (e) { return { ok: false, mensaje: e instanceof Error ? e.message : String(e) }; }
  });
}

function instalaPuentes() {
  puente("avance:leer", () => almacen.leer());
  puente("avance:guardar", async (eventos, evento) => {
    const r = await almacen.guardar(eventos);
    avisaCambio(evento.sender);
    return r;
  });
  puente("ventana:otra", async (id) => { await abreOtra(String(id ?? "")); return {}; });
  puente("consulta:estado", () => consulta.estado());
  puente("consulta:pon", (atajo) => { consulta.pon(String(atajo ?? "")); return consulta.estado(); });
  puente("consulta:cierra", () => { consulta.oculta(); return {}; });
  puente("consulta:ir", async (pedido) => {
    if (!/^\/[a-z]+(\/[a-z0-9-]+)*$/.test(pedido?.ruta ?? "")) throw new Error("Esa pantalla no existe.");
    consulta.oculta();
    await muestraVentana();
    if (pedido.cuenta) ventana?.webContents.send("menu", `llena:${JSON.stringify(pedido.cuenta)}`);
    ventana?.webContents.send("menu", `ir:${pedido.ruta}`);
    return {};
  });
  puente("avance:mostrar", async () => { await fs.promises.mkdir(almacen.carpeta, { recursive: true }); void shell.openPath(almacen.carpeta); return {}; });
  puente("avance:elegir", async () => {
    const r = await dialog.showOpenDialog(ventana, { title: "Carpeta del avance", buttonLabel: "Guardar aquí", properties: ["openDirectory", "createDirectory"] });
    if (r.canceled || !r.filePaths[0]) return almacen.leer();
    const leido = await almacen.mudar(r.filePaths[0]);
    ajusta({ carpeta: r.filePaths[0] });
    return leido;
  });
  // Al abrir Ajustes se revisa otra vez: el problema de antes pudo arreglarse fuera de la app.
  puente("ipad:estado", async () => {
    if (problemaIpad && ajustes().ipad && !activando) await retomaIpad();
    const programa = ipad.buscaPrograma();
    const red = programa ? await ipad.mira(programa).catch((e) => ({ conectado: false, motivo: e.message, ipadEnRed: false })) : {};
    return { ...estadoIpad(), ...red };
  });
  puente("ipad:inicio", (si) => { inicio.pon(si === true); return estadoIpad(); });
  puente("ipad:tailscale", async () => { const no = await shell.openPath("/Applications/Tailscale.app"); if (no) throw new Error("No se encontró la app de Tailscale en Aplicaciones. Ábrela desde donde la instalaste."); return {}; });
  puente("ipad:activar", async () => {
    if (activando) return estadoIpad();
    const programa = ipad.buscaPrograma();
    if (!programa) throw new Error("Falta instalar Tailscale en esta Mac.");
    activando = "conectando";
    problemaIpad = "";
    try {
      await enciendeIpad();
      const acceso = await ipad.publica(programa, (url) => { activando = "permiso"; afuera(url); });
      // Para el iPad, otra dirección es otra app y vacía. Lo que no se copió sigue en la anterior.
      const antes = ajustes().ipadUltimo ?? ajustes().ipad?.anfitrion;
      if (antes && antes !== acceso.anfitrion) vistoIpad = null; // la app de la dirección nueva todavía no ha entrado
      ajusta({ ipad: acceso, ipadUltimo: acceso.anfitrion, ...(antes && antes !== acceso.anfitrion ? { ipadAnterior: antes, ipadVisto: null } : {}) });
      problemaIpad = "";
    } catch (e) { problemaIpad = e.message; if (!ajustes().ipad) apagaServidor(); throw e; } finally { activando = ""; }
    return estadoIpad();
  });
  puente("ipad:apagar", async () => {
    ajusta({ ipad: null }); // primero se cierra la puerta; después se le avisa a Tailscale
    apagaServidor();
    problemaIpad = "";
    const programa = ipad.buscaPrograma();
    if (programa) await ipad.retira(programa).catch(() => { /* sin servidor detrás, la dirección ya no abre nada */ });
    return estadoIpad();
  });
}

function afuera(url) {
  try { if (new URL(url).protocol === "https:") void shell.openExternal(url); } catch { /* dirección inválida */ }
}

const SEGURA = { preload: path.join(__dirname, "preload.cjs"), contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true, spellcheck: false };
/** Lo que vale para toda ventana de la app: los enlaces de afuera se abren en el navegador. */
function cuida(win) {
  win.webContents.setWindowOpenHandler(({ url }) => { afuera(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (evento, url) => { if (!confiable(url)) { evento.preventDefault(); afuera(url); } });
}

const consulta = creaConsulta({
  atajos: globalShortcut, lee: () => ajustes().atajo ?? "", guarda: (atajo) => ajusta({ atajo }),
  donde: () => screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).workArea,
  abre(tamano) {
    // En la Mac, un panel recibe el teclado sin traer al frente la ventana principal, y al ocultarse el otro programa sigue como estaba.
    const win = new BrowserWindow({ ...tamano, title: "Consulta de Alejandría", show: false, frame: false, resizable: false, skipTaskbar: true, alwaysOnTop: true, fullscreenable: false, ...(process.platform === "darwin" ? { type: "panel" } : {}), webPreferences: SEGURA });
    if (process.platform === "darwin") win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true });
    cuida(win);
    win.carga = () => win.loadURL(`${DEV ? `${DEV}/` : `${ESQUEMA}://${ANFITRION}/index.html`}?consulta`);
    return win;
  },
});

/** La ventana que hay, o una nueva si se cerró. */
async function muestraVentana() {
  if (!ventana) return abreVentana();
  if (ventana.isMinimized()) ventana.restore();
  ventana.focus();
}

/** Los menús hacen lo mismo que los botones de la pantalla: la acción la cumple la ventana. */
const pide = (accion) => async () => { if (alFrente() === ventana) await muestraVentana(); alFrente()?.webContents.send("menu", accion); };
const va = (label, ruta, n) => ({ label, accelerator: `CmdOrCtrl+${n}`, click: pide(`ir:${ruta}`) });

function actualizaMenu() {
  const m = Menu.getApplicationMenu(), h = alFrente()?.webContents.navigationHistory;
  if (!m) return;
  m.getMenuItemById("atras").enabled = Boolean(h?.canGoBack());
  m.getMenuItemById("adelante").enabled = Boolean(h?.canGoForward());
  m.getMenuItemById("imprimir").enabled = Boolean(alFrente());
}

function menu() {
  const mac = process.platform === "darwin", ajustesDelMenu = { label: "Ajustes", accelerator: "CmdOrCtrl+,", click: pide("ir:/ajustes") };
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{ label: app.name, submenu: [{ role: "about", label: "Acerca de Alejandría" }, { type: "separator" }, ajustesDelMenu, { type: "separator" }, { role: "hide", label: "Ocultar Alejandría" }, { role: "hideOthers", label: "Ocultar las demás" }, { role: "unhide", label: "Mostrar todo" }, { type: "separator" }, { role: "quit", label: "Salir de Alejandría" }] }] : []),
    { label: "Archivo", submenu: [{ id: "imprimir", label: "Imprimir", accelerator: "CmdOrCtrl+P", click: pide("imprimir") }, ...(mac ? [] : [{ type: "separator" }, ajustesDelMenu]), { type: "separator" }, { role: "close", label: "Cerrar la ventana" }] },
    { label: "Editar", submenu: [{ role: "undo", label: "Deshacer" }, { role: "redo", label: "Rehacer" }, { type: "separator" }, { role: "cut", label: "Cortar" }, { role: "copy", label: "Copiar" }, { role: "paste", label: "Pegar" }, { role: "selectAll", label: "Seleccionar todo" }, { type: "separator" }, { label: "Buscar en Alejandría", accelerator: "CmdOrCtrl+K", click: pide("buscar") }, { label: "Consulta en una ventana aparte", click: () => void consulta.muestra() }] },
    { label: "Ver", submenu: [{ role: "reload", label: "Volver a cargar" }, { type: "separator" }, { role: "resetZoom", label: "Tamaño normal" }, { role: "zoomIn", label: "Acercar" }, { role: "zoomOut", label: "Alejar" }, { type: "separator" }, { role: "togglefullscreen", label: "Pantalla completa" }] },
    { label: "Ir", submenu: [
      { id: "atras", label: "Atrás", accelerator: "CmdOrCtrl+[", click: () => alFrente()?.webContents.navigationHistory.goBack() },
      { id: "adelante", label: "Adelante", accelerator: "CmdOrCtrl+]", click: () => alFrente()?.webContents.navigationHistory.goForward() },
      { type: "separator" }, va("Portada", "/", 1), va("Índice", "/indice", 2), va("Laboratorio", "/laboratorio", 3), va("Repaso", "/repaso", 4),
    ] },
    { label: "Ventana", submenu: [{ role: "minimize", label: "Minimizar" }, ...(mac ? [{ role: "front", label: "Traer al frente" }] : [])] },
  ]));
  actualizaMenu();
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

/** Una ficha en su propia ventana, en la mitad derecha de la pantalla. Si ya está abierta, pasa al frente. */
async function abreOtra(id) {
  if (!/^[a-z0-9-]{1,80}$/.test(id)) throw new Error("Ninguna ficha tiene esa dirección.");
  const abierta = otras.get(id);
  if (abierta) { if (abierta.isMinimized()) abierta.restore(); abierta.focus(); return; }
  const win = new BrowserWindow({ title: "Alejandría", ...mitadDerecha(screen.getDisplayMatching((ventana ?? BrowserWindow.getAllWindows()[0]).getBounds()).workArea, otras.size), minWidth: MINIMO.ancho, minHeight: MINIMO.alto, show: false, backgroundColor: "#ffffff", webPreferences: SEGURA });
  otras.set(id, win);
  win.once("ready-to-show", () => win.show());
  for (const cambio of ["focus", "blur"]) win.on(cambio, actualizaMenu);
  for (const cambio of ["did-navigate", "did-navigate-in-page"]) win.webContents.on(cambio, () => {
    actualizaMenu();
    // En esa ventana se puede pasar a otra ficha: la clave sigue a la que muestra.
    const va = /#\/ficha\/([a-z0-9-]+)/.exec(win.webContents.getURL())?.[1] ?? `ventana-${win.id}`;
    for (const [k, w] of otras) if (w === win && k !== va) { otras.delete(k); otras.set(otras.has(va) ? `ventana-${win.id}` : va, win); break; }
  });
  win.on("closed", () => { for (const [k, w] of otras) if (w === win) otras.delete(k); actualizaMenu(); });
  cuida(win);
  await win.loadURL(`${DEV ? `${DEV}/` : `${ESQUEMA}://${ANFITRION}/index.html`}?otra#/ficha/${id}`);
}

async function abreVentana() {
  const win = new BrowserWindow({
    title: "Alejandría", ...lugarDeVentana(ajustes().ventana, screen.getAllDisplays().map((p) => p.workArea)), minWidth: MINIMO.ancho, minHeight: MINIMO.alto, show: false, backgroundColor: "#ffffff",
    webPreferences: SEGURA,
  });
  ventana = win;
  if (ajustes().ventana?.maxima) win.maximize();
  win.once("ready-to-show", () => { if (!HUMO) win.show(); });
  win.on("close", () => { try { ajusta({ ventana: { ...win.getNormalBounds(), maxima: win.isMaximized() } }); } catch { /* la próxima vez abre con el tamaño de siempre */ } });
  for (const cambio of ["did-navigate", "did-navigate-in-page"]) win.webContents.on(cambio, actualizaMenu);
  win.on("focus", actualizaMenu);
  win.on("closed", () => { if (ventana === win) ventana = null; actualizaMenu(); if (process.platform !== "darwin") app.quit(); });
  cuida(win);
  if (HUMO) {
    win.webContents.on("did-fail-load", (_e, codigo, detalle) => terminaHumo({ codigo, detalle }, 1));
    win.webContents.on("did-finish-load", () => pruebaDeHumo(win).catch((e) => terminaHumo({ mensaje: String(e) }, 1)));
  }
  await win.loadURL(DEV || `${ESQUEMA}://${ANFITRION}/index.html`);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", () => { void muestraVentana(); });
  app.whenReady().then(async () => {
    if (!app.isPackaged && process.platform === "darwin") app.dock?.setIcon(path.join(__dirname, "assets", "Alejandria-1024.png"));
    session.defaultSession.setPermissionRequestHandler((_w, permiso, responde) => responde(permiso === "clipboard-sanitized-write")); // solo los botones de copiar
    abreAlmacen();
    instalaPuentes();
    menu();
    if (!DEV) protocol.handle(ESQUEMA, async (pedido) => {
      const ruta = rutaDe(pedido.url);
      if (!ruta) return new Response("No existe", { status: 404 });
      try { return new Response(await fs.promises.readFile(ruta), { headers: { "Content-Type": TIPOS[path.extname(ruta)] ?? "application/octet-stream" } }); } catch { return new Response("No existe", { status: 404 }); }
    });
    if (!politica.oculta(process.env) || HUMO) await abreVentana();
    consulta.retoma();
    void retomaIpad();
    app.on("activate", () => { if (!ventana) void muestraVentana(); });
  }).catch((e) => { console.error(e); if (HUMO) terminaHumo({ mensaje: String(e) }, 1); else app.quit(); });
  app.on("will-quit", () => globalShortcut.unregisterAll());
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
}
