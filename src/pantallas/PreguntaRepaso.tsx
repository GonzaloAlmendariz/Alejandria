import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { anota } from "../avance/almacen";
import type { Evento, Seguridad } from "../avance/eventos";
import { mezcla } from "../comun/numeros";
import { Boton, Html } from "../comun/piezas";
import { ayudaDe } from "../ejercicios/hoy";
import { juzga } from "../ejercicios/juzga";
import type { Ficha, Problema } from "../tipos";
import { Campo, citadas, claveDe, Contexto, dedo, Marca, respondeA, sinTitulo, TITULOS } from "./Problemas";

export type Respuesta = Extract<Evento, { tipo: "respuesta" }>;
/** Lo que se contesta: el juicio, su explicación y si la solución va a la vista. */
export type Contestada = { evento: Respuesta; titulo: string; html: string; abre: boolean };
const NIVELES: [Seguridad, string][] = [["tanteo", "Al tanteo"], ["creo", "Creo que sí"], ["seguro", "Seguro"]];

/** Un problema del Repaso. Elegir la seguridad comprueba la respuesta. El título del problema aparece con el resultado, porque puede delatar la ficha.
 *  `enfoca` lleva el teclado a la respuesta al pasar de un problema a otro. */
export function PreguntaRepaso({ f, p, clave, enfoca, alResponder }: { f: Ficha; p: Problema; clave: string; enfoca: boolean; alResponder: (c: Contestada) => void }) {
  const [texto, ponTexto] = useState(""), [toca, ponToca] = useState(-1), [aviso, avisa] = useState<{ titulo: string; html: ReactNode } | null>(null), [ve, ponVe] = useState(false), [ya, ponYa] = useState(false);
  const orden = useMemo(() => p.orden ?? mezcla(p.opciones?.length ?? 0), [p]), pide = useMemo(() => (p.respuesta ? claveDe(p) : null), [p]), raiz = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const n = raiz.current!;
    if (!enfoca) return;
    if (n.getBoundingClientRect().top < 0) n.scrollIntoView({ block: "start" });
    // En el teléfono y el iPad, abrir el teclado taparía el enunciado.
    ((!dedo && n.querySelector<HTMLElement>(".resp input")) || n).focus({ preventScroll: true });
  }, []);
  const cierra = (bien: boolean, clase: "calcular" | "elegir" | "demostrar", c: Omit<Contestada, "evento">, mas: { seguridad?: Seguridad; error?: string } = {}) => {
    if (ya) return;
    ponYa(true); avisa(null);
    const a = ayudaDe(clave);
    alResponder({ ...c, evento: anota({ tipo: "respuesta", ficha: f.id, ejercicio: clave, bien, ayuda: a.pista || a.solucion, clase, ...mas }) as Respuesta });
  };
  const responde = (seguridad: Seguridad) => {
    if (p.opciones) {
      if (toca < 0) return avisa({ titulo: "Falta una opción", html: "Se elige una opción antes de marcar la seguridad." });
      return cierra(toca === 0, "elegir", { titulo: toca ? TITULOS.mal : TITULOS.bien, html: sinTitulo(p.opciones[toca].dice), abre: toca > 0 }, { seguridad });
    }
    const j = juzga(texto, pide!, p.errores), html = respondeA(p, j, pide!, 2, 0, true);
    // Un redondeo de más o una unidad distinta se corrigen aquí, sin contar como error.
    if (j.que !== "bien" && j.que !== "mal") return avisa({ titulo: TITULOS[j.que], html: <Html html={html} clase="" /> });
    const error = j.error && (j.error.id ?? String(j.error.valor));
    cierra(j.que === "bien", "calcular", { titulo: TITULOS[j.que], html, abre: j.que === "mal" }, { seguridad, ...(error && { error }) });
  };
  const abierta = !p.respuesta && !p.opciones, clase = p.opciones ? "elegir" : p.respuesta ? "calcular" : "demostrar";
  return <div className="rep-problema" ref={raiz} tabIndex={-1}>
    {!p.html.trim() && <h3 dangerouslySetInnerHTML={{ __html: p.titulo }} />}
    <Html html={p.html} />
    <Contexto f={f} p={p} />
    {pide && <Campo id={`${clave}-r`} clave={pide} texto={texto} pon={(t) => { ponTexto(t); avisa(null); }} comprueba={() => responde("creo")} sinBoton fijo={ya} />}
    {p.opciones && <div className="opciones">{orden.map((i) => <button key={i} type="button" disabled={ya} className={`b dos ${ya && i === 0 ? "buena" : ""}`} aria-pressed={toca === i} onClick={() => { ponToca(i); avisa(null); }}><span className="o" dangerouslySetInnerHTML={{ __html: p.opciones![i].html }} />{ya && (i === 0 || i === toca) && <Marca bien={i === 0} />}</button>)}</div>}
    <div role="status">{aviso && <div className="dicho"><b>{aviso.titulo}</b><div className="aviso">{aviso.html}</div></div>}</div>
    {!ya && !abierta && <div className="rep-seguridad"><p className="rotulo" id="rep-seguridad">Seguridad de la respuesta</p><div className="fila" role="group" aria-labelledby="rep-seguridad">{NIVELES.map(([k, r]) => <Boton key={k} onClick={() => responde(k)}>{r}</Boton>)}<Boton onClick={() => cierra(false, clase, { titulo: "Sin respuesta", html: "", abre: true })}>No lo sé</Boton></div></div>}
    {!ya && abierta && !ve && <div className="fila" style={{ marginTop: 24 }}><Boton principal onClick={() => ponVe(true)}>Ver la solución</Boton></div>}
    {abierta && (ve || ya) && <Solucion f={f} p={p} />}
    {!ya && abierta && ve && <div className="rep-seguridad"><p className="rotulo" id="rep-seguridad">Resultado al comparar con la solución</p><div className="fila" role="group" aria-labelledby="rep-seguridad"><Boton onClick={() => cierra(true, clase, { titulo: "Resuelto", html: "", abre: false })}>Resuelto sin ayuda</Boton><Boton onClick={() => cierra(false, clase, { titulo: "Por revisar", html: "", abre: false })}>Por revisar</Boton></div></div>}
  </div>;
}

/** La solución, con las partes del teorema que cita. */
export const Solucion = ({ f, p }: { f: Ficha; p: Problema }) => <div className="ayuda"><h4>Solución</h4><Html html={p.solucion} />{citadas(p.solucion, f).map((y) => <div className="citada" key={y.titulo}><Html html={y.titulo} como="h4" clase="" /><Html html={y.html} /></div>)}</div>;
