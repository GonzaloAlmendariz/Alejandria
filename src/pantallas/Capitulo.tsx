import { useAvance } from "../avance/almacen";
import { useEffect, useRef, useState } from "react";
import { avanceDe } from "../avance/eventos";
import { puntoDePartida } from "../avance/siguiente";
import { mezcla } from "../comun/numeros";
import { ponParte, useFoco, useHoy, useRecuerdo } from "../comun/ritmo";
import { CAPITULOS, capituloDe, enLista, fichas, parteDe, porId, usadoPor, usaDe } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { Continuacion, filaDeCapitulo, filaDeFicha, lugarEnCapitulo } from "../comun/Continuacion";
import { VerCamino } from "../comun/VerCamino";
import { Boton, Html, Marca, Portada, ve } from "../comun/piezas";
import { baja } from "../comun/salto";
import { Figura } from "../figuras";
import { DelLaboratorio, Laminas } from "./Historias";
import { EleccionMetodo } from "./EleccionMetodo";
import { Mezcla } from "./Mezcla";
import type { Capitulo as Pagina } from "../tipos";

const VERBO = { estudiar: "Seguir", empezar: "Empezar", consolidar: "Consolidar", repasar: "Repasar" };
const DICE = { "sin ver": "", vista: "Vista", "en marcha": "En curso", "por afirmar": "Por consolidar", dominada: "Dominada" };

export function Capitulo({ n }: { n: number }) {
  const c = capituloDe(n), { eventos } = useAvance(), x = usePartida(n);
  // #/capitulo/2/mezcla abre el capítulo en esa parte.
  useEffect(() => ponParte(location.hash.split("/")[3] ?? ""), [n]);
  if (!c) return <NoEncontrada titulo="Capítulo no encontrado" causa={`Los capítulos van del 1 al ${CAPITULOS.at(-1)!.n}.`} />;
  const empieza = !c.fichas.some((f) => !["sin ver", "vista"].includes(avanceDe(f.id, eventos, f.clases).estado));
  const parte = parteDe(n), g = c.pagina, sin = c.fichas.filter((f) => !f.escrita).length;
  return <article data-capitulo={n}>
    <div className={`cap-ab ${parte.clave}`}><div className="banda"><div className="ancho"><div><p className="de">Capítulo {n}, {parte.titulo}</p><h1>{c.titulo}</h1>{g && <Html html={g.pregunta} clase="entrada" como="p" />}<Partida n={n} /></div><Portada n={n} /></div></div></div>
    <Barra n={n} partes={[["fichas", "Fichas"], ...(g?.entrada.length ? [["entrada", "Prueba de entrada"]] : []), ...(g?.secciones.length ? [["recorrido", "Resumen"]] : []), ...(sin < c.fichas.length ? [["mezcla", "Problemas mezclados"]] : []), ["sigue", "Continuación"]] as [string, string][]} />
    {g?.texto && <div className="banda" style={{ paddingBottom: 0 }}><div className="ancho"><h2>Presentación</h2><div style={{ marginTop: 16 }}><Html html={g.texto} /></div></div></div>}
    <div className="banda" id="fichas"><div className="ancho"><h2>Fichas</h2><p className="leer">El capítulo se estudia por fichas, en este orden. Cada ficha tiene su explicación y sus problemas.</p>{sin > 0 && <div className="borrador" style={{ marginTop: 20, maxWidth: 592 }}><b>Capítulo sin terminar</b><p className="aviso">{sin === c.fichas.length ? "Sus fichas todavía no están escritas." : `Faltan ${sin} de ${c.fichas.length} fichas.`}</p></div>}
      <ol className="lista">{c.fichas.map((f, i) => { const estado = avanceDe(f.id, eventos, f.clases).estado, toca = x?.ficha.id === f.id; return <li key={f.id}><a className="item" href={`#/ficha/${f.id}`}><b className="con-num"><span className="num">{i + 1}</span><span data-titulo>{f.titulo}</span></b><span className="r" dangerouslySetInnerHTML={{ __html: f.escrita ? f.respuesta : "Por escribir." }} /><span className="menor">{f.borrador ? "Borrador" : f.escrita ? f.completa ? "Ficha completa" : "Ficha breve" : ""}{estado !== "sin ver" && <span className="estado"><Marca estado={estado} />{DICE[estado]}</span>}{toca && <span className="sigue-aqui">{VERBO[empieza ? "empezar" : x!.que]}</span>}</span></a></li>; })}</ol>
    </div></div>
    {g && g.entrada.length > 0 && <Entrada g={g} />}
    {g && g.secciones.length > 0 && <div className="banda" id="recorrido"><div className="ancho"><h2>Resumen</h2><p className="leer">Las ideas principales del capítulo, con sus figuras. La explicación completa de cada una está en su ficha.</p></div></div>}
    {g?.secciones.map((s, i) => s.tipo === "figura" ? <section className="escena" key={i}><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /><DeLaFicha n={n} figura={s.figura} /><Figura nombre={s.figura} cap={n} /></div></div></section>
      : <section className="banda" key={i}><div className="ancho"><h2>{s.titulo}</h2><div className="sec"><Html html={s.html} />{s.margen.map((m, k) => <aside className="margen" key={k}><h4>{m.titulo}</h4><Html html={m.html} clase="" /></aside>)}</div></div></section>)}
    <DelLaboratorio cap={n} />
    {sin < c.fichas.length && <Mezcla cap={n} />}
    <EleccionMetodo cap={n} />
    <Laminas cap={n} />
    <Sigue n={n} />
  </article>;
}

