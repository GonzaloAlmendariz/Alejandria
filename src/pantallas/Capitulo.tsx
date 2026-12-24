import { useAvance } from "../avance/almacen";
import { useEffect, useRef, useState } from "react";
import { avanceDe, type Estado } from "../avance/eventos";
import { puntoDePartida } from "../avance/siguiente";
import { mezcla } from "../comun/numeros";
import { useFoco, useHoy, useRecuerdo } from "../comun/ritmo";
import { CAPITULOS, fichas, parteDe, porId, usadoPor, usaDe } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { baja, Boton, Html, Portada, ve } from "../comun/piezas";
import { Figura } from "../figuras";
import { DelLaboratorio, Laminas } from "./Historias";
import { EleccionMetodo } from "./EleccionMetodo";
import { Mezcla } from "./Mezcla";
import type { Capitulo as Pagina } from "../tipos";

const DICE = { "sin ver": "", vista: "Vista", "en marcha": "En curso", "por afirmar": "Por consolidar", dominada: "Dominada" };

export function Capitulo({ n }: { n: number }) {
  const c = CAPITULOS[n - 1], { eventos } = useAvance();
  if (!c) return <NoEncontrada titulo="Capítulo no encontrado" causa="Los capítulos van del 1 al 20." />;
  const parte = parteDe(n), g = c.pagina, sin = c.fichas.filter((f) => !f.escrita).length;
  return <article data-capitulo={n}>
    <div className={`cap-ab ${parte.clave}`}><div className="banda"><div className="ancho"><div><p className="de">Capítulo {n}, {parte.titulo}</p><h1>{c.titulo}</h1>{g && <Html html={g.pregunta} clase="entrada" como="p" />}<Partida n={n} /></div><Portada n={n} /></div></div></div>
    <Barra n={n} partes={[["fichas", "Fichas"], ...(g?.entrada.length ? [["entrada", "Prueba de entrada"]] : []), ...(g?.secciones.length ? [["recorrido", g.secciones.some((x) => x.tipo === "figura") ? "Figuras" : "Lectura"]] : []), ...(sin < c.fichas.length ? [["mezcla", "Problemas"]] : []), ["sigue", n < 20 ? "Capítulos siguientes" : "Capítulo anterior"]] as [string, string][]} />
    {g?.texto && <div className="banda" style={{ paddingBottom: 0 }}><div className="ancho"><h2>Presentación</h2><div style={{ marginTop: 16 }}><Html html={g.texto} /></div></div></div>}
    <div className="banda" id="fichas"><div className="ancho"><h2>Fichas</h2>{sin > 0 && <div className="borrador" style={{ marginTop: 20, maxWidth: 592 }}><b>Capítulo sin terminar</b><p className="aviso">{sin === c.fichas.length ? "Sus fichas todavía no están escritas." : `Faltan ${sin} de ${c.fichas.length} fichas.`}</p></div>}
      <ol className="lista">{c.fichas.map((f) => <li key={f.id}><a className="item" href={`#/ficha/${f.id}`}><b className="con-marca"><Marca estado={avanceDe(f.id, eventos, f.clases).estado} />{f.titulo}</b><span className="r" dangerouslySetInnerHTML={{ __html: f.escrita ? f.respuesta : "Por escribir." }} /><span className="menor">{f.borrador ? "Borrador" : f.escrita ? f.completa ? "Ficha completa" : "Ficha breve" : ""}<br />{DICE[avanceDe(f.id, eventos, f.clases).estado]}</span></a></li>)}</ol>
    </div></div>
    {g && g.entrada.length > 0 && <Entrada g={g} />}
    <div id="recorrido" />
    {g?.secciones.map((s, i) => s.tipo === "figura" ? <section className="escena" key={i}><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /><Figura nombre={s.figura} cap={n} /></div></div></section>
      : <section className="banda" key={i}><div className="ancho"><h2>{s.titulo}</h2><div className="sec"><Html html={s.html} />{s.margen.map((m, k) => <aside className="margen" key={k}><h4>{m.titulo}</h4><Html html={m.html} clase="" /></aside>)}</div></div></section>)}
    <DelLaboratorio cap={n} />
    {sin < c.fichas.length && <Mezcla cap={n} />}
    <EleccionMetodo cap={n} />
    <Laminas cap={n} />
    <Sigue n={n} />
  </article>;
}

/** El avance de una ficha en un cuadro. Siempre va con su nombre escrito al lado o en la misma fila. */
export const Marca = ({ estado }: { estado: Estado }) => <i className={`bloque ${estado === "vista" ? "abierta" : estado.replace(" ", "-")}`} aria-hidden="true" />;

const enLista = (l: number[]) => (l.length > 1 ? `los capítulos ${l.slice(0, -1).join(", ")} y ${l.at(-1)}` : `el capítulo ${l[0]}`);
const ROTULO = { consolidar: "Consolidar", repasar: "Repasar" };

