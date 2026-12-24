import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { anota, useAvance } from "../avance/almacen";
import { Boton } from "./piezas";
import { useHoy } from "./ritmo";
import { creaTurnos, DE_RESPUESTA, PREFIJO, rechazadaHoy, type Respuesta } from "./sugerencias";

export type Oferta = {
  /** Qué se sugiere y para qué, por ejemplo "previa:deff:icc". Con la misma clave, un rechazo vale todo el día. */
  clave: string;
  propone: ReactNode;
  motivo: ReactNode;
  /** El rótulo del botón que la acepta. */
  boton: string;
  acepta: () => void;
  /** Lo que se lee al aceptarla y cómo volver atrás. Solo faltan si aceptarla lleva a otra pantalla. */
  hecho?: ReactNode;
  deshace?: () => void;
  /** Si hay varias en la pantalla se ve la de número más bajo. */
  orden?: number;
};

/** El recuadro gris, sin reglas: solo cómo se ve. Fuera de la guía de diseño se usa Sugerencia. */
export const Recuadro = ({ children, botones }: { children: ReactNode; botones: ReactNode }) => <div className="sugerencia"><div>{children}</div><div className="fila">{botones}</div></div>;

const turnos = creaTurnos();

/** Hay una respuesta a medio escribir desde que se teclea en ella hasta que se sale del campo, se manda con Enter o se toca otra cosa. */
let escribe = false;
const oyen = new Set<() => void>(), pone = (x: boolean) => { if (x !== escribe) { escribe = x; oyen.forEach((f) => f()); } }, suelta = () => void setTimeout(() => pone(false));
document.addEventListener("input", (e) => { if ((e.target as Element).matches(DE_RESPUESTA)) pone(true); });
document.addEventListener("focusout", suelta);
document.addEventListener("click", (e) => { if (!(e.target as Element).matches(DE_RESPUESTA)) suelta(); });
document.addEventListener("keydown", (e) => { if (e.key === "Enter" && !(e.target as Element).matches("textarea")) suelta(); });
const oyeEscribe = (f: () => void) => { oyen.add(f); return () => { oyen.delete(f); }; };

/** Toda sugerencia de la app pasa por aquí. Se pone siempre en su sitio y recibe la oferta, o null si no hay.
 *  Sale una por pantalla, nunca mientras se escribe una respuesta, y si se rechaza no vuelve ese día.
 *  Deshacer sigue a la vista hasta la siguiente acción, aunque la oferta ya no esté. */
export function Sugerencia({ oferta }: { oferta: Oferta | null }) {
  const id = useId(), hoy = useHoy(), { eventos, listo } = useAvance();
  const [hecha, ponHecha] = useState<{ o: Oferta; que: "aceptada" | "rechazada" } | null>(null), [cerrada, ponCerrada] = useState(""), [libre, ponLibre] = useState(false);
  const clave = oferta?.clave ?? "", quiere = Boolean(hecha) || (listo && Boolean(clave) && clave !== cerrada && !rechazadaHoy(clave, eventos, hoy));
  // Aceptada y cerrada, vuelve solo cuando la razón desaparece y aparece otra vez.
  useEffect(() => { if (cerrada && clave !== cerrada) ponCerrada(""); }, [clave, cerrada]);
  const orden = hecha ? -1 : (oferta?.orden ?? 0);
  useEffect(() => (quiere ? turnos.pide(id, orden) : undefined), [quiere, id, orden]);
  const primera = useSyncExternalStore(turnos.oye, turnos.primera) === id;
  const escribiendo = useSyncExternalStore(oyeEscribe, () => escribe);
  // Una que ya está a la vista no se quita porque se empiece a escribir.
  useEffect(() => { if (!quiere || !primera) ponLibre(false); else if (!escribiendo) ponLibre(true); }, [quiere, primera, escribiendo]);
  useEffect(() => {
    if (!hecha) return;
    const desde = performance.now(); // el toque que la aceptó todavía viene en camino
    const cierra = (e: Event) => { if (e.timeStamp < desde) return; const t = e.target as Element; if (!t.closest(".sugerencia") && (e.type === "input" || t.closest("a,button,label,summary,[data-asa],[data-termino]"))) { ponCerrada(hecha.que === "aceptada" ? hecha.o.clave : ""); ponHecha(null); } };
    document.addEventListener("click", cierra); document.addEventListener("input", cierra);
    return () => { document.removeEventListener("click", cierra); document.removeEventListener("input", cierra); };
  }, [hecha]);
  // El sitio queda en la página aunque no haya nada: así el lector de pantalla anuncia lo que llega.
  return <div className="sitio-sugerencia" role="status">{quiere && primera && libre && dentro()}</div>;

  function dentro() {
    const anotada = (o: Oferta, valor: Respuesta) => anota({ tipo: "ajuste", clave: PREFIJO + o.clave, valor });
    if (hecha) return <Recuadro botones={<Boton autoFocus onClick={() => { anotada(hecha.o, "deshecha"); if (hecha.que === "aceptada") hecha.o.deshace?.(); ponHecha(null); }}>Deshacer</Boton>}><p>{hecha.que === "aceptada" ? hecha.o.hecho : "Sugerencia descartada por hoy."}</p></Recuadro>;
    const o = oferta!;
    return <Recuadro botones={<><Boton onClick={() => { anotada(o, "aceptada"); if (o.deshace) ponHecha({ o, que: "aceptada" }); else ponCerrada(o.clave); o.acepta(); }}>{o.boton}</Boton><Boton onClick={() => { anotada(o, "rechazada"); ponHecha({ o, que: "rechazada" }); }}>Ahora no</Boton></>}><p><b>{o.propone}</b></p><p>{o.motivo}</p></Recuadro>;
  }
}
