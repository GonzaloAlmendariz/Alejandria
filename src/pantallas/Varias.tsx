import { useEffect, useMemo, useState } from "react";
import { anota, copia, elige, muestra, puedeElegir, trae, useAvance } from "../avance/almacen";
import { avanceDe, dia, paraHoy, type Evento } from "../avance/eventos";
import { CAPITULOS, cargas, edicionLohr, fichas, guias, parteDe, porId } from "../catalogo";
import { Boton, Copiable, Html, ve } from "../comun/piezas";
import { Calculadora } from "./Calculadora";
import type { Ficha } from "../tipos";
import { seMuestra } from "../ejercicios/variantes";
import { ConVariantes, UnProblema } from "./Problemas";

/** Hasta tres preguntas al día, de fichas que ya respondiste antes. */
export function Repaso() {
  const { eventos, listo } = useAvance(), [cola, pon] = useState<string[] | null>(null), [i, ponI] = useState(0), [f, ponF] = useState<Ficha | null>(null), [hecho, ponHecho] = useState(false);
  useEffect(() => { if (listo && !cola) pon(paraHoy(fichas.filter((x) => x.escrita), eventos, dia(Date.now())).map((x) => x.id)); }, [listo, cola, eventos]);
  const id = cola?.[i];
  useEffect(() => { ponF(null); ponHecho(false); if (id) void cargas[id]().then((m) => ponF(m.default)); }, [id]);
  const pregunta = useMemo(() => {
    if (!f) return null;
    const veces = eventos.filter((e) => e.tipo === "respuesta" && e.ficha === f.id).length;
    const ps = f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [], conNumero = ps.map((p, k) => ({ p, k })).filter((x) => x.p.respuesta || x.p.opciones), v = f.ejercicios.filter(seMuestra);
    const t = [...v.map((e) => ({ e })), ...conNumero, ...(v.length + conNumero.length ? [] : ps.map((p, k) => ({ p, k })))];
    return t.length ? { ...t[veces % t.length], semilla: veces + 2 } : null;
  }, [f]); // la pregunta queda fija mientras la respondes
  if (!cola) return <div className="banda" />;
  const debe = fichas.map((x) => ({ x, a: avanceDe(x.id, eventos) })).filter((y) => y.a.debe !== null).sort((a, b) => a.a.debe! - b.a.debe!), hoy = dia(Date.now());
  return <div className="banda"><div className="ancho"><h1>Repaso</h1>
    {id && pregunta ? <><p className="menor" style={{ marginTop: 16 }}>Pregunta {i + 1} de {cola.length}: {f!.titulo}</p><ol className="pro">{"e" in pregunta && pregunta.e ? <ConVariantes key={id} id={pregunta.e} ficha={id} n={i + 1} semilla={pregunta.semilla} alResponder={() => ponHecho(true)} /> : "p" in pregunta && pregunta.p ? <UnProblema key={id} p={pregunta.p} n={i + 1} ficha={id} clave={`${id}-p${pregunta.k! + 1}`} alResponder={() => ponHecho(true)} /> : null}</ol><div className="fila">{hecho && <Boton principal onClick={() => ponI(i + 1)}>{i + 1 < cola.length ? "Siguiente" : "Terminar"}</Boton>}<Boton onClick={() => ve(`/ficha/${id}`)}>Abrir la ficha</Boton></div></>
      : id && f ? <p className="leer" style={{ marginTop: 16 }}>Esta ficha no tiene problemas. <Boton onClick={() => ponI(i + 1)}>Seguir</Boton></p>
        : !id && <p className="leer" style={{ marginTop: 16 }}>{cola.length ? "Eso era todo por hoy." : debe.length ? "Hoy no toca nada." : "Cuando respondas problemas en las fichas, aquí volverán a los 2, 7, 21, 60 y 120 días. Nunca más de tres por día."}</p>}
    {!id && debe.length > 0 && <><h2 style={{ marginTop: 48 }}>Lo que viene</h2><ul className="lista">{debe.map(({ x, a }) => <li key={x.id}><a className="item" href={`#/ficha/${x.id}`}><b>{x.titulo}</b><span className="r">{a.debe! <= hoy ? "Ya toca" : a.debe! - hoy === 1 ? "Mañana" : `En ${a.debe! - hoy} días`}</span><span className="menor">{a.estado === "por afirmar" ? "Por afirmar" : a.estado === "dominada" ? "Dominada" : "En marcha"}</span></a></li>)}</ul></>}
    <Mapa eventos={eventos} />
  </div></div>;
}

const DICE = { "sin ver": "sin abrir", vista: "vista", "en marcha": "en marcha", "por afirmar": "por afirmar", dominada: "dominada" };
/** Cada bloque es una ficha: contorno si no la abriste, a medio llenar si va en marcha, lleno si ya es tuya. */
function Mapa({ eventos }: { eventos: Evento[] }) {
  return <section style={{ marginTop: 64 }}><h2>Tu mapa</h2><p className="leer" style={{ margin: "12px 0 8px" }}>Cada bloque es una ficha. Vacío: sin responder. A medias: en marcha. Lleno: dominada, con aciertos en tres días distintos y uno de ellos tras tres semanas.</p>
    <div className="mapa">{CAPITULOS.map((c) => <div key={c.n}><a href={`#/capitulo/${c.n}`}>{c.n}. {c.titulo}</a><div>{c.fichas.map((f) => { const e = avanceDe(f.id, eventos).estado; return <a key={f.id} className={`bloque ${parteDe(c.n).clave} ${e === "vista" ? "abierta" : e.replace(" ", "-")}`} href={`#/ficha/${f.id}`} title={`${f.titulo}: ${DICE[e]}`} aria-label={`${f.titulo}, ${DICE[e]}`} />; })}</div></div>)}</div></section>;
}

