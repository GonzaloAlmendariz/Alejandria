"use strict";

/* Reglas del proceso principal que se prueban sin abrir Electron.
 * Las variables de entorno solo valen en una app sin empaquetar. */
const ESQUEMA = "alejandria";
const ANFITRION = "app";

const variable = (nombre) => (env, empaquetada) => (empaquetada ? undefined : env[nombre] || undefined);
const servidorDev = variable("ALEJANDRIA_DEV_URL");
const carpetaDePrueba = variable("ALEJANDRIA_CARPETA");
const datosDePrueba = variable("ALEJANDRIA_DATOS");
/** Al iniciar sesión la app se abre sin ventana, solo para atender al iPad. */
const oculta = (env) => env.ALEJANDRIA_OCULTA === "1";
const humo = (env, empaquetada) => !empaquetada && env.ALEJANDRIA_HUMO === "1";

function esConfiable(destino, dev) {
  try {
    const u = new URL(destino);
    return dev ? u.origin === new URL(dev).origin : u.protocol === `${ESQUEMA}:` && u.host === ANFITRION;
  } catch {
    return false;
  }
}

module.exports = { ESQUEMA, ANFITRION, servidorDev, carpetaDePrueba, datosDePrueba, humo, oculta, esConfiable };
