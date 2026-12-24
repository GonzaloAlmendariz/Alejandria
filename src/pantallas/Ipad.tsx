import { useEffect, useState } from "react";
import { alDia, copia, enIpad, instalada, ipad, useAvance, type EstadoIpad } from "../avance/almacen";
import { pasaALaNueva, useDescarga, useSinInternet } from "../avance/sinInternet";
import { Boton, Copiable } from "../comun/piezas";

export const registros = (n: number) => (n === 1 ? "1 registro" : `${n} registros`);

/** Al pie de todas las pantallas, solo cuando hay algo sin copiar o una versión nueva. */
export function AvisoGuardado() {
  const a = useAvance(), app = useSinInternet();
  if (a.enRiesgo) return <p className="aviso-guardado" role="status">{enIpad ? "Este iPad" : "Este navegador"} no pudo guardar {registros(a.enRiesgo)}. No cierres la app hasta que se copien a la carpeta.</p>;
  if (a.sinLeer && a.listo) return <p className="aviso-guardado" role="status">No se pudo leer el avance. {a.problema} <Boton onClick={() => void alDia()}>Reintentar</Boton></p>;
  if (!enIpad) return a.problema ? <p className="aviso-guardado" role="status">{a.enCarpeta ? "El avance está guardado, con un problema en una de sus copias." : "El avance está guardado en este equipo, pero no se pudo copiar a la carpeta."} {a.problema}</p> : null;
  if (app === "nueva") return <p className="aviso-guardado" role="status">Hay una versión nueva de Alejandría. <Boton onClick={pasaALaNueva}>Actualizar</Boton></p>;
  if (a.problema && a.pendientes) return <p className="aviso-guardado" role="status">{registros(a.pendientes)} {instalada ? "en este iPad" : "en Safari"}, por copiar a la Mac. {a.problema}{instalada ? "" : " Hasta entonces no aparecerán en el ícono de la pantalla de inicio."}</p>;
  return instalada || !a.listo ? null : <p className="aviso-guardado" role="status">Antes de estudiar en el iPad, agrega Alejandría a la pantalla de inicio desde el menú Compartir y ábrela desde ese ícono. Safari y el ícono guardan el avance por separado.</p>;
}

/** En el iPad, un archivo se saca con el menú de compartir; en los demás, se descarga. */
export async function sacaCopia() {
  const nombre = `avance-alejandria-${new Date().toLocaleString("sv-SE", { timeZone: "America/Lima" }).slice(0, 16).replace(" ", "-").replace(":", "")}.jsonl`, archivo = new File([copia()], nombre, { type: "text/plain" });
  if (enIpad && navigator.canShare?.({ files: [archivo] })) {
    try { await navigator.share({ files: [archivo] }); return; } catch (e) { if (e instanceof DOMException && e.name === "AbortError") return; }
  }
  const u = URL.createObjectURL(archivo), l = document.createElement("a");
  l.href = u; l.download = nombre; l.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}

export const EnElIpad = () => (enIpad ? <DesdeElIpad /> : ipad ? <DesdeLaMac de={ipad} /> : null);

const SIN = { no: "Este navegador no puede guardar la app para usarla sin internet.", bajando: "Guardando la app para usarla sin internet. Mantenla abierta hasta que termine.", listo: "Lista para usar sin internet.", nueva: "Lista para usar sin internet. Hay una versión nueva.", fallo: "Todavía no se guardó para usar sin internet. Vuelve a abrirla con la Mac encendida." };

