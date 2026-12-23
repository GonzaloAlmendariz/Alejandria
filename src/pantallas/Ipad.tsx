import { useEffect, useState } from "react";
import { alDia, copia, enIpad, ipad, useAvance, type EstadoIpad } from "../avance/almacen";
import { pasaALaNueva, useSinInternet } from "../avance/sinInternet";
import { Boton, Copiable } from "../comun/piezas";

const registros = (n: number) => (n === 1 ? "1 registro" : `${n} registros`);

/** Al pie de todas las pantallas, solo cuando hay algo sin copiar o una versión nueva. */
export function AvisoGuardado() {
  const a = useAvance(), app = useSinInternet();
  if (a.fragil && a.pendientes) return <p className="aviso-guardado" role="status">{enIpad ? "Este iPad" : "Este navegador"} no pudo guardar {registros(a.pendientes)}. No cierres la app hasta que se copien a la carpeta.</p>;
  if (!enIpad) return a.problema ? <p className="aviso-guardado" role="status">Tu avance está a salvo en este navegador, pero no se pudo copiar a la carpeta. {a.problema}</p> : null;
  if (app === "nueva") return <p className="aviso-guardado" role="status">Hay una versión nueva de Alejandría. <Boton onClick={pasaALaNueva}>Actualizar</Boton></p>;
  return a.problema && a.pendientes ? <p className="aviso-guardado" role="status">{registros(a.pendientes)} en este iPad, por copiar a la Mac. {a.problema}</p> : null;
}

/** En el iPad, un archivo se saca con el menú de compartir; en los demás, se descarga. */
export async function sacaCopia() {
  const nombre = `avance-alejandria-${new Date().toISOString().slice(0, 10)}.jsonl`, archivo = new File([copia()], nombre, { type: "text/plain" });
  if (enIpad && navigator.canShare?.({ files: [archivo] })) {
    try { await navigator.share({ files: [archivo] }); return; } catch (e) { if (e instanceof DOMException && e.name === "AbortError") return; }
  }
  const u = URL.createObjectURL(archivo), l = document.createElement("a");
  l.href = u; l.download = nombre; l.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}

export const EnElIpad = () => (enIpad ? <DesdeElIpad /> : ipad ? <DesdeLaMac de={ipad} /> : null);

const SIN = { no: "Este navegador no puede guardar la app para usarla sin internet.", bajando: "Guardando la app en el iPad. No la cierres todavía.", listo: "Lista para usar sin internet.", nueva: "Lista para usar sin internet. Hay una versión nueva.", fallo: "Todavía no se guardó para usar sin internet. Vuelve a abrirla con la Mac encendida." };

function DesdeElIpad() {
  const a = useAvance(), app = useSinInternet(), [va, pon] = useState(false);
  const instalada = matchMedia("(display-mode: standalone)").matches;
  return <section><h2>Este iPad y tu Mac</h2>
    <p className="leer">{a.enCarpeta ? (a.pendientes ? `Copiando ${registros(a.pendientes)} a la Mac.` : "Los dos equipos tienen el mismo avance.") : `${a.problema || "Buscando la Mac."} Puedes seguir estudiando: lo que hagas aquí se copia cuando los dos estén conectados y Alejandría esté abierta en la Mac.`}</p>
    <p className="leer" style={{ marginTop: 12 }}>{SIN[app]}</p>
    {!instalada && <p className="leer" style={{ marginTop: 12 }}>Agrégala a la pantalla de inicio desde el menú Compartir de Safari. Así Safari no borra lo guardado.</p>}
    <div className="fila"><Boton disabled={va} onClick={() => { pon(true); void alDia().finally(() => pon(false)); }}>{va ? "Copiando" : "Copiar ahora"}</Boton></div>
  </section>;
}

function DesdeLaMac({ de }: { de: NonNullable<typeof ipad> }) {
  const [e, pon] = useState<EstadoIpad | null>(null), [fallo, ponFallo] = useState(""), [va, ponVa] = useState(false);
  useEffect(() => { void de.estado().then(pon); }, [de]);
  useEffect(() => { if (!va) return; const r = setInterval(() => void de.estado().then(pon), 1000); return () => clearInterval(r); }, [va, de]);
  const haz = async (f: () => Promise<EstadoIpad>) => { ponVa(true); ponFallo(""); const r = await f(); if (!r.ok) ponFallo(r.mensaje ?? "No se pudo."); pon(await de.estado()); ponVa(false); };
  if (!e) return null;
  return <section><h2>En el iPad</h2>
    {e.activo ? <>
      <p className="leer">Abre esta dirección en Safari del iPad, con Tailscale conectado, y agrégala a la pantalla de inicio. Después funciona también sin internet.</p>
      <p style={{ marginTop: 12 }}><code>{e.direccion}</code></p>
      <Copiable rotulo="Copiar la dirección" texto={e.direccion!} />
      <p className="menor" style={{ marginTop: 12 }}>Solo entra la cuenta {e.dueno}. Alejandría tiene que estar abierta en la Mac para que el avance se junte.</p>
    </> : <p className="leer">Usa Alejandría en el iPad con el mismo avance, por una red privada entre tus equipos. No se publica en internet. Necesita Tailscale, gratis, en la Mac y en el iPad.</p>}
    {!e.hay && !e.activo && <p className="leer" style={{ marginTop: 12 }}>Falta Tailscale en esta Mac. <a href="https://tailscale.com/download" target="_blank" rel="noreferrer">Descargarlo</a></p>}
    <div className="fila">{(!e.activo || e.problema) && <Boton disabled={va || !e.hay} onClick={() => void haz(de.activar)}>{va ? "Activando" : e.activo ? "Volver a activar" : "Activar el acceso"}</Boton>}{e.activo && <Boton disabled={va} onClick={() => void haz(de.apagar)}>Apagar el acceso</Boton>}</div>
    <p className="aviso" aria-live="polite">{va && e.activando === "permiso" ? "Se abrió una página de Tailscale en tu navegador. Da el permiso ahí y vuelve aquí." : fallo || e.problema}</p>
  </section>;
}
