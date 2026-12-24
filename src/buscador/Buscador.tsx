import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { asignadas, SIN_ABRIR, sinAbrir } from "../avance/eventos";
import { fichas } from "../catalogo";
import { ve } from "../comun/piezas";
import { useDespues } from "../comun/ritmo";
import { armaBuscador, type Respuesta } from "./buscar";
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
const VACIA = vista("", () => { throw new Error("sin consulta"); }, false);

export function Buscador({ abierto, cierra }: { abierto: boolean; cierra: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), [q, pon] = useState(""), [i, ponI] = useState(0), [quieta, ponQuieta] = useState(""), { eventos } = useAvance(), consulta = useDeferredValue(q);
  const propio = useMemo(() => {
    const notas: Record<string, string> = {}, propios: Record<string, string[]> = {};
    for (const e of eventos) { if (e.tipo === "nota") notas[e.ficha] = `${notas[e.ficha] ?? ""} ${e.texto}`; }
    for (const [t, ficha] of asignadas(eventos)) if (ficha) (propios[ficha] ??= []).push(t);
    return JSON.stringify([notas, propios]);
  }, [eventos]);
  useDespues(() => avanza(de(propio)), propio);
  useEffect(() => { const t = setTimeout(() => ponQuieta(q), PAUSA); return () => clearTimeout(t); }, [q]);
  const con = quieta === consulta, { grupos, filas, anotable } = useMemo(() => (abierto && consulta.trim() ? vista(consulta, listo(propio), con) : VACIA), [abierto, propio, consulta, con]);
  useEffect(() => { const d = ref.current!; if (abierto && !d.open) { pon(""); d.showModal(); } else if (!abierto && d.open) d.close(); }, [abierto]);
  useEffect(() => ponI(0), [consulta, filas[0]?.ruta]);
  useEffect(() => { document.getElementById(`h-${i}`)?.scrollIntoView({ block: "nearest" }); }, [i]); // la elegida con las flechas siempre se ve
  const abre = (r: string) => { cierra(); ve(r); };
  const sin = consulta.trim().length > 2 && filas.length === 0;
  // Al cerrar ya no hay resultados a la vista, así que se anota lo último que se vio con el buscador abierto.
  const anotar = useRef<{ texto: string; sin: boolean } | null>(null);
  useEffect(() => { if (abierto) anotar.current = consulta === q && consulta.trim().length > 2 && (sin || anotable) ? { texto: consulta.trim().slice(0, 200), sin } : null; }, [abierto, sin, anotable, consulta, q]);
  const alCerrar = () => {
    const a = anotar.current;
    anotar.current = null;
    if (a?.sin) anota({ tipo: "busqueda", texto: a.texto });
    else if (a && !sinAbrir(eventos).includes(a.texto)) anota({ tipo: "ajuste", clave: SIN_ABRIR + a.texto, valor: "1" });
    cierra();
  };
  const elige = (r: string) => { anotar.current = null; abre(r); };
  let k = -1;
  const renglon = (h: Fila) => { const n = (k += 1); return <button type="button" role="option" key={h.ruta} id={`h-${n}`} aria-selected={n === i} tabIndex={-1} onMouseMove={() => ponI(n)} onClick={() => elige(h.ruta)}>
    <b>{h.titulo}</b> <span className="donde">{h.lado}</span>{h.en && <span className="en" lang="en">{h.en}</span>}{h.dice && <span className="r" dangerouslySetInnerHTML={{ __html: h.dice }} />}{h.motivo && <span className="motivo">{h.motivo}</span>}
  </button>; };
  return <dialog ref={ref} className="buscador" aria-label="Buscar" onClose={alCerrar} onClick={(e) => { if (e.target === ref.current) cierra(); }}>
    <div className="busca-campo"><input className="campo" role="combobox" aria-expanded={filas.length > 0} aria-controls="hall" aria-activedescendant={filas.length ? `h-${i}` : undefined} aria-label="Busca un concepto, un símbolo o una pregunta" placeholder="Concepto, símbolo o pregunta" value={q} autoFocus autoComplete="off" spellCheck={false} onChange={(e) => pon(e.target.value)}
      onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (filas.length) ponI((i + (e.key === "ArrowDown" ? 1 : filas.length - 1)) % filas.length); } if (e.key === "Enter") {
        e.preventDefault();
        // Si se escribió y se pulsó Enter casi a la vez, la lista todavía es la de antes: se busca lo que dice el campo.
        const t = e.currentTarget.value, r = (t === consulta ? filas[i] : t.trim() ? vista(t, listo(propio), false).filas[0] : undefined)?.ruta;
        if (r) elige(r);
      } }} /><button type="button" className="cerrar" onClick={cierra}>Cerrar</button></div>
    <div className="hall" id="hall" role="listbox" aria-label="Resultados">{grupos.map((g) => <div key={g.clave} className={g.clave} role="group" aria-label={g.rotulo ?? "Fichas"}>{g.rotulo && <p className="rotulo" aria-hidden="true">{g.rotulo}</p>}{g.filas.map(renglon)}</div>)}</div>
    <p className={sin ? "aviso sin" : "solo-voz"} role="status">{sin ? "No hay resultados. La búsqueda queda en Ajustes, donde puedes asignarle una ficha." : con && filas.length ? `${filas.length} ${filas.length === 1 ? "resultado" : "resultados"}` : ""}</p>
    {!q && <p className="menor ayuda">Acepta preguntas, como "cuánta gente encuesto", nombres en inglés, símbolos, fórmulas como s/√n y funciones de R.</p>}
  </dialog>;
}
