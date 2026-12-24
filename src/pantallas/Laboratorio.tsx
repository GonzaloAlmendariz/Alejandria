import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { anota, useAvance } from "../avance/almacen";
import type { Seguridad } from "../avance/eventos";
import { CAPITULOS, dinamicas, porId } from "../catalogo";
import { lee, num } from "../comun/numeros";
import { NoEncontrada } from "../comun/Aviso";
import { Boton, Html, quieto, ve } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import { monta } from "../figuras";
import { el } from "../figuras/kit";
import { Historial } from "../laboratorio/Historial";
import { apuestas, cerca, claveGemelo, compara, explica, porRevisar, SEGURIDAD, SIN_CALIFICAR, seCalifica, sinResultado } from "../laboratorio/apuestas";
import type { Dinamica } from "../tipos";
import { UnProblema } from "./Problemas";

const piezas = () => import("../laboratorio");
/** Lo que marcan los mandos, en orden: el número de cada regla y la opción elegida de cada grupo. */
const grupos = (f: HTMLElement) => [...f.querySelectorAll<HTMLElement>("input, [role=group]")];
const leeMandos = (f: HTMLElement) => grupos(f).map((g) => (g instanceof HTMLInputElement ? Number(g.value) : [...g.children].findIndex((b) => b.getAttribute("aria-pressed") === "true")));
const ponMandos = (f: HTMLElement, l: (number | null)[]) => grupos(f).forEach((g, i) => {
  const x = l[i];
  if (x === null || !Number.isFinite(x)) return;
  if (g instanceof HTMLInputElement) { g.value = String(x); g.dispatchEvent(new Event("input", { bubbles: true })); } else (g.children[x] as HTMLElement | undefined)?.click();
});
/** La dinámica que se abre con otro caso, cuando se llega desde una apuesta que falló. */
let otroCaso = "";
const resultado = (x: number) => num(x, Math.abs(x) < 5 ? 2 : 1);
const valor = (d: Dinamica, x: number) => (d.apuesta.o ? d.apuesta.o[x] : `${num(x, 2)} ${d.apuesta.unidad}`);

export function Laboratorio() {
  const { eventos } = useAvance(), hechas = apuestas(eventos), ref = useRef<HTMLDivElement>(null), revisar = porRevisar(hechas, (id) => !!dinamicas.find((d) => d.id === id)?.segunda.length);
  const gemelos = new Set(eventos.flatMap((e) => (e.tipo === "respuesta" && e.bien ? [e.ejercicio] : [])));
  useEffect(() => { let quita = () => {}, fuera = false; void piezas().then((m) => { if (!fuera) quita = monta(ref.current!, m.laCiudad); }); return () => { fuera = true; quita(); }; }, []);
  return <>
    <div className="banda"><div className="ancho"><h1>Laboratorio</h1><p className="entrada" style={{ marginTop: 16 }}>En cada dinámica apuestas un resultado y después lo comparas con el de una simulación.</p>
      <ol className="lista">{dinamicas.map((d) => { const u = hechas.filter((e) => e.dinamica === d.id).at(-1), queda = sinResultado(d.id, eventos); return <li key={d.id}><a className="item" href={`#/laboratorio/${d.id}`}><b>{d.titulo}</b><span className="r">{d.linea}</span><span className="menor">{queda ? `Apuesta ${d.apuesta.o ? "registrada" : num(queda.apuesta, 2)}, sin resultado todavía` : u ? <>{d.apuesta.o ? (u.cerca ? "Acierto" : "Sin acierto") : <>Apuesta {num(u.apuesta, 2)}<br />{SIN_CALIFICAR[d.id]?.con ?? "Resultado"} {resultado(u.real)}</>}{!gemelos.has(claveGemelo(d.id)) && <><br />Gemelo pendiente</>}</> : `Capítulo ${d.capitulo}`}</span></a></li>; })}</ol>
      <Historial hechas={hechas} />
      {revisar.length > 0 && <section className="separada"><h2>Seguras y lejos del resultado</h2><p className="leer">Apuestas marcadas con mucha seguridad que quedaron lejos. Salen de aquí cuando otra queda cerca, con otros datos si la dinámica los tiene.</p>
        <ul className="lista">{revisar.map((u) => { const d = dinamicas.find((x) => x.id === u.dinamica); return d && <li key={u.id}><a className="item" href={`#/laboratorio/${d.id}`} onClick={() => { if (hechas.find((e) => e.dinamica === d.id) === u) otroCaso = d.id; }}><b>{d.titulo}</b><span className="r">{d.apuesta.o ? `Apuesta: ${d.apuesta.o[u.apuesta].split(":")[0]}. Resultado: ${d.apuesta.o[u.real].split(":")[0]}.` : `Apuesta: ${num(u.apuesta, 2)}. Resultado: ${resultado(u.real)}.`}</span><span className="menor">Otra apuesta</span></a></li>; })}</ul></section>}
    </div></div>
    <section className="escena"><div className="banda"><div className="ancho"><h2>La Ciudad</h2><p className="leer">Población inventada que usan casi todas las dinámicas. Ningún dato sale de una encuesta real.</p><div className="figura" data-figura="la-ciudad" ref={ref} /></div></div></section>
  </>;
}

