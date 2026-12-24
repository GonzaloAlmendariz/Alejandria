import { useEffect, useMemo, useState } from "react";
import { anota, elige, enIpad, muestra, puedeElegir, trae, useAvance } from "../avance/almacen";
import { asignadas, avanceDe, dia, paraHoy, type Evento } from "../avance/eventos";
import { sinResultado } from "../buscador/Buscador";
import { preguntaDe } from "../avance/repaso";
import { CAPITULOS, cargas, edicionLohr, fichas, guias, parteDe, porId } from "../catalogo";
import { Boton, Copiable, Html, ve } from "../comun/piezas";
import { useFoco, useRecuerdo } from "../comun/ritmo";
import { Calculadora } from "./Calculadora";
import { alAbrir, enlaza, textoDe, type Valores } from "./textoGuia";
import { EnElIpad, registros, sacaCopia } from "./Ipad";
import type { Ficha, Guia as GuiaT } from "../tipos";
import { seMuestra } from "../ejercicios/variantes";
import { Contexto, ConVariantes, UnProblema } from "./Problemas";

/** Hasta tres preguntas al día, de fichas que ya respondiste antes. */
export function Repaso() {
  const { eventos, listo } = useAvance(), [cola, pon] = useState<string[] | null>(null), [i, ponI] = useState(0), [f, ponF] = useState<Ficha | null>(null), [hecho, ponHecho] = useState(false), [falla, ponFalla] = useState(0);
  useEffect(() => { if (listo && !cola) pon(paraHoy(fichas.filter((x) => x.escrita), eventos, dia(Date.now())).map((x) => x.id)); }, [listo, cola, eventos]);
  const id = cola?.[i];
  useEffect(() => {
    let vale = true;
    ponF(null); ponHecho(false);
    if (id) void cargas[id]().then((m) => { if (vale) { ponF(m.default); ponFalla(0); } }, () => { if (vale) ponFalla((n) => Math.max(1, n)); });
    return () => { vale = false; };
  }, [id, falla]);
  const pregunta = useMemo(() => {
    if (!f) return null;
    return preguntaDe(f.id, f.ejercicios.filter(seMuestra), f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [], eventos);
  }, [f]); // la pregunta queda fija mientras la respondes
  const foco = useFoco<HTMLParagraphElement>(id && pregunta ? id : "");
  // Mientras la carpeta contesta se ve lo que ya hay en el equipo.
  if (!cola) return <div className="banda"><div className="ancho"><h1>Repaso</h1><p className="leer" style={{ marginTop: 16 }}>Leyendo el avance.</p>{eventos.length > 0 && <Mapa eventos={eventos} />}</div></div>;
  const debe = fichas.map((x) => ({ x, a: avanceDe(x.id, eventos, x.clases) })).filter((y) => y.a.debe !== null).sort((a, b) => a.a.debe! - b.a.debe!), hoy = dia(Date.now()), faltan = fichas.filter((x) => x.escrita && !cola.includes(x.id));
  const mas = paraHoy(faltan, eventos.filter((e) => dia(e.t) < hoy), hoy).map((x) => x.id);
  return <div className="banda"><div className="ancho"><h1>Repaso</h1>
    {id && pregunta ? <><p ref={foco} className="menor" style={{ marginTop: 16 }}>Pregunta {i + 1} de {cola.length}. La ficha de origen aparece al responder.</p>{"p" in pregunta && <Contexto key={`c-${id}`} f={f!} p={pregunta.p} />}<ol className="pro">{"e" in pregunta ? <ConVariantes key={id} id={pregunta.e} ficha={id} n={i + 1} semilla={pregunta.semilla} alResponder={() => ponHecho(true)} /> : <UnProblema key={id} p={pregunta.p} n={i + 1} ficha={id} clave={`${id}-p${pregunta.k + 1}`} alResponder={() => ponHecho(true)} />}</ol><div className="fila">{hecho && <Boton principal onClick={() => ponI(i + 1)}>{i + 1 < cola.length ? "Siguiente" : "Terminar"}</Boton>}<Boton onClick={() => ve(`/ficha/${id}`)}>{hecho ? `Ficha: ${f!.titulo}` : "Abrir la ficha"}</Boton>{!hecho && <Boton onClick={() => ponI(i + 1)}>Para otra sesión</Boton>}</div></>
      : id && falla > 0 && !f ? <div style={{ marginTop: 16 }}><p className="leer">No se pudo abrir esta pregunta.</p><div className="fila" style={{ marginTop: 16 }}><Boton principal onClick={() => ponFalla(falla + 1)}>Reintentar</Boton><Boton onClick={() => ponI(i + 1)}>Siguiente</Boton></div></div>
      : id && f ? <p className="leer" style={{ marginTop: 16 }}>Esta ficha no tiene problemas. <Boton onClick={() => ponI(i + 1)}>Seguir</Boton></p>
        : !id && <p className="leer" style={{ marginTop: 16 }}>{cola.length || (mas.length && !cola.length) ? `Repaso de hoy terminado.${mas.length ? " Quedan otras fichas pendientes." : ""}` : debe.length ? "No hay preguntas para hoy." : "Los problemas que respondas en las fichas vuelven aquí a los 2, 7, 21, 60 y 120 días, con un máximo de tres por día."}</p>}
    {!id && mas.length > 0 && <div className="fila"><Boton onClick={() => pon([...cola, ...mas])}>Seguir con {mas.length === 1 ? "una más" : `${mas.length} más`}</Boton></div>}
    {!id && debe.length > 0 && <section style={{ marginTop: 48 }}><h2>Próximos repasos</h2><ul className="lista">{debe.map(({ x, a }) => <li key={x.id}><a className="item" href={`#/ficha/${x.id}`}><b>{x.titulo}</b><span className="r">{a.debe! <= hoy ? "Pendiente" : a.debe! - hoy === 1 ? "Mañana" : `En ${a.debe! - hoy} días`}</span><span className="menor">{a.estado === "por afirmar" ? "Por consolidar" : a.estado === "dominada" ? "Dominada" : "En curso"}</span></a></li>)}</ul></section>}
    <Mapa eventos={eventos} />
  </div></div>;
}

