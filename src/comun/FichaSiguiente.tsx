import { useState, type ReactNode } from "react";
import { anota, useAvance } from "../avance/almacen";
import { PLAZO_CONOCIDA } from "../avance/eventos";
import { delObjetivo } from "../avance/objetivo";
import { siguientes } from "../avance/siguiente";
import { fichas, porId } from "../catalogo";
import { Boton, Html, ve } from "./piezas";
import { Recuadro } from "./Sugerencia";

/** Una sola ficha sugerida, con su motivo aparte. Es una parte fija de la página, no un aviso que interrumpe: por eso no pasa por Sugerencia.
 *  Sin `prefiere` usa el objetivo elegido en la Portada. `envuelve` le pone título y sitio, y así no queda un título suelto cuando ya no hay nada que sugerir. */
export function FichaSiguiente({ desde, prefiere, segunda, envuelve = (x) => x }: { desde?: string; /** La pantalla ya tiene otra continuación destacada. */ segunda?: boolean; prefiere?: ReadonlySet<string>; envuelve?: (x: ReactNode) => ReactNode }) {
  const { eventos } = useAvance(), [k, pon] = useState(0), [quitada, ponQuitada] = useState("");
  const l = siguientes(fichas, eventos, { desde, prefiere: prefiere ?? delObjetivo(eventos, fichas) }), x = l[k % Math.max(1, l.length)], f = x && porId.get(x.id)!;
  if (!f && !quitada) return null;
  return envuelve(<div className="siguiente">
    {f && <><div aria-live="polite"><p className="menor">Capítulo {f.cap}</p><h3>{f.titulo}</h3><Html html={f.respuesta} /></div>
      <div className="fila"><Boton principal={!segunda} onClick={() => ve(`/ficha/${f.id}`)}>Abrir la ficha</Boton>{l.length > 1 && <Boton onClick={() => { ponQuitada(""); pon((k + 1) % l.length); }}>Otra opción</Boton>}<Boton onClick={() => { anota({ tipo: "ajuste", clave: `conocida:${f.id}`, valor: "si" }); ponQuitada(f.id); }}>Ya la conozco</Boton></div>
      <details><summary>Motivo</summary><ul>{x.motivos.map((m) => <li key={m}>{m}</li>)}</ul></details></>}
    <div role="status">{quitada && <Recuadro botones={<Boton onClick={() => { anota({ tipo: "ajuste", clave: `conocida:${quitada}`, valor: "" }); ponQuitada(""); }}>Deshacer</Boton>}><p>{porId.get(quitada)!.titulo} deja de sugerirse. El Repaso la preguntará en {PLAZO_CONOCIDA} días.</p></Recuadro>}</div>
  </div>);
}

/** Después de Continuación, que lleva el orden del capítulo: lo que conviene según las respuestas. No va en una ficha sin respuestas, para no estorbar a quien consulta. */
export const SeccionSiguiente = ({ id }: { id: string }) => <FichaSiguiente desde={id} segunda envuelve={(x) => <section className="banda" id="s-siguiente"><div className="ancho"><h2>Ficha sugerida</h2>{x}</div></section>} />;
