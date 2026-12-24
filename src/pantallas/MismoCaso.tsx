import { useState } from "react";
import parecidos from "../../contenido/parecidos.json";
import { Boton, ve } from "../comun/piezas";
import { nombre } from "./Secciones";

type Grupo = (typeof parecidos)[number] & { real?: number };
/** El caso que comparten una ficha y los conceptos con los que se confunde. */
export const grupoDe = (id: string) => (parecidos as Grupo[]).find((g) => g.fichas.includes(id));

/** Varios conceptos con los mismos datos. Primero se pregunta qué cambia; al responder se puede mover el caso. */
export function MismoCaso({ g, id }: { g: Grupo; id: string }) {
  const [i, ponI] = useState(0), [dicha, ponDicha] = useState<number | null>(null), [abierta, ponAbierta] = useState(false);
  const { desde, hasta, marcas, de } = g.escala, x = (v: number) => (100 * (v - desde)) / (hasta - desde);
  return <section id="s-mismo" className="banda mismo"><div className="ancho"><h2>{g.titulo}</h2>
    <p className="leer">{g.caso}</p>
    <div className="escena">
      <div className="mando-caso"><p>{g.mando}</p>{abierta ? <div className="fila" role="group" aria-label={g.mando}>{g.opciones.map((o, k) => <Boton key={o} className="dos" aria-pressed={k === i} onClick={() => ponI(k)}>{o}</Boton>)}</div> : <b>{g.opciones[i]}</b>}</div>
      <dl>{g.filas.map((f) => <div key={f.nombre}><dt>{f.nombre}</dt><dd>{f.valores[i]}</dd>
        <dd className="pista-caso" aria-hidden="true">{g.real !== undefined && <i className="real" style={{ left: `${x(g.real)}%` }} />}<b className={f.de[i] === f.a[i] ? "punto" : ""} style={{ left: `${x(f.de[i])}%`, right: `${100 - x(f.a[i])}%`, background: `var(--dato-${f.color})` }} /></dd></div>)}</dl>
      <div className="regla-caso" aria-hidden="true">{marcas.map((m) => <span key={m} style={{ left: `${x(m)}%` }}>{m}</span>)}</div>
      <p className="unidad">{de === "%" ? "En porcentaje" : `En ${de}`}{g.real !== undefined && ". La línea roja es el valor real"}</p>
    </div>
    <div className="responde"><p className="leer">{g.pregunta}</p>
      <div className="opciones">{g.respuestas.map((r, k) => <Boton key={r} className="dos" aria-pressed={dicha === k} onClick={() => { ponDicha(k); ponAbierta(true); }}>{r}</Boton>)}</div>
      {!abierta && <Boton onClick={() => ponAbierta(true)}>Leer la explicación</Boton>}
      <div aria-live="polite">{abierta && <div className="dicho">{dicha !== null && <b>{dicha === g.bien ? "Bien" : `Todavía no. La respuesta es "${g.respuestas[g.bien]}"`}</b>}<p className="leer">{g.explica}</p></div>}</div>
    </div>
    <dl className="nota">{g.filas.map((f) => <div key={f.nombre}><dt>{f.nombre}</dt><dd>{f.dice}</dd></div>)}</dl>
    <div className="fila otras">{g.fichas.filter((f) => f !== id).map((f) => <Boton key={f} onClick={() => ve(`/ficha/${f}`)}>{nombre(f)}</Boton>)}</div>
  </div></section>;
}