const DICE = { "sin ver": "sin abrir", vista: "vista", "en marcha": "en curso", "por afirmar": "por consolidar", dominada: "dominada" };
/** Cada bloque es una ficha: contorno si no la abriste, a medio llenar si va en marcha, lleno si ya es tuya. */
function Mapa({ eventos }: { eventos: Evento[] }) {
  return <section style={{ marginTop: 64 }}><h2>Mapa de avance</h2><p className="leer" style={{ margin: "12px 0 8px" }}>Cada bloque es una ficha: vacío si no tiene respuestas, a medias si está en curso y lleno si está dominada. Para dominarla hacen falta aciertos en tres días distintos, uno de ellos después de tres semanas.</p>
    <div className="mapa">{CAPITULOS.map((c) => <div key={c.n}><a href={`#/capitulo/${c.n}`}>{c.n}. {c.titulo}</a><div>{c.fichas.map((f) => { const e = avanceDe(f.id, eventos, f.clases).estado; return <a key={f.id} className={`bloque ${parteDe(c.n).clave} ${e === "vista" ? "abierta" : e.replace(" ", "-")}`} href={`#/ficha/${f.id}`} title={`${f.titulo}: ${DICE[e]}`} aria-label={`${f.titulo}, ${DICE[e]}`} />; })}</div></div>)}</div></section>;
}

export function Guia({ id }: { id: string }) {
  const g = guias.find((x) => x.id === id);
  return g ? <UnaGuia g={g} /> : <div className="banda"><div className="ancho"><h1>Guía no encontrada</h1></div></div>;
}

function UnaGuia({ g }: { g: GuiaT }) {
  const [v, pon] = useRecuerdo<Valores>("calculadoras", alAbrir(g)), [propio, ponPropio] = useRecuerdo("entrevistas-propias", false);
  const cambia = (cual: string, x: Record<string, string>, campo: string) => {
    // Manda lo último que se escribió: el margen, o un número de entrevistas propio.
    const p = cual === "deff" && campo === "n" ? Boolean(x.n.trim()) : cual === "cuanta-gente" ? false : propio;
    ponPropio(p); pon(cual === "deff" && campo === "n" ? { ...v, deff: x } : enlaza(g.id, { ...v, [cual]: x }, p));
  };
  return <article className="banda"><div className="ancho"><h1>{g.titulo}</h1><div className="intro" style={{ marginTop: 16 }}><Html html={g.html} /></div><div className="pasos-guia">{g.pasos.map((p, i) => { const copia = p.copia && textoDe(g.id, p.copia, v, propio); return <section className="paso" key={i}><div><h3>{i + 1}. {p.titulo}</h3><Html html={p.html} />{copia ? <><p className="codigo copia">{copia}</p><Copiable key={copia} rotulo="Copiar el texto" texto={copia} /></> : copia === null && <p className="aviso">Falta corregir un dato en las calculadoras de esta guía.</p>}</div>{p.calculadora && <div><Calculadora cual={p.calculadora.cual} x={v[p.calculadora.cual]} alCambiar={(x, campo) => cambia(p.calculadora!.cual, x, campo)} /></div>}</section>; })}</div></div></article>;
}