function DesdeElIpad() {
  const a = useAvance(), app = useSinInternet(), baja = useDescarga(), [va, pon] = useState(false);
  return <section><h2>Sincronización con la Mac</h2>
    <p className="leer">{a.enCarpeta ? (a.pendientes ? `Copiando ${registros(a.pendientes)} a la Mac.` : "Los dos equipos tienen el mismo avance.") : a.problema ? `${a.problema} ${a.pendientes ? `${registros(a.pendientes)} por copiar. La copia se completa sola al recuperar la conexión.` : "No hay nada por copiar."}` : "Buscando la Mac."}</p>
    <p className="leer" style={{ marginTop: 12 }}>{SIN[app]}</p>
    {app === "bajando" && baja && <div className="descarga"><progress max={baja.de} value={baja.van} aria-label="Archivos guardados" /><span className="menor">{baja.van} de {baja.de} archivos</span></div>}
    {!instalada && <p className="leer" style={{ marginTop: 12 }}>Agrega la app a la pantalla de inicio desde el menú Compartir de Safari, y úsala siempre desde ese ícono. Safari y el ícono guardan el avance por separado, y Safari puede borrar lo suyo si pasa una semana sin abrirse.</p>}
    <div className="fila"><Boton disabled={va} onClick={() => { pon(true); void alDia().finally(() => pon(false)); }}>{va ? "Copiando" : "Copiar ahora"}</Boton></div>
  </section>;
}

function DesdeLaMac({ de }: { de: NonNullable<typeof ipad> }) {
  const [e, pon] = useState<EstadoIpad | null>(null), [fallo, ponFallo] = useState(""), [va, ponVa] = useState(false);
  useEffect(() => { void de.estado().then(pon); }, [de]);
  const sigue = va || Boolean(e?.activando); // la activación continúa aunque se salga de Ajustes
  useEffect(() => { if (!sigue) return; const r = setInterval(() => void de.estado().then(pon), 1000); return () => clearInterval(r); }, [sigue, de]);
  const haz = async (f: () => Promise<EstadoIpad>) => { ponVa(true); ponFallo(""); const r = await f(); if (!r.ok) ponFallo(r.mensaje ?? "No se pudo."); pon(await de.estado()); ponVa(false); };
  if (!e) return null;
  return <section><h2>Acceso desde el iPad</h2>
    {e.activo ? <>
      <p className="leer">Abre esta dirección en Safari del iPad, con Tailscale conectado, y agrégala a la pantalla de inicio antes de estudiar. Desde ese ícono, la app funciona también sin internet.</p>
      <p style={{ marginTop: 12 }}><code>{e.direccion}</code></p>
      {e.anterior && <p className="leer" style={{ marginTop: 12 }}>La dirección anterior era <code>{e.anterior}</code>. El iPad trata la nueva como otra app. Si quedaron registros sin copiar, siguen en el ícono anterior: ábrelo, descarga una copia en Ajustes y cárgala en la app nueva antes de borrarlo.</p>}
      <Copiable rotulo="Copiar la dirección" texto={e.direccion!} />
      <p className="menor" style={{ marginTop: 12 }}>Solo entra la cuenta {e.dueno}. Alejandría tiene que estar abierta en la Mac para que el avance se sincronice.</p>
    </> : <p className="leer">Permite usar Alejandría en el iPad con el mismo avance, por una red privada entre los dos equipos. La app no se publica en internet. Hace falta instalar Tailscale, que es gratuito, en la Mac y en el iPad.</p>}
    {!e.hay && !e.activo && <p className="leer" style={{ marginTop: 12 }}>Falta Tailscale en esta Mac. <a href="https://tailscale.com/download" target="_blank" rel="noreferrer">Descargarlo</a></p>}
    <div className="fila">{(!e.activo || e.problema) && <Boton disabled={sigue || !e.hay} onClick={() => void haz(de.activar)}>{sigue ? "Activando" : e.activo ? "Volver a activar" : "Activar"}</Boton>}{e.activo && <Boton disabled={sigue} onClick={() => void haz(de.apagar)}>Desactivar</Boton>}</div>
    <p className="aviso" aria-live="polite">{e.activando === "permiso" ? "Se abrió una página de Tailscale en tu navegador. Da el permiso ahí y vuelve aquí." : fallo || e.problema}</p>
  </section>;
}