const ROTULO = { consolidar: "Consolidar", repasar: "Repasar" };
/** Por dónde seguir en el capítulo. Lo usan la cabecera, la lista de fichas y el final. */
function usePartida(n: number) { const { eventos, listo } = useAvance(), hoy = useHoy(); return listo && capituloDe(n) ? puntoDePartida(n, fichas, eventos, hoy) : null; }

/** De una figura del resumen a la ficha que la explica. */
function DeLaFicha({ n, figura }: { n: number; figura: string }) {
  const f = fichas.find((y) => y.cap === n && y.figura === figura);
  return f ? <p className="de-la-ficha"><a href={`#/ficha/${f.id}`}>Ficha {lugarEnCapitulo(f).va}: {f.titulo}</a></p> : null;
}

/** En la cabecera: por dónde seguir, cuánto va respondido y qué capítulos hacen falta. */
function Partida({ n }: { n: number }) {
  const { eventos } = useAvance(), c = capituloDe(n), x = usePartida(n), usa = usaDe(n);
  const estados = c.fichas.map((f) => avanceDe(f.id, eventos, f.clases).estado), van = estados.filter((e) => e !== "sin ver" && e !== "vista").length, flojas = estados.filter((e) => e === "por afirmar").length;
  return <div className="partida"><div className="boton">{x && <a className="b" href={`#/ficha/${x.ficha.id}`}>{x.que !== "estudiar" ? ROTULO[x.que] : van ? "Seguir con" : "Empezar por"} la ficha {lugarEnCapitulo(x.ficha).va}: {x.ficha.titulo}</a>}</div>
    <p>{van ? `${van} de ${c.fichas.length} fichas con respuestas${flojas ? `, ${flojas} por consolidar` : ""}. ` : `${c.fichas.length} fichas. `}{usa.length ? `Usa ${enLista(usa)}.` : "No necesita otros capítulos."}</p>
    {x && x.antes.length > 0 && <p>Antes conviene ver: {x.antes.map((k, i) => <span key={k}>{i ? ", " : ""}<a href={`#/ficha/${k}`}>{porId.get(k)!.titulo}</a></span>)}. <VerCamino id={x.ficha.id} rotulo="Camino completo" /></p>}</div>;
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
  return <nav className="salta" aria-label="Partes del capítulo" ref={barra}><div className="fila">{partes.map(([id, t]) => <Boton key={id} className="chico" aria-current={en === id ? "true" : undefined} onClick={() => baja(id)}>{t}</Boton>)}</div></nav>;
}

/** La ficha pendiente, el capítulo siguiente, los que usan lo que se acaba de estudiar y el anterior. */
function Sigue({ n }: { n: number }) {
  const x = usePartida(n), i = CAPITULOS.findIndex((c) => c.n === n), antes = CAPITULOS[i - 1], sigue = CAPITULOS[i + 1], usan = usadoPor(n).filter((k) => k > n && k !== sigue?.n).slice(0, 3);
  return <Continuacion id="sigue" filas={[...(x ? [filaDeFicha(x.ficha.id, x.que === "estudiar" ? "Ficha pendiente" : ROTULO[x.que])] : []), ...(sigue ? [filaDeCapitulo(sigue.n, "Capítulo siguiente")] : []), ...usan.map((k) => filaDeCapitulo(k, "Capítulo relacionado")), ...(antes ? [filaDeCapitulo(antes.n, "Capítulo anterior")] : [])]} />;
}