export function Guia({ id }: { id: string }) {
  const g = guias.find((x) => x.id === id);
  if (!g) return <div className="banda"><div className="ancho"><h1>No existe esa guía</h1></div></div>;
  return <article className="banda"><div className="ancho"><h1>{g.titulo}</h1><div style={{ marginTop: 16 }}><Html html={g.html} /></div>{g.pasos.map((p, i) => <section className="paso" key={i}><div><h3>{i + 1}. {p.titulo}</h3><Html html={p.html} />{p.copia && <><p className="codigo copia">{p.copia}</p><Copiable rotulo="Copiar el texto" texto={p.copia} /></>}</div>{p.calculadora && <div><Calculadora cual={p.calculadora.cual} datos={p.calculadora.datos} /></div>}</section>)}</div></article>;
}

export function Ajustes() {
  const a = useAvance(), [dicho, pon] = useState(""), [tema, ponTema] = useState(() => document.documentElement.dataset.theme ?? "sistema");
  const cambia = (t: string) => { ponTema(t); if (t === "sistema") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; try { localStorage.setItem("alejandria-tema", t); } catch { /* sin almacenamiento */ } window.dispatchEvent(new Event("tema")); };
  const sinHallar = [...new Set(a.eventos.flatMap((e) => (e.tipo === "busqueda" ? [e.texto] : [])))];
  return <div className="banda"><div className="ancho ajustes"><h1>Ajustes</h1>
    <section><h2>Dónde vive tu avance</h2>{a.enCarpeta ? <><p className="leer">Tus respuestas y notas se guardan en esta carpeta y en el navegador. Si borras los datos del navegador, la app las lee de la carpeta.</p><p style={{ marginTop: 12 }}><code>{a.carpeta}</code></p></> : <p className="leer">Ahora mismo solo está en este navegador. Abre Alejandría como app para guardarlo también en una carpeta tuya, o descarga una copia.</p>}
      <p className="menor" style={{ marginTop: 12 }}>{a.eventos.length} registros. {a.pendientes ? `${a.pendientes} por copiar a la carpeta.` : ""} {a.problema}</p>
      <div className="fila">{puedeElegir && <><Boton onClick={() => void muestra()}>Abrir la carpeta</Boton><Boton onClick={() => void elige()}>Elegir otra carpeta</Boton></>}
        <Boton onClick={() => { const u = URL.createObjectURL(new Blob([copia()], { type: "application/x-ndjson" })), l = document.createElement("a"); l.href = u; l.download = `avance-alejandria-${new Date().toISOString().slice(0, 10)}.jsonl`; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); }}>Descargar una copia</Boton>
        <label className="b dos" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.querySelector("input")!.click(); } }}>Traer una copia<input type="file" hidden accept=".jsonl" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const n = await trae(await f.text()); pon(n ? `Se sumaron ${n} registros.` : "No había nada nuevo en ese archivo."); } e.target.value = ""; }} /></label></div><p className="aviso" aria-live="polite">{dicho}</p></section>
    <section><h2>Luz</h2><div className="fila" role="group" aria-label="Tema">{([["sistema", "Como el sistema"], ["light", "De día"], ["dark", "De noche"]] as const).map(([k, t]) => <Boton key={k} aria-pressed={tema === k} onClick={() => cambia(k)}>{t}</Boton>)}</div></section>
    <section><h2>Tu Lohr</h2><p className="leer">Las secciones y páginas citadas son de la {edicionLohr}.ª edición. Si la tuya es otra, los números se cambian en un solo archivo, <code>contenido/lohr.yml</code>.</p></section>
    <section><h2>Cómo está hecha</h2><p className="leer">Qué quiere decir cada color, cuándo hay flechas y cómo se escribe.</p><div className="fila"><Boton onClick={() => ve("/diseno")}>Ver la guía de diseño</Boton></div></section>
    <section><h2>Lo que buscaste y no apareció</h2>{sinHallar.length ? <ul className="lista">{sinHallar.map((t) => <Asigna key={t} t={t} />)}</ul> : <p className="leer">Nada por ahora. Cuando una búsqueda falle, aquí podrás decir a qué ficha se refería.</p>}</section>
  </div></div>;
}

function Asigna({ t }: { t: string }) {
  const { eventos } = useAvance(), ya = eventos.find((e) => e.tipo === "ajuste" && e.clave === `alias:${t}`);
  return <li><div className="item"><b>{t}</b><label className="menor">{ya?.tipo === "ajuste" ? `Ahora abre ${porId.get(ya.valor)?.titulo}` : "Es la ficha"}<select className="campo" style={{ height: 48, fontSize: 16 }} value={ya?.tipo === "ajuste" ? ya.valor : ""} onChange={(e) => anota({ tipo: "ajuste", clave: `alias:${t}`, valor: e.target.value })}><option value="" disabled>Elige una</option>{fichas.map((f) => <option key={f.id} value={f.id}>{f.titulo}</option>)}</select></label></div></li>;
}