export function Ajustes() {
  const a = useAvance(), [dicho, pon] = useState(""), [tema, ponTema] = useState(() => { try { return localStorage.getItem("alejandria-tema") ?? "sistema"; } catch { return "sistema"; } });
  const cambia = (t: string) => { ponTema(t); if (t === "sistema") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; try { localStorage.setItem("alejandria-tema", t); } catch { /* sin almacenamiento */ } window.dispatchEvent(new Event("tema")); };
  const anotadas = [...new Set(a.eventos.flatMap((e) => (e.tipo === "busqueda" ? [e.texto] : [])))].join("\n");
  const sinHallar = useMemo(() => (anotadas ? anotadas.split("\n").filter(sinResultado) : []), [anotadas]);
  return <div className="banda"><div className="ancho ajustes"><h1>Ajustes</h1>
    <section><h2>Ubicación del avance</h2>{enIpad ? <p className="leer">Las respuestas y las notas se guardan en este iPad y se copian a la carpeta de la Mac.</p> : a.enCarpeta || a.carpeta ? <><p className="leer">{a.enCarpeta ? "Las respuestas y las notas se guardan en esta carpeta y en el navegador. Si se borran los datos del navegador, la app las recupera de la carpeta." : "Las respuestas y las notas están guardadas en este equipo. Falta copiarlas a esta carpeta, y la app lo sigue intentando."}</p><p style={{ marginTop: 12 }}><code>{a.carpeta}</code></p></> : <p className="leer">Las respuestas y las notas se guardan solo en este navegador. Para guardarlas también en una carpeta, abre Alejandría como app o descarga una copia.</p>}
      <p className="menor" style={{ marginTop: 12 }}>{registros(a.eventos.length + a.futuros)}. {a.futuros ? `${registros(a.futuros)} con una fecha futura, que no cuentan hasta ese día.` : ""} {a.danadas ? `${a.danadas === 1 ? "Una línea dañada" : `${a.danadas} líneas dañadas`} en los archivos.` : ""} {a.pendientes ? `${a.pendientes} por copiar a la carpeta.` : ""} {enIpad ? "" : a.problema}</p>
      <div className="fila">{puedeElegir && <><Boton onClick={() => void muestra()}>Abrir la carpeta</Boton><Boton onClick={() => void elige()}>Elegir otra carpeta</Boton></>}
        <Boton onClick={() => void sacaCopia()}>Descargar una copia</Boton>
        <label className="b dos" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.querySelector("input")!.click(); } }}>Cargar una copia<input type="file" hidden accept=".jsonl" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const n = await trae(await f.text()); pon(!n.leidos ? "El archivo está vacío o no es una copia del avance." : [n.agregados ? `Registros agregados: ${n.agregados}.` : "Los registros de esta copia ya estaban.", n.sinReconocer ? `Líneas que no se reconocen: ${n.sinReconocer}. Esas no se agregaron.` : ""].join(" ").trim()); } e.target.value = ""; }} /></label></div><p className="aviso" aria-live="polite">{dicho}</p></section>
    <EnElIpad />
    <section><h2>Tema</h2><div className="fila" role="group" aria-label="Tema">{([["sistema", "Automático"], ["light", "Claro"], ["dark", "Oscuro"]] as const).map(([k, t]) => <Boton key={k} aria-pressed={tema === k} onClick={() => cambia(k)}>{t}</Boton>)}</div></section>
    <section><h2>Edición de Lohr</h2><p className="leer">Las secciones y páginas citadas son de la {edicionLohr}.ª edición. Para usar otra edición, se cambian los números en <code>contenido/lohr.yml</code>.</p></section>
    <section><h2>Guía de diseño</h2><p className="leer">Significado de los colores, uso de las flechas y reglas de escritura.</p><div className="fila"><Boton onClick={() => ve("/diseno")}>Abrir la guía</Boton></div></section>
    <section><h2>Búsquedas sin resultado</h2>{sinHallar.length ? <ul className="lista">{sinHallar.map((t) => <Asigna key={t} t={t} />)}</ul> : <p className="leer">No hay búsquedas pendientes. Cuando una no dé resultados, aquí podrás asignarle una ficha.</p>}</section>
  </div></div>;
}

function Asigna({ t }: { t: string }) {
  const { eventos } = useAvance(), ya = asignadas(eventos).get(t);
  return <li><div className="item"><b>{t}</b><label className="menor">{ya ? `Ficha asignada: ${porId.get(ya)?.titulo}` : "Ficha que corresponde"}<select className="campo" style={{ height: 48, fontSize: 16 }} value={ya ?? ""} onChange={(e) => anota({ tipo: "ajuste", clave: `alias:${t}`, valor: e.target.value })}><option value="" disabled={!ya}>{ya ? "Ninguna" : "Elige una"}</option>{fichas.map((f) => <option key={f.id} value={f.id}>{f.titulo}</option>)}</select></label></div></li>;
}
