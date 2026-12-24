import { useMemo, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { claveDe, corregidas, diaDe } from "../avance/correcciones";
import { dia } from "../avance/eventos";
import { Boton } from "../comun/piezas";

const fecha = (d: number) => new Date((d + 0.5) * 86_400_000).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "UTC" });
const partes = (t: string) => t.split("`").map((x, i) => (i % 2 ? <code key={i}>{x}</code> : x));

/** Qué se corrigió en esta ficha después de haberla leído. Los cambios de estilo no avisan. */
export function Corregida({ id, desde }: { id: string; /** Cuándo empezó esta visita, antes de anotarla. */ desde: number }) {
  const { eventos } = useAvance(), [ver, ponVer] = useState(false), [hecho, ponHecho] = useState<string[]>([]);
  const l = useMemo(() => corregidas(eventos, desde).get(id) ?? [], [eventos, desde, id]), varias = l.length > 1;
  const marca = (claves: string[], valor: string) => claves.forEach((clave) => anota({ tipo: "ajuste", clave, valor }));
  if (!l.length) return hecho.length ? <div className="corregida leida fila" role="status"><p>{hecho.length > 1 ? "Correcciones leídas." : "Corrección leída."}</p><Boton autoFocus className="chico" onClick={() => { marca(hecho, ""); ponHecho([]); }}>Deshacer</Boton></div> : null;
  return <section className="corregida" aria-label="Correcciones">
    <h2>{varias ? "Correcciones" : "Corrección"} desde la última visita</h2>
    <p className="menor">Leída el {fecha(dia(l[0].leida))}. {l.map((c) => c.parte).filter((x, i, t) => t.indexOf(x) === i).join(" y ")}, {fecha(Math.max(...l.map((c) => diaDe(c.fecha))))}.</p>
    {ver && l.map((c) => <dl key={c.id}>{varias && <><dt>Parte</dt><dd>{c.parte}</dd></>}<dt>Antes</dt><dd>{partes(c.antes)}</dd><dt>Ahora</dt><dd>{partes(c.ahora)}</dd><dt>Motivo</dt><dd>{partes(c.motivo)}</dd></dl>)}
    <div className="fila"><Boton className="chico" aria-expanded={ver} onClick={() => ponVer(!ver)}>{ver ? "Ocultar el cambio" : "Ver el cambio"}</Boton><Boton className="chico" onClick={() => { const k = l.map((c) => claveDe(c, id)); ponHecho(k); marca(k, "leida"); }}>{varias ? "Marcar como leídas" : "Marcar como leída"}</Boton></div>
  </section>;
}
