import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { asignadas } from "../avance/eventos";
import { CAPITULOS, dinamicas, fichas, guias, historias, porId } from "../catalogo";
import { ve } from "../comun/piezas";
import { useDespues } from "../comun/ritmo";
import { armaBuscador, creaBuscador, llano } from "./buscar";

type Otra = { ruta: string; titulo: string; clase: string; dice: string; claves: string };
const OTRAS: Otra[] = [
  ...guias.map((g) => ({ ruta: `/guia/${g.id}`, titulo: g.titulo, clase: "Guía de trabajo", dice: "", claves: [g.titulo, ...g.preguntas].join(" ") })),
  ...historias.map((h) => ({ ruta: `/historia/${h.id}`, titulo: h.titulo, clase: `Historia, ${h.cuando}`, dice: h.linea, claves: `${h.titulo} ${h.linea} ${h.lugar} ${h.html.replace(/<[^>]+>/g, " ")}` })),
  ...dinamicas.map((d) => ({ ruta: `/laboratorio/${d.id}`, titulo: d.titulo, clase: `Laboratorio, capítulo ${d.capitulo}`, dice: d.linea, claves: `laboratorio dinámica juego ${d.titulo} ${d.linea} ${d.fichas.map((x) => porId.get(x)!.titulo).join(" ")}` })),
];

/** Guías, historias y dinámicas que tienen casi todas las palabras. */
function otras(q: string) {
  const p = llano(q).split(/\s+/).filter((x) => x.length > 3);
  return p.length ? OTRAS.map((x) => ({ x, n: p.filter((y) => llano(x.claves).includes(y)).length })).filter((x) => x.n >= Math.max(1, Math.ceil(p.length * 0.6))).sort((a, b) => b.n - a.n).slice(0, 3) : [];
}
let deFabrica: ((q: string) => string[]) | undefined;
/** Si una búsqueda anotada de verdad no encuentra nada. Antes se anotaban también algunas con resultado. */
export const sinResultado = (q: string) => (deFabrica ??= creaBuscador(fichas))(q).length === 0 && otras(q).length === 0;

/** El índice de búsqueda se arma por partes, un poco después de abrir, y se rehace solo si cambian tus notas o tus otros nombres. */
type Indice = { con: string; pasos: ReturnType<typeof armaBuscador>; busca?: (q: string) => string[] };
let indice: Indice | null = null;
const de = (con: string) => (indice?.con === con ? indice : (indice = { con, pasos: armaBuscador(fichas, ...(JSON.parse(con) as [Record<string, string>, Record<string, string[]>])) }));
/** Un paso más. Dice si ya terminó. */
const avanza = (x: Indice) => { if (!x.busca) { const r = x.pasos.next(); if (r.done) x.busca = r.value; } return Boolean(x.busca); };
const listo = (con: string) => { const x = de(con); while (!avanza(x)); return x.busca!; };

export function Buscador({ abierto, cierra }: { abierto: boolean; cierra: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), [q, pon] = useState(""), [i, ponI] = useState(0), { eventos } = useAvance(), consulta = useDeferredValue(q);
  const propio = useMemo(() => {
    const notas: Record<string, string> = {}, propios: Record<string, string[]> = {};
    for (const e of eventos) { if (e.tipo === "nota") notas[e.ficha] = `${notas[e.ficha] ?? ""} ${e.texto}`; }
    for (const [t, ficha] of asignadas(eventos)) if (ficha) (propios[ficha] ??= []).push(t);
    return JSON.stringify([notas, propios]);
  }, [eventos]);
  useDespues(() => avanza(de(propio)), propio);
  const hall = useMemo(() => {
    const g = otras(consulta);
    return [...(abierto ? listo(propio)(consulta) : []).slice(0, 7).map((id) => ({ ruta: `/ficha/${id}`, f: porId.get(id)!, g: undefined })), ...g.map(({ x }) => ({ ruta: x.ruta, f: undefined, g: x }))];
  }, [abierto, propio, consulta]);
  useEffect(() => { const d = ref.current!; if (abierto && !d.open) { pon(""); d.showModal(); } else if (!abierto && d.open) d.close(); }, [abierto]);
  useEffect(() => ponI(0), [consulta]);
  const lista = useRef<HTMLUListElement>(null);
  useEffect(() => { lista.current?.children[i]?.scrollIntoView({ block: "nearest" }); }, [i]); // la elegida con las flechas siempre se ve
  const abre = (r: string) => { cierra(); ve(r); };
  const sin = consulta.trim().length > 2 && hall.length === 0;
  // Al cerrar ya no hay resultados a la vista, así que se anota lo último que se vio con el buscador abierto.
  const anotar = useRef("");
  useEffect(() => { if (abierto) anotar.current = sin && consulta === q ? consulta.trim() : ""; }, [abierto, sin, consulta, q]);
  return <dialog ref={ref} className="buscador" aria-label="Buscar" onClose={() => { if (anotar.current) anota({ tipo: "busqueda", texto: anotar.current.slice(0, 200) }); anotar.current = ""; cierra(); }} onClick={(e) => { if (e.target === ref.current) cierra(); }}>
    <input className="campo" role="combobox" aria-expanded={hall.length > 0} aria-controls="hall" aria-activedescendant={hall.length ? `h-${i}` : undefined} aria-label="Busca un concepto, un símbolo o una pregunta" placeholder="Concepto, símbolo o pregunta" value={q} autoFocus onChange={(e) => pon(e.target.value)}
      onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (hall.length) ponI((i + (e.key === "ArrowDown" ? 1 : hall.length - 1)) % hall.length); } if (e.key === "Enter") {
        e.preventDefault();
        // Si se escribió y se pulsó Enter casi a la vez, la lista todavía es la de antes: se busca lo que dice el campo.
        const t = e.currentTarget.value, r = t === consulta ? hall[i]?.ruta : [...listo(propio)(t).slice(0, 1).map((id) => `/ficha/${id}`), ...otras(t).map(({ x }) => x.ruta)][0];
        if (r) { anotar.current = ""; abre(r); }
      } }} />
    <ul ref={lista} className="hall" id="hall" role="listbox">{hall.map((h, k) => <li key={h.ruta} role="presentation"><button type="button" role="option" id={`h-${k}`} aria-selected={k === i} tabIndex={-1} onMouseMove={() => ponI(k)} onClick={() => abre(h.ruta)}>{h.f ? <><b>{h.f.titulo}</b><span className="en">{h.f.en ? <i lang="en" style={{ fontStyle: "normal" }}>{h.f.en}</i> : ""} Capítulo {h.f.cap}</span><span className="r" dangerouslySetInnerHTML={{ __html: h.f.escrita ? h.f.respuesta : `Por escribir. Es del capítulo ${CAPITULOS[h.f.cap - 1].titulo}.` }} /></> : <><b>{h.g?.titulo}</b><span className="en">{h.g?.clase}</span>{h.g?.dice && <span className="r">{h.g.dice}</span>}</>}</button></li>)}</ul>
    {sin && <p className="aviso" style={{ padding: 20 }}>No hay resultados. La búsqueda queda en Ajustes, donde puedes asignarle una ficha.</p>}
    {!q && <p className="menor" style={{ padding: 20 }}>Acepta preguntas, como "cuánta gente encuesto", nombres en inglés y símbolos como s² o ρ.</p>}
  </dialog>;
}
