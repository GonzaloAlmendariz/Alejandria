import { useAvance } from "../avance/almacen";
import { useState } from "react";
import { avanceDe } from "../avance/eventos";
import { mezcla } from "../comun/numeros";
import { useFoco, useRecuerdo } from "../comun/ritmo";
import { CAPITULOS, parteDe, porId } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { baja, Boton, Html, Portada, ve } from "../comun/piezas";
import { Figura } from "../figuras";
import { DelLaboratorio, Laminas } from "./Historias";
import { Mezcla } from "./Mezcla";
import type { Capitulo as Pagina } from "../tipos";

const DICE = { "sin ver": "", vista: "Vista", "en marcha": "En curso", "por afirmar": "Por consolidar", dominada: "Dominada" };

export function Capitulo({ n }: { n: number }) {
  const c = CAPITULOS[n - 1], { eventos } = useAvance();
  if (!c) return <NoEncontrada titulo="Capítulo no encontrado" causa="Los capítulos van del 1 al 20." />;
  const parte = parteDe(n), g = c.pagina, sin = c.fichas.filter((f) => !f.escrita).length;
  return <article data-capitulo={n}>
    <div className={`cap-ab ${parte.clave}`}><div className="banda"><div className="ancho"><div><p className="de">Capítulo {n}, {parte.titulo}</p><h1>{c.titulo}</h1>{g && <Html html={g.pregunta} clase="entrada" como="p" />}</div><Portada n={n} /></div></div></div>
    {g?.texto && <div className="banda" style={{ paddingBottom: 0 }}><div className="ancho"><h2>Presentación</h2><div style={{ marginTop: 16 }}><Html html={g.texto} /></div></div></div>}
    <div className="banda"><div className="ancho"><h2>Fichas</h2>{sin > 0 && <div className="borrador" style={{ marginTop: 20, maxWidth: 592 }}><b>Capítulo sin terminar</b><p className="aviso">{sin === c.fichas.length ? "Sus fichas todavía no están escritas." : `Faltan ${sin} de ${c.fichas.length} fichas.`}</p></div>}
      <ol className="lista">{c.fichas.map((f) => <li key={f.id}><a className="item" href={`#/ficha/${f.id}`}><b>{f.titulo}</b><span className="r" dangerouslySetInnerHTML={{ __html: f.escrita ? f.respuesta : "Por escribir." }} /><span className="menor">{f.borrador ? "Borrador" : f.escrita ? f.completa ? "Ficha completa" : "Ficha breve" : ""}<br />{DICE[avanceDe(f.id, eventos, f.clases).estado]}</span></a></li>)}</ol>
    </div></div>
    {g && g.entrada.length > 0 && <Entrada g={g} />}
    {g?.secciones.map((s, i) => s.tipo === "figura" ? <section className="escena" key={i}><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /><Figura nombre={s.figura} cap={n} /></div></div></section>
      : <section className="banda" key={i}><div className="ancho"><h2>{s.titulo}</h2><div className="sec"><Html html={s.html} />{s.margen.map((m, k) => <aside className="margen" key={k}><h4>{m.titulo}</h4><Html html={m.html} clase="" /></aside>)}</div></div></section>)}
    <DelLaboratorio cap={n} />
    {sin < c.fichas.length && <Mezcla cap={n} />}
    <Laminas cap={n} />
    <div className="banda"><div className="ancho fila">{n > 1 && <Boton onClick={() => ve(`/capitulo/${n - 1}`)}>Capítulo {n - 1}</Boton>}{n < 20 && <Boton principal onClick={() => ve(`/capitulo/${n + 1}`)}>Capítulo {n + 1}: {CAPITULOS[n].titulo}</Boton>}</div></div>
  </article>;
}

/** Cinco preguntas que dicen dónde detenerse. No cuentan como avance. */
function Entrada({ g }: { g: Pagina }) {
  const otroOrden = () => g.entrada.map((x) => mezcla(x.o.length));
  const [i, pon] = useRecuerdo(`entrada-${g.n}`, 0, true), [voto, ponVoto] = useRecuerdo(`entrada-voto-${g.n}`, -1, true), [fallas, ponFallas] = useRecuerdo<string[]>(`entrada-fallas-${g.n}`, [], true), [primero] = useState(otroOrden), [ordenes, ponOrdenes] = useRecuerdo(`entrada-orden-${g.n}`, primero, true);
  const pregunta = useFoco<HTMLDivElement>(i), dicho = useFoco<HTMLDivElement>(voto >= 0 ? i : -1);
  // La prueba no cubre todo el capítulo en la mayoría de los casos: se dice qué quedó fuera.
  const cubre = new Set(g.entrada.map((x) => x.ficha)), delCap = CAPITULOS[g.n - 1].fichas, fuera = delCap.filter((f) => !cubre.has(f.id)), dentro = delCap.length - fuera.length;
  const q = g.entrada[i], orden = ordenes[i] ?? [], van = [...new Set(fallas)];
  return <section className="prob" id="entrada"><div className="banda"><div className="ancho"><h2>Prueba de entrada</h2><p className="leer" style={{ marginTop: 12 }}>Son {g.entrada.length} preguntas cortas. El resultado señala las fichas que conviene estudiar con más detalle.</p>
    {q ? <div ref={pregunta} style={{ marginTop: 24, maxWidth: 592 }}><p className="menor">Pregunta {i + 1} de {g.entrada.length}</p><Html html={q.p} clase="leer" /><div className="opciones">{orden.map((k) => <button type="button" key={k} className="b dos" disabled={voto >= 0} aria-pressed={voto === k} onClick={() => { ponOrdenes(ordenes); ponVoto(k); if (k) ponFallas([...fallas, q.ficha]); }} dangerouslySetInnerHTML={{ __html: q.o[k] }} />)}</div>
      <div aria-live="polite">{voto >= 0 && <div ref={dicho} className="dicho"><b>{voto === 0 ? "Bien" : "No es esa"}</b><Html html={`${voto === 0 ? "" : `La respuesta es: ${q.o[0]}. `}${q.x}`} clase="aviso" /></div>}</div>{voto >= 0 && <Boton principal style={{ marginTop: 16 }} onClick={() => { pon(i + 1); ponVoto(-1); }}>{i + 1 < g.entrada.length ? "Siguiente" : "Ver el resultado"}</Boton>}</div>
      : <div ref={pregunta} style={{ marginTop: 24 }}><p className="leer">{van.length ? "Fichas para estudiar con más detalle:" : "Todas las respuestas son correctas."} {!van.length && (fuera.length ? `La prueba cubre ${dentro} de las ${delCap.length} fichas, que pueden servir de repaso.` : "El capítulo puede servir de repaso.")}</p><div className="fila" style={{ marginTop: 16 }}>{van.map((x) => <Boton principal key={x} onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)?.titulo}</Boton>)}<Boton onClick={() => { pon(0); ponFallas([]); ponVoto(-1); ponOrdenes(otroOrden()); baja("entrada"); }}>Volver a empezar</Boton></div>{fuera.length > 0 && <><p className="leer" style={{ marginTop: 24 }}>La prueba no incluye estas fichas del capítulo:</p><div className="fila" style={{ marginTop: 12 }}>{fuera.map((x) => <Boton key={x.id} onClick={() => ve(`/ficha/${x.id}`)}>{x.titulo}</Boton>)}</div></>}</div>}
  </div></div></section>;
}