/** Quien no sabe lo dice y no tiene que adivinar. */
const NO_SE = 9;
/** Cinco preguntas que dicen dónde detenerse. No cuentan como avance. */
function Entrada({ g }: { g: Pagina }) {
  const otroOrden = () => g.entrada.map((x) => mezcla(x.o.length));
  const [i, pon] = useRecuerdo(`entrada-${g.n}`, 0, true), [voto, ponVoto] = useRecuerdo(`entrada-voto-${g.n}`, -1, true), [fallas, ponFallas] = useRecuerdo<string[]>(`entrada-fallas-${g.n}`, [], true), [primero] = useState(otroOrden), [ordenes, ponOrdenes] = useRecuerdo(`entrada-orden-${g.n}`, primero, true);
  const pregunta = useFoco<HTMLDivElement>(i), dicho = useFoco<HTMLDivElement>(voto >= 0 ? i : -1);
  // La prueba no cubre todo el capítulo en la mayoría de los casos: se dice qué quedó fuera.
  const cubre = new Set(g.entrada.map((x) => x.ficha)), delCap = capituloDe(g.n).fichas, fuera = delCap.filter((f) => !cubre.has(f.id)), dentro = delCap.length - fuera.length;
  const q = g.entrada[i], orden = ordenes[i] ?? [], van = [...new Set(fallas)];
  return <section className="prob" id="entrada"><div className="banda"><div className="ancho"><h2>Prueba de entrada</h2><p className="leer" style={{ marginTop: 12 }}>Son {g.entrada.length} preguntas cortas. El resultado señala las fichas que conviene estudiar con más detalle.</p>
    {q ? <div ref={pregunta} style={{ marginTop: 24, maxWidth: 592 }}><p className="menor">Pregunta {i + 1} de {g.entrada.length}</p><Html html={q.p} clase="leer" /><div className="opciones">{orden.map((k) => <button type="button" key={k} className="b dos" disabled={voto >= 0} aria-pressed={voto === k} onClick={() => { ponOrdenes(ordenes); ponVoto(k); if (k) ponFallas([...fallas, q.ficha]); }} dangerouslySetInnerHTML={{ __html: q.o[k] }} />)}</div>
      {voto < 0 && <Boton style={{ marginTop: 16 }} onClick={() => { ponOrdenes(ordenes); ponVoto(NO_SE); ponFallas([...fallas, q.ficha]); }}>No lo sé</Boton>}
      <div aria-live="polite">{voto >= 0 && <div ref={dicho} className="dicho"><b>{voto === 0 ? "Bien" : voto === NO_SE ? "Respuesta" : "No es esa"}</b><Html html={`${voto === 0 ? "" : `${voto === NO_SE ? "" : "La respuesta es: "}${q.o[0]}. `}${q.x}`} clase="aviso" /></div>}</div>{voto >= 0 && <Boton principal style={{ marginTop: 16 }} onClick={() => { pon(i + 1); ponVoto(-1); }}>{i + 1 < g.entrada.length ? "Siguiente" : "Ver el resultado"}</Boton>}</div>
      : <div ref={pregunta} style={{ marginTop: 24 }}><p className="leer">{van.length ? "Fichas para estudiar con más detalle:" : "Todas las respuestas son correctas."} {!van.length && (fuera.length ? `La prueba cubre ${dentro} de las ${delCap.length} fichas, que pueden servir de repaso.` : "El capítulo puede servir de repaso.")}</p><div className="fila" style={{ marginTop: 16 }}>{van.map((x) => <Boton principal key={x} onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)?.titulo}</Boton>)}<Boton onClick={() => { pon(0); ponFallas([]); ponVoto(-1); ponOrdenes(otroOrden()); baja("entrada"); }}>Volver a empezar</Boton></div>{fuera.length > 0 && <><p className="leer" style={{ marginTop: 24 }}>La prueba no incluye estas fichas del capítulo:</p><div className="fila" style={{ marginTop: 12 }}>{fuera.map((x) => <Boton key={x.id} onClick={() => ve(`/ficha/${x.id}`)}>{x.titulo}</Boton>)}</div></>}</div>}
  </div></div></section>;
}