/** En la cabecera: por dónde seguir, cuánto va respondido y qué capítulos hacen falta. */
function Partida({ n }: { n: number }) {
  const { eventos, listo } = useAvance(), hoy = useHoy(), c = CAPITULOS[n - 1], x = listo ? puntoDePartida(n, fichas, eventos, hoy) : null, usa = usaDe(n);
  const estados = c.fichas.map((f) => avanceDe(f.id, eventos, f.clases).estado), van = estados.filter((e) => e !== "sin ver" && e !== "vista").length, flojas = estados.filter((e) => e === "por afirmar").length;
  return <div className="partida"><div className="boton">{x && <a className="b" href={`#/ficha/${x.ficha.id}`}>{x.que !== "estudiar" ? ROTULO[x.que] : van ? "Seguir con" : "Empezar por"} {x.ficha.titulo}</a>}</div>
    <p>{van ? `${van} de ${c.fichas.length} fichas con respuestas${flojas ? `, ${flojas} por consolidar` : ""}. ` : `${c.fichas.length} fichas. `}{usa.length ? `Usa ${enLista(usa)}.` : "No necesita otros capítulos."}</p>
    {x && x.antes.length > 0 && <p>Antes conviene ver: {x.antes.map((k, i) => <span key={k}>{i ? ", " : ""}<a href={`#/ficha/${k}`}>{porId.get(k)!.titulo}</a></span>)}.</p>}</div>;
}

/** La misma barra de la ficha, con las partes del capítulo. Marca la que se está leyendo. */
function Barra({ n, partes }: { n: number; partes: [string, string][] }) {
  const [en, pon] = useState(""), ids = partes.map(([id]) => id).join(" ");
  useEffect(() => {
    const mira = () => {
      const l = ids.split(" "), fin = innerHeight + scrollY > document.documentElement.scrollHeight - 40;
      pon((fin ? l.at(-1) : l.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.4)) ?? "");
    };
    mira(); addEventListener("scroll", mira, { passive: true }); addEventListener("resize", mira);
    return () => { removeEventListener("scroll", mira); removeEventListener("resize", mira); };
  }, [n, ids]);
  // En el teléfono no caben todas: la que se está leyendo queda siempre a la vista.
  const barra = useRef<HTMLElement>(null);
  useEffect(() => { const b = barra.current, x = b?.querySelector<HTMLElement>("[aria-current]"); if (b && x) b.scrollTo({ left: x.offsetLeft - (b.clientWidth - x.offsetWidth) / 2 }); }, [en]);
  const va = (id: string) => { baja(id); const e = document.getElementById(id); if (e) { e.tabIndex = -1; e.focus({ preventScroll: true }); } };
  return <nav className="salta" aria-label="Partes del capítulo" ref={barra}><div className="fila">{partes.map(([id, t]) => <Boton key={id} className="chico" aria-current={en === id ? "true" : undefined} onClick={() => va(id)}>{t}</Boton>)}</div></nav>;
}

/** El siguiente en orden y los que usan lo que se acaba de estudiar. */
function Sigue({ n }: { n: number }) {
  const usan = usadoPor(n), van = [...new Set([n + 1, ...usan])].filter((k) => k > n && k <= 20).slice(0, 4);
  return <section className="banda" id="sigue"><div className="ancho"><h2>{van.length ? "Capítulos siguientes" : "Capítulo anterior"}</h2>
    {van.length > 0 && <ul className="lista">{van.map((k) => <li key={k}><a className="item" href={`#/capitulo/${k}`}><b>{k}. {CAPITULOS[k - 1].titulo}</b><Html html={CAPITULOS[k - 1].pagina?.pregunta ?? ""} como="span" clase="r" /><span className="menor">{usan.includes(k) ? `Usa fichas del\u00a0${n}` : "Siguiente en orden"}</span></a></li>)}</ul>}
    {n > 1 && <div className="fila" style={{ marginTop: 24 }}><Boton onClick={() => ve(`/capitulo/${n - 1}`)}>Capítulo {n - 1}: {CAPITULOS[n - 2].titulo}</Boton></div>}</div></section>;
}

/** Quien no sabe lo dice y no tiene que adivinar. */
const NO_SE = 9;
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
      {voto < 0 && <Boton style={{ marginTop: 16 }} onClick={() => { ponOrdenes(ordenes); ponVoto(NO_SE); ponFallas([...fallas, q.ficha]); }}>No lo sé</Boton>}
      <div aria-live="polite">{voto >= 0 && <div ref={dicho} className="dicho"><b>{voto === 0 ? "Bien" : voto === NO_SE ? "Respuesta" : "No es esa"}</b><Html html={`${voto === 0 ? "" : `${voto === NO_SE ? "" : "La respuesta es: "}${q.o[0]}. `}${q.x}`} clase="aviso" /></div>}</div>{voto >= 0 && <Boton principal style={{ marginTop: 16 }} onClick={() => { pon(i + 1); ponVoto(-1); }}>{i + 1 < g.entrada.length ? "Siguiente" : "Ver el resultado"}</Boton>}</div>
      : <div ref={pregunta} style={{ marginTop: 24 }}><p className="leer">{van.length ? "Fichas para estudiar con más detalle:" : "Todas las respuestas son correctas."} {!van.length && (fuera.length ? `La prueba cubre ${dentro} de las ${delCap.length} fichas, que pueden servir de repaso.` : "El capítulo puede servir de repaso.")}</p><div className="fila" style={{ marginTop: 16 }}>{van.map((x) => <Boton principal key={x} onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)?.titulo}</Boton>)}<Boton onClick={() => { pon(0); ponFallas([]); ponVoto(-1); ponOrdenes(otroOrden()); baja("entrada"); }}>Volver a empezar</Boton></div>{fuera.length > 0 && <><p className="leer" style={{ marginTop: 24 }}>La prueba no incluye estas fichas del capítulo:</p><div className="fila" style={{ marginTop: 12 }}>{fuera.map((x) => <Boton key={x.id} onClick={() => ve(`/ficha/${x.id}`)}>{x.titulo}</Boton>)}</div></>}</div>}
  </div></div></section>;
}
