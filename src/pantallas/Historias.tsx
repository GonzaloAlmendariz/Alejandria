import { CAPITULOS, dinamicas, historias, parteDe, porId } from "../catalogo";
import { Boton, Html, ve } from "../comun/piezas";

/** Lámina de cierre de un capítulo: el año en grande y una línea. */
export function Laminas({ cap }: { cap: number }) {
  return <>{historias.filter((h) => h.capitulos.includes(cap)).map((h) => <section key={h.id} className={`lamina ${parteDe(cap).clave}`}><div className="banda"><div className="ancho">
    <p className="anio" aria-hidden="true">{h.anio}</p><div><p className="de">Una historia, {h.cuando}</p><h2>{h.titulo}</h2><p className="aviso" style={{ margin: "12px 0 20px" }}>{h.linea}</p><Boton onClick={() => ve(`/historia/${h.id}`)}>Leer la historia</Boton></div>
  </div></div></section>)}</>;
}

/** Entrada a las dinámicas del capítulo, antes de los problemas revueltos. */
export function DelLaboratorio({ cap }: { cap: number }) {
  const l = dinamicas.filter((d) => d.capitulo === cap);
  return l.length ? <section className="banda"><div className="ancho"><h2>En el laboratorio</h2><ul className="lista">{l.map((d) => <li key={d.id}><a className="item" href={`#/laboratorio/${d.id}`}><b>{d.titulo}</b><span className="r">{d.linea}</span><span className="menor">Apuestas primero</span></a></li>)}</ul></div></section> : null;
}

export function Historia({ id }: { id: string }) {
  const h = historias.find((x) => x.id === id);
  if (!h) return <div className="banda"><div className="ancho"><h1>No existe esa historia</h1></div></div>;
  const i = historias.indexOf(h), sigue = historias[(i + 1) % historias.length];
  return <article>
    <div className={`lamina ${h.capitulos.length ? parteDe(h.capitulos[0]).clave : "estadistica"}`}><div className="banda"><div className="ancho"><p className="anio" aria-hidden="true">{h.anio < 0 ? "a. C." : h.anio}</p><div><p className="de">{h.lugar}, {h.cuando.toLowerCase()}</p><h1>{h.titulo}</h1></div></div></div></div>
    <div className="banda"><div className="ancho"><div className="sec"><Html html={h.html} /><div style={{ display: "grid", gap: 24, alignContent: "start" }}>
      <aside className="margen"><h4>Qué te queda</h4><Html html={h.queda} clase="" /></aside>
      <aside className="margen"><h4>{h.duda.titulo}</h4><Html html={h.duda.html} clase="" /></aside>
      <aside className="margen fuentes"><h4>Fuentes</h4><Html html={h.fuentes} clase="" /></aside></div></div>
      <div className="fila" style={{ marginTop: 40 }}>{h.fichas.map((x) => <Boton key={x} principal onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}{h.capitulos.map((c) => <Boton key={c} onClick={() => ve(`/capitulo/${c}`)}>Capítulo {c}: {CAPITULOS[c - 1].titulo}</Boton>)}<Boton onClick={() => ve(`/historia/${sigue.id}`)}>Otra historia: {sigue.titulo}</Boton></div>
    </div></div>
  </article>;
}
