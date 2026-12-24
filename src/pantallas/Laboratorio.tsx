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
import { apuestas, calibra, cerca, claveGemelo, compara, explica, frenteAlTercero, SEGURIDAD, seCalifica, sinResultado } from "../laboratorio/apuestas";
import type { Dinamica } from "../tipos";
import { UnProblema } from "./Problemas";

const piezas = () => import("../laboratorio");
/** Lo que marcan los mandos, en orden: el número de cada regla y la opción elegida de cada grupo. */
const grupos = (f: HTMLElement) => [...f.querySelectorAll<HTMLElement>("input, [role=group]")];
const leeMandos = (f: HTMLElement) => grupos(f).map((g) => (g instanceof HTMLInputElement ? Number(g.value) : [...g.children].findIndex((b) => b.getAttribute("aria-pressed") === "true")));
const ponMandos = (f: HTMLElement, l: number[]) => grupos(f).forEach((g, i) => {
  if (!Number.isFinite(l[i])) return;
  if (g instanceof HTMLInputElement) { g.value = String(l[i]); g.dispatchEvent(new Event("input", { bubbles: true })); } else (g.children[l[i]] as HTMLElement | undefined)?.click();
});
const valor = (d: Dinamica, x: number) => (d.apuesta.o ? d.apuesta.o[x] : `${num(x, 2)} ${d.apuesta.unidad}`);

export function Laboratorio() {
  const { eventos } = useAvance(), hechas = apuestas(eventos), ref = useRef<HTMLDivElement>(null), cal = calibra(hechas).filter((x) => x.n);
  const gemelos = new Set(eventos.flatMap((e) => (e.tipo === "respuesta" && e.bien ? [e.ejercicio] : [])));
  useEffect(() => { let quita = () => {}, fuera = false; void piezas().then((m) => { if (!fuera) quita = monta(ref.current!, m.laCiudad); }); return () => { fuera = true; quita(); }; }, []);
  return <>
    <div className="banda"><div className="ancho"><h1>Laboratorio</h1><p className="entrada" style={{ marginTop: 16 }}>En cada dinámica apuestas un resultado y después lo comparas con el de una simulación.</p>
      <ol className="lista">{dinamicas.map((d) => { const u = hechas.filter((e) => e.dinamica === d.id).at(-1), queda = sinResultado(d.id, eventos); return <li key={d.id}><a className="item" href={`#/laboratorio/${d.id}`}><b>{d.titulo}</b><span className="r">{d.linea}</span><span className="menor">{queda ? `Apuesta ${d.apuesta.o ? "registrada" : num(queda.apuesta, 2)}, sin resultado todavía` : u ? <>{d.apuesta.o ? (u.cerca ? "Acierto" : "Sin acierto") : `Apuesta ${num(u.apuesta, 2)}, ${seCalifica(d.id) ? "resultado" : "tercer estudio"} ${num(u.real, 2)}`}<br />{gemelos.has(claveGemelo(d.id)) ? "" : "Problema gemelo pendiente"}</> : `Capítulo ${d.capitulo}`}</span></a></li>; })}</ol>
      {cal.length > 0 && <section style={{ marginTop: 64 }}><h2>Aciertos según la seguridad</h2><p className="leer" style={{ marginTop: 12 }}>Apuestas que quedaron cerca del resultado, según la seguridad que marcaste. Cuenta solo la primera de cada pregunta. Las que marcaste con mucha seguridad y quedaron lejos indican qué conviene repasar.</p>
        <ul className="lista">{cal.map((x) => <li key={x.k}><div className="item"><b>{x.dice}</b><span className="r">{x.bien} de {x.n} {x.n === 1 ? "apuesta" : "apuestas"} cerca</span></div></li>)}</ul></section>}
    </div></div>
    <section className="escena"><div className="banda"><div className="ancho"><h2>La Ciudad</h2><p className="leer">Población inventada que usan casi todas las dinámicas. Ningún dato sale de una encuesta real.</p><div className="figura" data-figura="la-ciudad" ref={ref} /></div></div></section>
  </>;
}

type Fase = { apuesta: number; seguridad: Seguridad } | null;

export function UnaDinamica({ id }: { id: string }) {
  const d = dinamicas.find((x) => x.id === id), [vuelta, pon] = useRecuerdo("vuelta", 0), { listo } = useAvance();
  if (!d) return <NoEncontrada titulo="Dinámica no encontrada" causa="Ninguna dinámica tiene esta dirección." ruta="/laboratorio" rotulo="Ir al Laboratorio" />;
  if (!listo) return null; // hasta leer el avance no se sabe si quedó una apuesta sin resultado
  return <Mesa key={vuelta} d={d} vuelta={vuelta} otra={() => { pon(vuelta + 1); scrollTo(0, 0); }} />;
}

