import { useEffect, useMemo, useState, type ReactNode } from "react";
import { encode } from "uqr";
import { pasoActual, pasos, TIENDA } from "../avance/activacion";
import { alDia, copia, enIpad, instalada, ipad, useAvance, type EstadoIpad } from "../avance/almacen";
import { pasaALaNueva, useDescarga, useSinInternet } from "../avance/sinInternet";
import { registros } from "../avance/estado";
import { Boton, Copiable } from "../comun/piezas";

/** Un dato o un ajuste por renglón, con su acción al final. */
export const Renglon = ({ rotulo, dice, children }: { rotulo: ReactNode; dice?: ReactNode; children?: ReactNode }) => <div className="renglon"><div><p>{rotulo}</p>{dice && <p className="menor">{dice}</p>}</div>{children && <div className="fila">{children}</div>}</div>;

/** Al pie de todas las pantallas, solo cuando hay algo sin copiar o una versión nueva. Ajustes ya dice arriba lo demás. */
export function AvisoGuardado({ enAjustes }: { enAjustes?: boolean }) {
  const a = useAvance(), app = useSinInternet();
  if (enAjustes && app !== "nueva") return null;
  if (a.equipoNuevo && a.listo && !a.sinLeer) return <p className="aviso-guardado" role="status">No se encontraron registros en esta Mac. Si ya usabas Alejandría, trae tu avance antes de seguir. <Boton onClick={() => { location.hash = "/ajustes"; }}>Ver opciones</Boton></p>;
  if (a.enRiesgo) return <p className="aviso-guardado" role="status">{enIpad ? "Este iPad" : "Este navegador"} no pudo guardar {registros(a.enRiesgo)}. No cierres la app hasta que se copien a la carpeta.</p>;
  if (a.sinLeer && a.listo) return <p className="aviso-guardado" role="status">No se pudo leer el avance. {a.problema} <Boton onClick={() => void alDia()}>Reintentar</Boton></p>;
  if (!enIpad) return a.problema ? <p className="aviso-guardado" role="status">{a.enCarpeta ? "El avance está guardado, con un problema en una de sus copias." : "El avance está guardado en este equipo, pero no se pudo copiar a la carpeta."} {a.problema}</p> : null;
  if (app === "nueva") return <p className="aviso-guardado" role="status">Hay una versión nueva de Alejandría. <Boton onClick={pasaALaNueva}>Actualizar</Boton></p>;
  if (a.problema && a.pendientes) return <p className="aviso-guardado" role="status">{registros(a.pendientes)} {instalada ? "en este iPad" : "en Safari"}, por copiar a la Mac. {a.problema}{instalada ? "" : " Hasta entonces no aparecerán en el ícono de la pantalla de inicio."}</p>;
  return instalada || !a.listo ? null : <p className="aviso-guardado" role="status">Antes de estudiar en el iPad, agrega Alejandría a la pantalla de inicio desde el menú Compartir y ábrela desde ese ícono. Safari y el ícono guardan el avance por separado.</p>;
}

