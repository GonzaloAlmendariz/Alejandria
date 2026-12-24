import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { asignadas, SIN_ABRIR, sinAbrir } from "../avance/eventos";
import { fichas, porId } from "../catalogo";
import { Boton, Copiable, ve } from "../comun/piezas";
import { nuevoCamino, useDespues } from "../comun/ritmo";
import { armaBuscador, type Respuesta } from "./buscar";
import { CUENTAS, resultado } from "../comun/cuentas";
import { llenaCalculadora, Llenada } from "../pantallas/Calculadora";
import { creaCalcula } from "./calcula";
import { vista, type Fila } from "./filas";

/** El índice de búsqueda se arma por partes, un poco después de abrir, y se rehace solo si cambian tus notas o tus otros nombres. */
type Indice = { con: string; pasos: ReturnType<typeof armaBuscador>; busca?: (q: string) => Respuesta };
let indice: Indice | null = null;
const de = (con: string) => (indice?.con === con ? indice : (indice = { con, pasos: armaBuscador(fichas, ...(JSON.parse(con) as [Record<string, string>, Record<string, string[]>])) }));
/** Un paso más. Dice si ya terminó. */
const avanza = (x: Indice) => { if (!x.busca) { const r = x.pasos.next(); if (r.done) x.busca = r.value; } return Boolean(x.busca); };
const listo = (con: string) => { const x = de(con); while (!avanza(x)); return x.busca!; };
/** Cuánto se espera sin teclas antes de mostrar los significados de una palabra. */
const PAUSA = 400;
const calcula = creaCalcula(fichas, CUENTAS);
/** El campo que se tocó para abrir el buscador, si hubo uno: el buscador se abre ahí mismo. Safari no enfoca los botones al tocarlos. */
let tocado: HTMLElement | null = null;
document.addEventListener("click", (e) => { tocado = (e.target as Element).closest<HTMLElement>("button.campo"); setTimeout(() => { tocado = null; }); }, true);
/** Espacio mínimo que necesitan los resultados debajo del campo. */
const BAJO = 420;
const VACIA = vista("", () => { throw new Error("sin consulta"); }, false);