type Fase = { apuesta: number; seguridad: Seguridad } | null;
/** Una segunda apuesta: el caso que toca, la simulación del primero y sus cifras. */
type Segunda = { caso: number; previa: unknown[]; dice: string };

export function UnaDinamica({ id }: { id: string }) {
  const d = dinamicas.find((x) => x.id === id), [vuelta, pon] = useRecuerdo("vuelta", 0), [segunda, ponSegunda] = useRecuerdo<Segunda | null>("segunda", d?.segunda.length && otroCaso === id ? { caso: 0, previa: [], dice: "" } : null), { listo } = useAvance();
  useEffect(() => { otroCaso = ""; }, []);
  if (!d) return <NoEncontrada titulo="Dinámica no encontrada" causa="Ninguna dinámica tiene esta dirección." ruta="/laboratorio" rotulo="Ir al Laboratorio" />;
  if (!listo) return null; // hasta leer el avance no se sabe si quedó una apuesta sin resultado
  return <Mesa key={vuelta} d={d} vuelta={vuelta} segunda={segunda} otra={(s) => { ponSegunda(s); pon(vuelta + 1); if (!s) scrollTo(0, 0); }} />;
}

function Mesa({ d, vuelta, segunda, otra }: { d: Dinamica; vuelta: number; segunda: Segunda | null; otra: (s: Segunda | null) => void }) {
  const { eventos } = useAvance(), [queda] = useState(() => sinResultado(d.id, eventos)); // se apostó y se salió: sigue donde estaba
  const ref = useRef<HTMLDivElement>(null), juego = useRef<{ alApostar(v: number): void; previo?(v: number): void; vista?(): unknown[] } | null>(null), mandos = useRef<HTMLFieldSetElement | null>(null), apostado = useRef<Fase>(queda);
  const [porElegir, ponPorElegir] = useState(""), [fase, ponFase] = useRecuerdo<Fase>(`fase-${vuelta}`, queda), [real, ponReal] = useRecuerdo<number | null>(`real-${vuelta}`, null), [t, ponT] = useState(""), [op, ponOp] = useState(-1), [falta, ponFalta] = useState("");
  const [frase, ponFrase] = useRecuerdo(`frase-${vuelta}`, ""), [leyo, ponLeyo] = useRecuerdo(`leyo-${vuelta}`, false), [gemelo, ponGemelo] = useRecuerdo(`gemelo-${vuelta}`, false);
  const [decidio, ponDecidio] = useRecuerdo(`decision-${vuelta}`, ""), [tras, ponTras] = useState<HTMLElement | null>(null); // tras: donde se lee el resultado, junto a la figura
  const [vista, ponVista] = useRecuerdo<{ semilla: number; mandos: ReturnType<typeof leeMandos> } | null>(`mesa-${vuelta}`, null), [volvio] = useState(real !== null ? fase : null); // ya vio el resultado, fue a una ficha y volvió
  const caso = segunda ? d.segunda[segunda.caso] : undefined;
  const semilla = useMemo(() => queda?.semilla ?? (volvio ? vista?.semilla : undefined) ?? 100 + vuelta * 7919 + (Date.now() % 100_000), [queda, volvio, vuelta]), { o, unidad, min, max = Infinity } = d.apuesta, leeApuesta = (x: string) => lee(x, { enPorcentaje: /puntos|de cada 100/.test(unidad) }), ap = o ? op : leeApuesta(t);
  const orden = useMemo(() => (o ?? []).map((_, i) => i).sort((a, b) => ((a * 3 + 2) % 5) - ((b * 3 + 2) % 5)), [o]);
  useEffect(() => {
    let quita = () => {}, fuera = false;
    void piezas().then((m) => {
      if (fuera) return;
      quita = monta(ref.current!, (caja) => {
        const f = el("fieldset", "decision", "", caja.raiz);
        f.setAttribute("aria-label", "Decisiones");
        mandos.current = f;
        const t = el("div", "tras");
        ponTras(t);
        juego.current = m.JUEGOS[d.id]({ ...caja, semilla, mandos: f, listo: ponPorElegir, previa: segunda?.previa ?? [], propone: (v) => ponT(num(v, 1)), revela: ({ real: r, decision = "" }) => {
          const a = apostado.current;
          if (!a) return;
          apostado.current = null; // solo cuenta la primera vez
          ponVista({ semilla, mandos: leeMandos(f) });
          f.disabled = false; f.hidden = f.childElementCount === 0;
          ponDecidio(decision); ponReal(r);
          anota({ tipo: "dinamica", dinamica: d.id, apuesta: a.apuesta, seguridad: a.seguridad, real: r, cerca: !seCalifica(d.id) ? undefined : o ? a.apuesta === r : d.id === "sube-baja" ? Math.abs(a.apuesta - r) <= 1 : cerca(a.apuesta, r, deCien(d)), decision, semilla });
        } });
        caja.raiz.append(t);
        if (caso && !queda && !volvio) {
          ponMandos(f, caso.mandos); f.disabled = true;
          if (segunda?.dice) requestAnimationFrame(() => { ref.current?.scrollIntoView({ behavior: "instant" }); ref.current?.parentElement?.querySelector(".apuesta")?.scrollIntoView({ behavior: "instant", block: "nearest" }); }); // la figura y, si no cabe todo, la pregunta
        }
        if (queda) { ponMandos(f, queda.mandos); f.disabled = true; juego.current.alApostar(queda.apuesta); }
        else if (volvio) { if (vista) ponMandos(f, vista.mandos); f.hidden = f.childElementCount === 0; juego.current.alApostar(volvio.apuesta); }
      });
    });
    return () => { fuera = true; quita(); };
  }, [d, semilla, o, queda]);
  const apuesta = (seguridad: Seguridad) => {
    if (o ? op < 0 : !Number.isFinite(ap)) return ponFalta(o ? "Elige una opción." : "Escribe un número.");
    if (!o && (ap < min || ap > max)) return ponFalta(max < Infinity ? `El valor va de ${min} a ${max}.` : `El valor mínimo es ${min}.`);
    const a = { apuesta: ap, seguridad };
    apostado.current = a; ponFase(a); ponFalta("");
    anota({ tipo: "apuesta", dinamica: d.id, ...a, semilla, mandos: mandos.current ? leeMandos(mandos.current) : [] });
    if (mandos.current) mandos.current.disabled = true;
    ref.current?.classList.add("jugada");
    juego.current?.alApostar(ap);
    ref.current?.querySelector<HTMLElement>(":scope > .fila button, :scope > .caso button")?.focus({ preventScroll: true }); // el botón de la seguridad ya no está
    ref.current?.scrollIntoView({ behavior: quieto() ? "auto" : "smooth", block: "start" });
  };
  /** El primer caso que cambia algo de lo que se decidió en este. */
  const otroMas = segunda || real === null ? undefined : d.segunda.find((s) => s.mandos.some((x, i) => x !== null && x !== vista?.mandos[i]));
  const sinCalificar = SIN_CALIFICAR[d.id], bien = fase && real !== null && (o ? fase.apuesta === real : d.id === "sube-baja" ? Math.abs(fase.apuesta - real) <= 1 : cerca(fase.apuesta, real, deCien(d)));
  const mensaje = fase && real !== null ? explica(d.apuesta.rangos, fase.apuesta, decidio, !!bien) : undefined;
  return <article data-dinamica={d.id}>
    <div className="banda" style={{ paddingBottom: 40 }}><div className="ancho"><p className="migas"><a href="#/laboratorio">Laboratorio</a><a href={`#/capitulo/${d.capitulo}`}>Capítulo {d.capitulo}: {CAPITULOS[d.capitulo - 1].titulo}</a></p><h1>{d.titulo}</h1><div className="intro" style={{ marginTop: 20 }}><Html html={d.html} /></div></div></div>
    <section className="escena" id="mesa"><div className="banda"><div className="ancho">
      <div className={`figura${fase ? " jugada" : ""}`} ref={ref} />
      {tras && createPortal(<div aria-live="polite">{fase && real !== null && <>
        <p><b>{sinCalificar ? `Apuesta: ${valor(d, fase.apuesta)}. ${sinCalificar.con}: ${valor(d, real)}.` : d.id === "sube-baja" ? `Apuesta: ${num(fase.apuesta)}. Aciertos: ${real}.` : o ? `Apuesta: ${o[fase.apuesta].split(":")[0]}. Resultado: ${o[real].split(":")[0]}.` : `Apuesta: ${num(fase.apuesta, 2)}. Resultado: ${resultado(real)}.`}</b> {sinCalificar ? sinCalificar.dice(fase.apuesta) : o || d.id === "sube-baja" ? "" : compara(fase.apuesta, real, deCien(d))} {!sinCalificar && !bien && fase.seguridad === "seguro" ? "La marcaste con mucha seguridad: conviene leer la explicación con detalle." : ""}</p>
        {segunda?.dice && <p>{segunda.dice}</p>}
        {mensaje && <Html html={mensaje} como="p" />}
        <div className="fila"><Boton principal onClick={() => document.getElementById("despues")?.scrollIntoView({ behavior: quieto() ? "auto" : "smooth" })}>{leyo ? "Ver la explicación" : "Ir a la explicación"}</Boton></div></>}</div>, tras)}
      <div className="apuesta" aria-live="polite">{fase ? <p className="rotulo">Apuesta: {valor(d, fase.apuesta)}. {SEGURIDAD.find(([k]) => k === fase.seguridad)![1]}.</p> : <>
        {caso && <Html html={caso.dice} como="p" />}
        <Html html={d.apuesta.p} como="h3" clase="" />
        {o ? <div className="fila" style={{ marginTop: 16 }}>{orden.map((i) => <Boton key={i} aria-pressed={op === i} onClick={() => ponOp(i)}>{o[i]}</Boton>)}</div>
          : <label className="cifra"><span className="rotulo">Apuesta</span><input value={t} inputMode="text" autoComplete="off" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); document.querySelector<HTMLElement>("[data-seguridad]")?.focus(); } }} onChange={(e) => { ponT(e.target.value); juego.current?.previo?.(leeApuesta(e.target.value)); }} /><span className="rotulo">{unidad}</span></label>}
        <p className="rotulo" style={{ margin: "20px 0 8px" }}>¿Con cuánta seguridad? La apuesta se registra al elegir.</p>
        <div className="fila">{SEGURIDAD.map(([k, x]) => <Boton key={k} data-seguridad={k} disabled={!!porElegir} onClick={() => apuesta(k)}>{x}</Boton>)}</div>
        {(porElegir || falta) && <p className="rotulo" style={{ marginTop: 12 }}>{porElegir || falta}</p>}</>}
      </div>
    </div></div></section>
    {fase && real !== null && <div className="banda" id="despues"><div className="ancho">
      {!leyo ? <section style={{ maxWidth: 720 }}><h2>¿Por qué salió así?</h2><label className="aviso" htmlFor="frase" style={{ display: "block", margin: "8px 0 12px" }}>Escribe tu explicación antes de leer la de la app. Se guarda en la ficha.</label><textarea id="frase" value={frase} onChange={(e) => ponFrase(e.target.value)} />
        <div className="fila" style={{ marginTop: 12 }}><Boton principal onClick={() => { if (frase.trim()) anota({ tipo: "nota", ficha: d.fichas[0], clase: "explicacion", texto: frase.trim() }); ponLeyo(true); }}>{frase.trim() ? "Guardar y comparar" : "Leer sin escribir"}</Boton></div></section>
        : <section><h2>Explicación</h2><div className="sec"><Html html={d.despues} /><div style={{ display: "grid", gap: 24, alignContent: "start" }}>{frase.trim() && <aside className="margen"><h4>Explicación propia</h4><p style={{ whiteSpace: "pre-wrap" }}>{frase}</p></aside>}<aside className="margen"><h4>Señal de aprendizaje</h4><Html html={d.senal} clase="" /></aside></div></div>
          <div className="fila" style={{ marginTop: 32 }}>{d.fichas.map((x) => <Boton key={x} principal onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}<Boton onClick={() => otra(null)}>Repetir la dinámica</Boton><Boton onClick={() => ve("/laboratorio")}>Volver al laboratorio</Boton></div>
          {otroMas && fase && <div className="separada"><h3>Segunda apuesta</h3><Html html={otroMas.dice} como="p" /><div className="fila" style={{ marginTop: 16 }}><Boton principal onClick={() => otra({ caso: d.segunda.indexOf(otroMas), previa: juego.current?.vista?.() ?? [], dice: `Primer caso: apuesta ${num(fase.apuesta, 2)}, resultado ${resultado(real)}.` })}>Apostar con estos datos</Boton></div></div>}</section>}
    </div></div>}
    {(leyo || (!fase && vuelta === 0)) && <Gemelo d={d} abierto={gemelo} abre={() => ponGemelo(true)} leyo={leyo} />}
  </article>;
}

const deCien = (d: Dinamica) => d.apuesta.unidad === "de cada 100";

/** El mismo problema con otros números y sin figura. Vale más otro día. */
function Gemelo({ d, abierto, abre, leyo }: { d: Dinamica; abierto: boolean; abre: () => void; leyo: boolean }) {
  const { eventos } = useAvance(), jugada = apuestas(eventos).some((e) => e.dinamica === d.id);
  if (!jugada) return null;
  return <section className="prob"><div className="banda"><div className="ancho"><h2>Problema gemelo</h2><p className="leer" style={{ marginTop: 12 }}>{leyo ? "Es el mismo problema con otros números y sin figura. Resolverlo otro día ayuda a recordarlo mejor. Si la ficha ya se abrió, llega al Repaso a partir del segundo día." : "Ya completaste esta dinámica. Este problema la repasa con otros números y sin figura."}</p>
    {abierto ? <ol className="pro"><UnProblema p={d.gemelo} n={1} ficha={d.fichas[0]} clave={claveGemelo(d.id)} /></ol> : <Boton principal={!leyo} style={{ marginTop: 20 }} onClick={abre}>Resolverlo ahora</Boton>}
  </div></div></section>;
}