function Mesa({ d, vuelta, otra }: { d: Dinamica; vuelta: number; otra: () => void }) {
  const { eventos } = useAvance(), [queda] = useState(() => sinResultado(d.id, eventos)); // se apostó y se salió: sigue donde estaba
  const ref = useRef<HTMLDivElement>(null), juego = useRef<{ alApostar(v: number): void; previo?(v: number): void } | null>(null), mandos = useRef<HTMLFieldSetElement | null>(null), apostado = useRef<Fase>(queda);
  const [listo, ponListo] = useState(true), [fase, ponFase] = useRecuerdo<Fase>(`fase-${vuelta}`, queda), [real, ponReal] = useRecuerdo<number | null>(`real-${vuelta}`, null), [t, ponT] = useState(""), [op, ponOp] = useState(-1), [falta, ponFalta] = useState("");
  const [frase, ponFrase] = useRecuerdo(`frase-${vuelta}`, ""), [leyo, ponLeyo] = useRecuerdo(`leyo-${vuelta}`, false), [gemelo, ponGemelo] = useRecuerdo(`gemelo-${vuelta}`, false);
  const [decidio, ponDecidio] = useRecuerdo(`decision-${vuelta}`, ""), [tras, ponTras] = useState<HTMLElement | null>(null); // tras: donde se lee el resultado, junto a la figura
  const [vista, ponVista] = useRecuerdo<{ semilla: number; mandos: ReturnType<typeof leeMandos> } | null>(`mesa-${vuelta}`, null), [volvio] = useState(real !== null ? fase : null); // ya vio el resultado, fue a una ficha y volvió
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
        juego.current = m.JUEGOS[d.id]({ ...caja, semilla, mandos: f, listo: ponListo, revela: ({ real: r, decision = "" }) => {
          const a = apostado.current;
          if (!a) return;
          apostado.current = null; // solo cuenta la primera vez
          ponVista({ semilla, mandos: leeMandos(f) });
          f.disabled = false; f.hidden = f.childElementCount === 0;
          ponDecidio(decision); ponReal(r);
          anota({ tipo: "dinamica", dinamica: d.id, apuesta: a.apuesta, seguridad: a.seguridad, real: r, cerca: !seCalifica(d.id) ? undefined : o ? a.apuesta === r : d.id === "sube-baja" ? Math.abs(a.apuesta - r) <= 1 : cerca(a.apuesta, r, deCien(d)), decision, semilla });
        } });
        caja.raiz.append(t);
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
  const multa = !seCalifica(d.id), bien = fase && real !== null && (o ? fase.apuesta === real : d.id === "sube-baja" ? Math.abs(fase.apuesta - real) <= 1 : cerca(fase.apuesta, real, deCien(d)));
  const mensaje = fase && real !== null ? explica(d.apuesta.rangos, fase.apuesta, decidio, !!bien) : undefined;
  return <article data-dinamica={d.id}>
    <div className="banda" style={{ paddingBottom: 40 }}><div className="ancho"><p className="migas"><a href="#/laboratorio">Laboratorio</a><a href={`#/capitulo/${d.capitulo}`}>Capítulo {d.capitulo}: {CAPITULOS[d.capitulo - 1].titulo}</a></p><h1>{d.titulo}</h1><div className="intro" style={{ marginTop: 20 }}><Html html={d.html} /></div></div></div>
    <section className="escena" id="mesa"><div className="banda"><div className="ancho">
      <div className={`figura${fase ? " jugada" : ""}`} ref={ref} />
      {tras && createPortal(<div aria-live="polite">{fase && real !== null && <>
        <p><b>{multa ? `Apuesta: ${valor(d, fase.apuesta)}. Tercer estudio: 1.2 puntos.` : d.id === "sube-baja" ? `Apuesta: ${num(fase.apuesta)}. Aciertos: ${real}.` : o ? `Apuesta: ${o[fase.apuesta].split(":")[0]}. Resultado: ${o[real].split(":")[0]}.` : `Apuesta: ${num(fase.apuesta, 2)}. Resultado: ${num(real, Math.abs(real) < 5 ? 2 : 1)}.`}</b> {multa ? frenteAlTercero(fase.apuesta) : o || d.id === "sube-baja" ? "" : compara(fase.apuesta, real, deCien(d))} {!multa && !bien && fase.seguridad === "seguro" ? "La marcaste con mucha seguridad: conviene leer la explicación con detalle." : ""}</p>
        {mensaje && <Html html={mensaje} como="p" />}
        <div className="fila"><Boton principal onClick={() => document.getElementById("despues")?.scrollIntoView({ behavior: quieto() ? "auto" : "smooth" })}>{leyo ? "Ver la explicación" : "Ir a la explicación"}</Boton></div></>}</div>, tras)}
      <div className="apuesta" aria-live="polite">{fase ? <p className="rotulo">Apuesta: {valor(d, fase.apuesta)}. {SEGURIDAD.find(([k]) => k === fase.seguridad)![1]}.</p> : <>
        <Html html={d.apuesta.p} como="h3" clase="" />
        {o ? <div className="fila" style={{ marginTop: 16 }}>{orden.map((i) => <Boton key={i} aria-pressed={op === i} onClick={() => ponOp(i)}>{o[i]}</Boton>)}</div>
          : <label className="cifra"><span className="rotulo">Apuesta</span><input value={t} inputMode="text" autoComplete="off" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); document.querySelector<HTMLElement>("[data-seguridad]")?.focus(); } }} onChange={(e) => { ponT(e.target.value); juego.current?.previo?.(leeApuesta(e.target.value)); }} /><span className="rotulo">{unidad}</span></label>}
        <p className="rotulo" style={{ margin: "20px 0 8px" }}>¿Con cuánta seguridad? La apuesta se registra al elegir.</p>
        <div className="fila">{SEGURIDAD.map(([k, x]) => <Boton key={k} data-seguridad={k} disabled={!listo} onClick={() => apuesta(k)}>{x}</Boton>)}</div>
        {(falta || !listo) && <p className="rotulo" style={{ marginTop: 12 }}>{listo ? falta : "El diseño supera el presupuesto. Cambia el número de manzanas o de hogares."}</p>}</>}
      </div>
    </div></div></section>
    {fase && real !== null && <div className="banda" id="despues"><div className="ancho">
      {!leyo ? <section style={{ maxWidth: 720 }}><h2>¿Por qué salió así?</h2><label className="aviso" htmlFor="frase" style={{ display: "block", margin: "8px 0 12px" }}>Escribe tu explicación antes de leer la de la app. Se guarda en la ficha.</label><textarea id="frase" value={frase} onChange={(e) => ponFrase(e.target.value)} />
        <div className="fila" style={{ marginTop: 12 }}><Boton principal onClick={() => { if (frase.trim()) anota({ tipo: "nota", ficha: d.fichas[0], clase: "explicacion", texto: frase.trim() }); ponLeyo(true); }}>{frase.trim() ? "Guardar y comparar" : "Leer sin escribir"}</Boton></div></section>
        : <section><h2>Explicación</h2><div className="sec"><Html html={d.despues} /><div style={{ display: "grid", gap: 24, alignContent: "start" }}>{frase.trim() && <aside className="margen"><h4>Explicación propia</h4><p style={{ whiteSpace: "pre-wrap" }}>{frase}</p></aside>}<aside className="margen"><h4>Señal de aprendizaje</h4><Html html={d.senal} clase="" /></aside></div></div>
          <div className="fila" style={{ marginTop: 32 }}>{d.fichas.map((x) => <Boton key={x} principal onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}<Boton onClick={otra}>Repetir la dinámica</Boton><Boton onClick={() => ve("/laboratorio")}>Volver al laboratorio</Boton></div></section>}
    </div></div>}
    {(leyo || (!fase && vuelta === 0)) && <Gemelo d={d} abierto={gemelo} abre={() => ponGemelo(true)} leyo={leyo} />}
  </article>;
}

const deCien = (d: Dinamica) => d.apuesta.unidad === "de cada 100";

/** El mismo problema con otros números y sin figura. Vale más otro día. */
function Gemelo({ d, abierto, abre, leyo }: { d: Dinamica; abierto: boolean; abre: () => void; leyo: boolean }) {
  const { eventos } = useAvance(), jugada = apuestas(eventos).some((e) => e.dinamica === d.id);
  if (!jugada) return null;
  return <section className="prob"><div className="banda"><div className="ancho"><h2>Problema gemelo</h2><p className="leer" style={{ marginTop: 12 }}>{leyo ? "Es el mismo problema con otros números y sin figura. Resolverlo otro día cuesta más y ayuda a recordarlo mejor." : "Ya completaste esta dinámica. Este problema la repasa con otros números y sin figura."}</p>
    {abierto ? <ol className="pro"><UnProblema p={d.gemelo} n={1} ficha={d.fichas[0]} clave={claveGemelo(d.id)} /></ol> : <Boton principal={!leyo} style={{ marginTop: 20 }} onClick={abre}>Resolverlo ahora</Boton>}
  </div></div></section>;
}