export function Buscador({ abierto, cierra }: { abierto: boolean; cierra: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), volver = useRef<HTMLElement | null>(null), [q, pon] = useState(""), [i, ponI] = useState(0), [quieta, ponQuieta] = useState(""), { eventos } = useAvance(), consulta = useDeferredValue(q);
  const propio = useMemo(() => {
    const notas: Record<string, string> = {}, propios: Record<string, string[]> = {};
    for (const e of eventos) { if (e.tipo === "nota") notas[e.ficha] = `${notas[e.ficha] ?? ""} ${e.texto}`; }
    for (const [t, ficha] of asignadas(eventos)) if (ficha) (propios[ficha] ??= []).push(t);
    return JSON.stringify([notas, propios]);
  }, [eventos]);
  useDespues(() => avanza(de(propio)), propio);
  useEffect(() => { const t = setTimeout(() => ponQuieta(q), PAUSA); return () => clearTimeout(t); }, [q]);
  const con = quieta === consulta;
  const [mano, ponMano] = useState<{ q: string; x: Record<string, string>; van: string[] } | null>(null);
  const leida = useMemo(() => (abierto ? calcula(consulta) : null), [abierto, consulta]), suya = leida && mano?.q === consulta ? mano : null;
  const cuenta = leida && { ...leida, x: suya?.x ?? leida.x, ejemplos: leida.ejemplos.filter((k) => !suya?.van.includes(k)) }, da = cuenta && resultado(cuenta.cual, cuenta.x).r;
  const { grupos, filas, anotable } = useMemo(() => (abierto && consulta.trim() ? vista(leida ? porId.get(leida.ficha)!.titulo : consulta, listo(propio), con && !leida) : VACIA), [abierto, propio, consulta, con, leida]);
  useEffect(() => { const d = ref.current!; if (!abierto) { if (d.open) d.close(); return; }
    if (d.open) return;
    const campo = tocado, r = campo?.getBoundingClientRect();
    volver.current = campo; pon(""); d.classList.remove("en-campo", "sube"); d.showModal();
    if (!r) return;
    if (matchMedia("(pointer:coarse),(max-width:600px)").matches) { d.style.setProperty("--desde", `${r.top - d.getBoundingClientRect().top}px`); d.classList.add("sube"); }
    else if (r.top >= 0 && r.top + BAJO <= innerHeight) { for (const [k, v] of [["--x", r.left], ["--y", r.top], ["--w", r.width]] as const) d.style.setProperty(k, `${v}px`); d.classList.add("en-campo"); }
  }, [abierto]);
  useEffect(() => ponI(0), [consulta, filas[0]?.ruta]);
  useEffect(() => { document.getElementById(`h-${i}`)?.scrollIntoView({ block: "nearest" }); }, [i]); // la elegida con las flechas siempre se ve
  const abre = (r: string) => { cierra(); nuevoCamino(r); ve(r); };
  const sin = consulta.trim().length > 2 && filas.length === 0;
  // Al cerrar ya no hay resultados a la vista, así que se anota lo último que se vio con el buscador abierto.
  const anotar = useRef<{ texto: string; sin: boolean } | null>(null);
  useEffect(() => { if (abierto) anotar.current = consulta === q && consulta.trim().length > 2 && !leida && (sin || anotable) ? { texto: consulta.trim().slice(0, 200), sin } : null; }, [abierto, sin, anotable, consulta, q, leida]);
  const alCerrar = () => {
    const a = anotar.current;
    anotar.current = null;
    if (a?.sin) anota({ tipo: "busqueda", texto: a.texto });
    else if (a && !sinAbrir(eventos).includes(a.texto)) anota({ tipo: "ajuste", clave: SIN_ABRIR + a.texto, valor: "1" });
    if (volver.current?.isConnected) volver.current.focus({ preventScroll: true });
    volver.current = null;
    cierra();
  };
  /** Si se abre la ficha de la cuenta, sus números van con ella. */
  const elige = (r: string) => { anotar.current = volver.current = null; if (cuenta && typeof da !== "string" && r === `/ficha/${cuenta.ficha}`) llenaCalculadora(cuenta.cual, cuenta.x); abre(r); };
  let k = -1;
  const renglon = (h: Fila) => { const n = (k += 1); return <button type="button" role="option" key={h.ruta} id={`h-${n}`} aria-selected={n === i} tabIndex={-1} onMouseMove={() => ponI(n)} onClick={() => elige(h.ruta)}>
    <b>{h.titulo}</b> <span className="donde">{h.lado}</span>{h.en && <span className="en" lang="en">{h.en}</span>}{h.dice && <span className="r" dangerouslySetInnerHTML={{ __html: h.dice }} />}{h.motivo && <span className="motivo">{h.motivo}</span>}
  </button>; };
  return <dialog ref={ref} className="buscador" aria-label="Buscar" onClose={alCerrar} onClick={(e) => { if (e.target === ref.current) cierra(); }}>
    <div className="busca-campo"><input className="campo" role="combobox" aria-expanded={filas.length > 0} aria-controls="hall" aria-activedescendant={filas.length ? `h-${i}` : undefined} aria-label="Busca un concepto, un símbolo o una pregunta" placeholder="Concepto, símbolo o pregunta" value={q} autoFocus autoComplete="off" spellCheck={false} onChange={(e) => pon(e.target.value)}
      onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (filas.length) ponI((i + (e.key === "ArrowDown" ? 1 : filas.length - 1)) % filas.length); } if (e.key === "Enter") {
        e.preventDefault();
        // Si se escribió y se pulsó Enter casi a la vez, la lista todavía es la de antes: se busca lo que dice el campo.
        const t = e.currentTarget.value, otra = t === consulta ? null : calcula(t);
        if (otra && !otra.dudas.length) llenaCalculadora(otra.cual, otra.x);
        const r = otra ? `/ficha/${otra.ficha}` : (t === consulta ? filas[i] : t.trim() ? vista(t, listo(propio), false).filas[0] : undefined)?.ruta;
        if (r) elige(r);
      } }} /><button type="button" className="cerrar" onClick={cierra}>Cerrar</button></div>
    {cuenta && (con || !cuenta.dudas.length) && <div className={`calculada${cuenta.dudas.length > 0 && !suya ? " duda" : ""}`}><p className="rotulo">{porId.get(cuenta.ficha)!.titulo}</p>
      {cuenta.dudas.length > 0 && typeof da === "string" && <p className="aviso">Falta indicar a qué dato corresponde {cuenta.dudas.join(" y ")}. Escríbelo en su campo.</p>}
      <Llenada cual={cuenta.cual} x={cuenta.x} ejemplos={cuenta.ejemplos} alCambiar={(x, k) => ponMano({ q: consulta, x, van: [...(suya?.van ?? []), k] })} />
      {da && typeof da !== "string" && <div className="fila"><Boton principal onClick={() => elige(`/ficha/${cuenta.ficha}`)}>Abrir la ficha con estos datos</Boton><Copiable texto={`${porId.get(cuenta.ficha)!.titulo}: ${da.valor}. ${da.dice}`} rotulo="Copiar el resultado" /></div>}</div>}
    <div className="hall" id="hall" role="listbox" aria-label="Resultados">{grupos.map((g) => <div key={g.clave} className={g.clave} role="group" aria-label={g.rotulo ?? "Fichas"}>{g.rotulo && <p className="rotulo" aria-hidden="true">{g.rotulo}</p>}{g.filas.map(renglon)}</div>)}</div>
    <p className={sin ? "aviso sin" : "solo-voz"} role="status">{sin ? "No hay resultados. La búsqueda queda en Ajustes, donde puedes asignarle una ficha." : con && filas.length ? `${filas.length} ${filas.length === 1 ? "resultado" : "resultados"}` : ""}</p>
    {!q && <p className="menor ayuda">Acepta preguntas, como "cuánta gente encuesto", nombres en inglés, símbolos, fórmulas como s/√n y funciones de R. También calcula: "deff 1200 20 0.10" o "margen 3 puntos".</p>}
  </dialog>;
}