/** En el iPad, un archivo se saca con el menú de compartir; en los demás, se descarga. */
export async function saca(que: string, tipo: "jsonl" | "md" | "csv", texto: string) {
  const nombre = `${que}-${new Date().toLocaleString("sv-SE", { timeZone: "America/Lima" }).slice(0, 16).replace(" ", "-").replace(":", "")}.${tipo}`, archivo = new File([texto], nombre, { type: tipo === "csv" ? "text/csv" : "text/plain" });
  if (enIpad && navigator.canShare?.({ files: [archivo] })) {
    try { await navigator.share({ files: [archivo] }); return; } catch (e) { if (e instanceof DOMException && e.name === "AbortError") return; }
  }
  const u = URL.createObjectURL(archivo), l = document.createElement("a");
  l.href = u; l.download = nombre; l.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
export const sacaCopia = () => saca("avance-alejandria", "jsonl", copia());

const SIN = { no: "Este navegador no puede guardar la app para usarla sin internet.", bajando: "Guardando la app para usarla sin internet. Mantenla abierta hasta que termine.", listo: "Lista para usar sin internet.", nueva: "Lista para usar sin internet. Hay una versión nueva.", fallo: "Todavía no se guardó para usar sin internet. Vuelve a abrirla con la Mac encendida." };

/** En el iPad: si la app ya se puede abrir sin internet. */
export function SinInternet() {
  const app = useSinInternet(), baja = useDescarga();
  return <section><h2>Uso sin internet</h2>
    <p className="leer">{SIN[app]}</p>
    {app === "bajando" && baja && <div className="descarga"><progress max={baja.de} value={baja.van} aria-label="Archivos guardados" /><span className="menor">{baja.van} de {baja.de} archivos</span></div>}
    {!instalada && <p className="leer" style={{ marginTop: 12 }}>Agrega la app a la pantalla de inicio desde el menú Compartir de Safari, y úsala siempre desde ese ícono. Safari y el ícono guardan el avance por separado, y Safari puede borrar lo suyo si pasa una semana sin abrirse.</p>}
  </section>;
}

/** El acceso del iPad visto desde la Mac. Fuera de la app de escritorio no hay nada que mostrar. */
export function useIpad() {
  const [e, pon] = useState<EstadoIpad | null>(null), [fallo, ponFallo] = useState(""), [va, ponVa] = useState(false);
  const sigue = va || Boolean(e?.activando), falta = Boolean(e && pasoActual(pasos(e)) >= 0); // la activación continúa aunque se salga de Ajustes
  // Mientras falte un paso se vuelve a mirar: casi todos se completan fuera de esta pantalla.
  useEffect(() => {
    let vivo = true, reloj = 0;
    const mira = async () => { const r = await ipad?.estado(); if (!vivo || !r) return; pon(r); if (sigue || falta) reloj = window.setTimeout(() => void mira(), sigue ? 1000 : 3000); };
    void mira();
    return () => { vivo = false; clearTimeout(reloj); };
  }, [sigue, falta]);
  const haz = async (que: "activar" | "apagar" | "tailscale" | "inicio", si = false) => { if (!ipad) return; ponVa(true); ponFallo(""); const r = await (que === "inicio" ? ipad.inicio(si) : ipad[que]()); if (!r.ok) ponFallo(r.mensaje ?? "No se pudo."); pon(await ipad.estado()); ponVa(false); };
  return { e, fallo, sigue, haz };
}

/** Un código para la cámara. Va siempre en tinta sobre blanco: con los colores invertidos hay cámaras que no lo leen. */
function Codigo({ texto, dice }: { texto: string; dice: string }) {
  const { data, size } = useMemo(() => encode(texto, { ecc: "M", border: 4 }), [texto]);
  return <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={dice}><path d={data.flatMap((f, y) => f.flatMap((si, x) => (si ? [`M${x} ${y}h1v1h-1z`] : []))).join("")} /></svg>;
}

const Direccion = ({ e }: { e: EstadoIpad }) => <div className="con-qr"><Codigo texto={e.direccion!} dice="Código con la dirección de Alejandría" /><div><code>{e.direccion}</code><Copiable rotulo="Copiar la dirección" texto={e.direccion!} /></div></div>;

export function EnLaMac({ e, fallo, sigue, haz }: ReturnType<typeof useIpad> & { e: EstadoIpad }) {
  const p = pasos(e), k = pasoActual(p), paso = p[k], deshecho = k >= 0 && k < 3 && Boolean(e.visto);
  const dicho = e.activando === "permiso" ? "Se abrió una página de Tailscale en tu navegador. Da el permiso ahí y vuelve aquí." : fallo || (k === 2 ? e.problema : "");
  return <section><h2>iPad y iPhone</h2>
    {paso ? <div className="activacion">
      <svg className="octagono" viewBox="0 0 48 48" aria-hidden="true"><polygon points="14,1 34,1 47,14 47,34 34,47 14,47 1,34 1,14" /><text x="24" y="31">{k + 1}</text></svg>
      <div><h3>{paso.titulo}</h3><p className="menor">Paso {k + 1} de {p.length}</p><p className="leer">{paso.dice}</p>
        {paso.id === "tailscale-mac" && <div className="fila"><a className="b" href="https://tailscale.com/download" target="_blank" rel="noreferrer">Descargar Tailscale</a></div>}
        {paso.id === "cuenta" && <div className="fila"><Boton principal disabled={sigue} onClick={() => void haz("tailscale")}>Abrir Tailscale</Boton></div>}
        {paso.id === "permiso" && <div className="fila"><Boton principal disabled={sigue} onClick={() => void haz("activar")}>{sigue ? "Activando" : e.activo ? "Volver a activar" : "Activar"}</Boton></div>}
        {paso.id === "tailscale-ipad" && <div className="con-qr"><Codigo texto={TIENDA} dice="Código con la página de Tailscale en el App Store" /></div>}
        {paso.id === "abrir" && <Direccion e={e} />}
        <p className="aviso" aria-live="polite">{dicho}</p>
      </div></div>
      : <p className="leer">El iPad copia el avance cuando los dos equipos están conectados a Tailscale. Puedes cerrar la ventana de Alejandría en la Mac, pero no salir de la app.</p>}
    {e.anterior && <p className="leer" style={{ marginTop: 12 }}>La dirección anterior era <code>{e.anterior}</code>. El iPad trata la nueva como otra app. Si quedaron registros sin copiar, siguen en el ícono anterior: ábrelo, descarga una copia en Ajustes y cárgala en la app nueva antes de borrarlo.</p>}
    {paso ? <details className="detalles" key={String(deshecho)} open={deshecho}><summary>Pasos de la activación</summary><ol className="activacion-lista">{p.map((x) => <li key={x.id}><span>{x.titulo}</span><span className="menor">{x.hecho ? "Hecho" : x === paso ? "Paso actual" : "Pendiente"}</span></li>)}</ol></details>
      : <details className="detalles"><summary>Código para otro equipo</summary><Direccion e={e} /></details>}
    {e.activo && typeof e.inicio === "boolean" && <Renglon rotulo="Abrir al iniciar sesión en la Mac" dice={`${e.inicio ? "Activado" : "Desactivado"}. Alejandría se abre sin mostrar la ventana, y el iPad puede copiar el avance sin que la abras.`}><Boton disabled={sigue} onClick={() => void haz("inicio", !e.inicio)}>{e.inicio ? "Desactivar" : "Activar"}</Boton></Renglon>}
    {e.activo && <div className="fila" style={{ alignItems: "center" }}><Boton disabled={sigue} onClick={() => void haz("apagar")}>Desactivar</Boton><span className="menor">Solo entra la cuenta {e.dueno}.</span></div>}
    {!paso && <p className="aviso" aria-live="polite">{fallo}</p>}
  </section>;
}
