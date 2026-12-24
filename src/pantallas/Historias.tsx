import { useEffect, useMemo, useRef, useState, type MouseEvent, type KeyboardEvent } from "react";
import { CAPITULOS, dinamicas, historias, parteDe, porId } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { Boton, Html, ve } from "../comun/piezas";
import { monta } from "../figuras";
import type { Historia as Datos } from "../tipos";

/** Lámina de cierre de un capítulo: el año en grande y una línea. */
export function Laminas({ cap }: { cap: number }) {
  return <>{historias.filter((h) => h.capitulos.includes(cap)).map((h) => <section key={h.id} className={`lamina ${parteDe(cap).clave}`}><div className="banda"><div className="ancho">
    <p className="anio" aria-hidden="true">{h.anio}</p><div><p className="de">Historia, {h.cuando}</p><h2>{h.titulo}</h2><p className="aviso" style={{ margin: "12px 0 20px" }}>{h.linea}</p><Boton onClick={() => ve(`/historia/${h.id}`)}>Leer la historia</Boton></div>
  </div></div></section>)}</>;
}

/** Entrada a las dinámicas del capítulo, antes de los problemas revueltos. */
export function DelLaboratorio({ cap }: { cap: number }) {
  const l = dinamicas.filter((d) => d.capitulo === cap);
  return l.length ? <section className="banda"><div className="ancho"><h2>Laboratorio</h2><ul className="lista">{l.map((d) => <li key={d.id}><a className="item" href={`#/laboratorio/${d.id}`}><b>{d.titulo}</b><span className="r">{d.linea}</span></a></li>)}</ul></div></section> : null;
}

/** Un párrafo del relato. Al tocar un término, su explicación se abre debajo y la lectura sigue en el mismo lugar. */
function Parrafo({ html }: { html: string }) {
  const [id, pon] = useState(""), [abierto, abre] = useState(false), ref = useRef<HTMLDivElement>(null), f = porId.get(id);
  useEffect(() => ref.current!.querySelectorAll<HTMLElement>("[data-termino]").forEach((t) => t.setAttribute("aria-expanded", String(abierto && t.dataset.termino === id))));
  const toca = (e: MouseEvent | KeyboardEvent) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("[data-termino]");
    if (!t || ("key" in e && e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault(); e.stopPropagation(); // aquí no se abre el cuadro de las fichas
    abre(!(abierto && t.dataset.termino === id)); pon(t.dataset.termino!);
  };
  return <div className="parrafo"><div ref={ref} onClick={toca} onKeyDown={toca}><Html html={html} clase="" /></div>
    <div className={`explica${abierto ? " abierta" : ""}`} aria-live="polite" inert={!abierto}><div>{f && <div className="dentro"><Html html={f.respuesta} clase="" /><a href={`#/ficha/${f.id}`}>{f.titulo}</a></div>}</div></div>
  </div>;
}

/** La figura de la historia y, si pide estimar un dato, el resultado que se lee después de comparar. */
function FiguraHistoria({ h }: { h: Datos }) {
  const ref = useRef<HTMLDivElement>(null), [visto, ponVisto] = useState(false);
  useEffect(() => { let quita = () => {}, fuera = false; void import("../figuras/historias").then((m) => { if (!fuera) quita = monta(ref.current!, h.figura === "snow" ? m.snow(ponVisto) : m.tazas); }); return () => { fuera = true; quita(); }; }, [h]);
  return <><div className="escena figura-historia"><div className="figura" ref={ref} /></div>{h.resultado && <div aria-live="polite">{visto && <Html html={h.resultado} clase="" />}</div>}</>;
}

export function Historia({ id }: { id: string }) {
  const h = historias.find((x) => x.id === id);
  if (!h) return <NoEncontrada titulo="Historia no encontrada" causa="Ninguna historia tiene esta dirección." />;
  return <Relato key={id} h={h} />;
}

function Relato({ h }: { h: Datos }) {
  const parrafos = useMemo(() => h.html.split(/(?<=<\/p>)\s*(?=<)/), [h]);
  const i = historias.indexOf(h), sigue = historias[(i + 1) % historias.length];
  return <article>
    <div className={`lamina ${h.capitulos.length ? parteDe(h.capitulos[0]).clave : "estadistica"}`}><div className="banda"><div className="ancho"><p className="anio" aria-hidden="true">{h.anio < 0 ? "a. C." : h.anio}</p><div><p className="de">{h.lugar}, {h.cuando[0].toLowerCase() + h.cuando.slice(1)}</p><h1>{h.titulo}</h1></div></div></div></div>
    <div className="banda"><div className="ancho"><div className="sec"><div className="leer">{parrafos.map((p, k) => <Parrafo key={k} html={p} />)}{h.figura && <FiguraHistoria h={h} />}</div><div style={{ display: "grid", gap: 24, alignContent: "start" }}>
      <aside className="margen"><h4>Idea principal</h4><Html html={h.queda} clase="" /></aside>
      <aside className="margen"><h4>{h.duda.titulo}</h4><Html html={h.duda.html} clase="" /></aside>
      <aside className="margen fuentes"><h4>Fuentes</h4><Html html={h.fuentes} clase="" /></aside></div></div>
      <div className="fila" style={{ marginTop: 40 }}>{h.fichas.map((x) => <Boton key={x} principal onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}{h.capitulos.map((c) => <Boton key={c} onClick={() => ve(`/capitulo/${c}`)}>Capítulo {c}: {CAPITULOS[c - 1].titulo}</Boton>)}<Boton onClick={() => ve(`/historia/${sigue.id}`)}>Historia siguiente: {sigue.titulo}</Boton></div>
    </div></div>
  </article>;
}
