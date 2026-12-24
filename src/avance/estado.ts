import type { Guardado } from "./almacen";

const LIMA = "America/Lima";
const fecha = (t: number) => new Date(t).toLocaleDateString("sv-SE", { timeZone: LIMA });
/** "Hoy, 8:12 p. m.", "Ayer, 9:40 p. m." o "20 de diciembre, 9:40 p. m.", en hora de Lima. */
export function cuando(t: number, ahora = Date.now()) {
  const d = fecha(t), hora = new Date(t).toLocaleTimeString("es-PE", { timeZone: LIMA, hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s/g, " ");
  const otro = new Date(t).toLocaleDateString("es-PE", { timeZone: LIMA, day: "numeric", month: "long", ...(d.slice(0, 4) === fecha(ahora).slice(0, 4) ? {} : { year: "numeric" }) });
  return `${d === fecha(ahora) ? "Hoy" : d === fecha(ahora - 86_400_000) ? "Ayer" : otro}, ${hora}`;
}

export const registros = (n: number) => (n === 1 ? "1 registro" : `${n} registros`);

export type Estado = { clase: "bien" | "espera" | "mal"; titulo: string; dice: string; accion?: "descargar" | "copiar" };
/** Una sola respuesta: si el avance está guardado y, si algo falta, qué hacer. `lugar` es dónde está abierta la app. */
export function estadoDe(a: Guardado, lugar: "mac" | "ipad" | "navegador", ahora = Date.now()): Estado {
  if (a.enRiesgo) return { clase: "mal", titulo: `${registros(a.enRiesgo)} sin guardar`, dice: "No cierres la app. Descarga una copia para no perder lo último.", accion: "descargar" };
  if (a.sinLeer) return { clase: "mal", titulo: "No se pudo leer el avance", dice: a.problema, accion: "copiar" };
  if (lugar === "ipad" && a.pendientes) return { clase: "espera", titulo: a.pendientes === 1 ? "1 registro solo en este iPad" : `${a.pendientes} registros solo en este iPad`, dice: a.problema || "La copia a la Mac está en marcha.", accion: "copiar" };
  if (lugar === "mac" && (!a.enCarpeta || a.pendientes || a.problema)) return { clase: "espera", titulo: "Copia pendiente en la carpeta", dice: `El avance está guardado en este equipo y la app sigue intentando copiarlo. ${a.problema}`.trim(), accion: "copiar" };
  if (lugar === "navegador") return { clase: "espera", titulo: "Avance solo en este navegador", dice: "Si se borran sus datos, se pierde. Descarga una copia o abre Alejandría como app.", accion: "descargar" };
  if (a.equipoNuevo) return { clase: "espera", titulo: "Sin registros en esta Mac", dice: "Si ya usabas Alejandría en otro equipo, trae tu avance." };
  const ultimo = a.eventos.at(-1);
  return { clase: "bien", titulo: "Avance guardado", dice: ultimo ? `Último registro: ${cuando(ultimo.t, ahora).replace(/^[HA]/, (x) => x.toLowerCase())}` : "Todavía no hay registros." };
}
