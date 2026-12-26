import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Estado } from "../avance/eventos";
import { CAPITULOS, capituloDe, edicionLohr, enLista, fichas, lohr, PARTES, porId, usaDe } from "../catalogo";
import { llano } from "../buscador/buscar";
import { seccionDe, type Filtrada, type Simbolo } from "../buscador/filtro";
import { Boton, Html, Marca, quieto } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import type { Resumen } from "../tipos";

/* Las listas del Índice. Reciben lo que dejó el filtro, o null si no hay nada escrito. */

export const DICE: Record<Estado, string> = { "sin ver": "Sin abrir", vista: "Vista", "en marcha": "En curso", "por afirmar": "Por consolidar", dominada: "Dominada" };
type Lista = { hallo: Map<string, string> | null; estados: Map<string, Estado> };

const lleva = (id: string) => { const e = document.getElementById(id); if (!e) return; e.scrollIntoView({ behavior: quieto() ? "instant" : "smooth", block: "start" }); (e.querySelector<HTMLElement>("a") ?? e).focus({ preventScroll: true }); };
/** Una tira fija con un botón por grupo. */
const Tira = ({ rotulo, van }: { rotulo: string; van: { id: string; dice: string; nombre?: string; aqui?: boolean }[] }) => <nav className="tira" aria-label={rotulo}>{van.map((x) => <button type="button" key={x.id} aria-label={x.nombre} aria-current={x.aqui ? "true" : undefined} onClick={() => lleva(x.id)}>{x.dice}</button>)}</nav>;

export const FilaFicha = ({ f, estado, motivo, definicion, cap }: { f: Resumen; estado: Estado; motivo?: string; definicion?: boolean; cap?: boolean }) => <a className="fil" href={`#/ficha/${f.id}`}><Marca estado={estado} /><span><b>{f.titulo}</b>{definicion && <Html html={f.escrita ? f.respuesta : "Por escribir."} como="span" clase="def" />}{motivo && <span className="menor">{motivo}</span>}{cap && <span className="menor">Capítulo {f.cap}</span>}<span className="oculto">{DICE[estado]}</span></span></a>;

const FILTROS: Estado[] = ["sin ver", "en marcha", "por afirmar", "dominada"];
export function Capitulos({ hallo, estados }: Lista) {
  const [solo, ponSolo] = useRecuerdo<Estado | "">("solo", ""), [def, ponDef] = useRecuerdo("definiciones", false), [conFichas, ponConFichas] = useRecuerdo("con-fichas", false, true);
  // Sin filtros, los capítulos van con su nombre y por tema. Las fichas se ven al pedirlas, o cuando el filtro habla de ellas.
  const nombres = !conFichas && !hallo && !solo && !def;
  const respondida = (f: Resumen) => !["sin ver", "vista"].includes(estados.get(f.id)!), van = CAPITULOS.map((c) => c.fichas.filter(respondida).length);
  const enCurso = CAPITULOS.findLast((c, i) => van[i] > 0 && van[i] < c.fichas.length)?.n ?? CAPITULOS.find((_, i) => !van[i])?.n;
  const l = CAPITULOS.map((c) => ({ c, f: c.fichas.filter((f) => (!hallo || hallo.has(f.id)) && (!solo || estados.get(f.id) === solo)) })).filter((x) => x.f.length);
  return <><div className="fila" style={{ marginTop: 16 }}>{!hallo && !solo && !def && <Boton className="chico" aria-pressed={conFichas} onClick={() => ponConFichas(!conFichas)}>Fichas de cada capítulo</Boton>}<Boton className="chico" aria-pressed={def} onClick={() => ponDef(!def)}>Definiciones</Boton>{FILTROS.map((e) => <Boton key={e} className="chico" aria-pressed={solo === e} onClick={() => ponSolo(solo === e ? "" : e)}>{DICE[e]}</Boton>)}</div>
    {nombres && PARTES.map((p) => <section className="grupo" key={p.clave}><div className="cabeza"><h2>{p.titulo}</h2><p className="menor">{p.caps.length} capítulos</p></div><ol className="fils">{p.caps.map((n) => { const c = capituloDe(n), hechas = van[CAPITULOS.indexOf(c)]; return <li key={n}><a className="fil capitulo" href={`#/capitulo/${n}`} aria-current={n === enCurso ? "true" : undefined}><span className="num">{n}</span><span><b>{c.titulo}</b><span className="menor">{hechas ? `${hechas} de ${c.fichas.length} fichas con respuestas` : `${c.fichas.length} fichas`}</span></span>{n === enCurso && <span className="sigue-aqui">{hechas ? "Seguir" : "Empezar"}</span>}</a></li>; })}</ol></section>)}
    {!nombres && !hallo && !solo && <Tira rotulo="Capítulos" van={CAPITULOS.map((c) => ({ id: `cap-${c.n}`, dice: String(c.n), nombre: `Capítulo ${c.n}${c.n === enCurso ? ", en curso" : ""}`, aqui: c.n === enCurso }))} />}
    {!nombres && l.map(({ c, f }) => { const usa = usaDe(c.n), n = van[CAPITULOS.indexOf(c)]; return <section className="grupo" key={c.n} id={`cap-${c.n}`}><div className="cabeza"><h2><a href={`#/capitulo/${c.n}`}><span className="num">{c.n}</span>{c.titulo}</a></h2><p className="menor">{usa.length ? `Usa ${enLista(usa)}. ` : "No necesita otros capítulos. "}{n > 0 && `${n} de ${c.fichas.length} fichas con respuestas.`}</p></div><ul className="fils">{f.map((x) => <li key={x.id}><FilaFicha f={x} estado={estados.get(x.id)!} motivo={hallo?.get(x.id)} definicion={def} /></li>)}</ul></section>; })}
    {!l.length && solo && <p className="leer" style={{ marginTop: 24 }}>Ninguna ficha{hallo ? " de este filtro" : ""} tiene el estado "{DICE[solo].toLowerCase()}".</p>}</>;
}

/** Los nombres de la A a la Z. Cada nombre va una vez y reúne sus fichas. */
const limpio = (s: string) => llano(s).replace(/^[^\p{L}\d]*/u, ""), titulos = new Set(fichas.map((f) => llano(f.titulo)));
const NOMBRES = (() => {
  const m = new Map<string, { n: string; de: Resumen[]; titulo: boolean }>();
  for (const f of fichas) for (const [i, n] of [f.titulo, ...f.alias, ...f.simbolos.filter((x) => /^\d?[A-Z]{2,}\d?$|^DiD$|^fpc$/.test(x))].entries()) {
    const k = llano(n);
    if (!limpio(n) || (i > 0 && titulos.has(k) && k === llano(f.titulo))) continue;
    if (!m.has(k)) m.set(k, { n: n[0].toUpperCase() + n.slice(1), de: [], titulo: false });
    const x = m.get(k)!;
    if (!i) { x.titulo = true; x.n = n; x.de = [f, ...x.de.filter((y) => y !== f)]; } else if (!x.de.includes(f)) x.de.push(f);
  }
  return [...m.values()].sort((a, b) => limpio(a.n).localeCompare(limpio(b.n), "es", { numeric: true }));
})();
const letraDe = (n: string) => { const l = limpio(n)[0].normalize("NFD")[0].toUpperCase(); return /\d/.test(l) ? "0-9" : /[A-Z]/.test(l) ? (limpio(n)[0] === "ñ" ? "Ñ" : l) : "Griegas"; };

export function Letras({ hallo, coincide }: { hallo: Lista["hallo"]; coincide: (...t: string[]) => boolean }) {
  const [otros, ponOtros] = useRecuerdo("otros", false);
  const g = useMemo(() => { const m = new Map<string, typeof NOMBRES>(); for (const x of NOMBRES) if (hallo ? coincide(x.n) || (x.titulo && hallo.has(x.de[0].id)) : x.titulo || otros) { const l = letraDe(x.n); m.set(l, [...(m.get(l) ?? []), x]); } return [...m]; }, [hallo, coincide, otros]);
  return <>{!hallo && <><div className="fila" style={{ marginTop: 16 }}><Boton className="chico" aria-pressed={otros} onClick={() => ponOtros(!otros)}>Incluir otros nombres</Boton></div><Tira rotulo="Letras" van={g.map(([l]) => ({ id: `letra-${l}`, dice: l }))} /></>}
    {g.map(([l, x]) => <section className="letra" key={l} id={`letra-${l}`}><h2>{l}</h2><ul className="nombres">{x.map((y) => <li key={y.n} className={y.titulo ? "es" : undefined}>{y.titulo ? <><a href={`#/ficha/${y.de[0].id}`}>{y.n}</a>{y.de.slice(1).map((f) => <span key={f.id} className="menor">También <a href={`#/ficha/${f.id}`}>{f.titulo}</a></span>)}</> : <>{y.n}, {y.de.map((f, i) => <span key={f.id}>{i ? " y " : ""}<a href={`#/ficha/${f.id}`}>{f.titulo}</a></span>)}</>}</li>)}</ul></section>)}</>;
}

export function Simbolos({ l, filtrado }: { l: Simbolo[]; filtrado: boolean }) {
  const [todos, ponTodos] = useRecuerdo("expresiones", false), van = filtrado || todos ? l : l.filter((s) => s.corto), letras = [...new Set(van.map((s) => s.letra))];
  let antes: string | undefined;
  return <>{!filtrado && <><div className="fila" style={{ marginTop: 16 }}><Boton className="chico" aria-pressed={todos} onClick={() => ponTodos(!todos)}>Incluir expresiones</Boton></div><Tira rotulo="Letras" van={letras.map((x) => ({ id: `simbolo-${x || "otros"}`, dice: x || "Otros" }))} /></>}
    <ul className="simbolos">{van.map((s) => { const primera = s.letra !== antes; antes = s.letra; return <li key={s.k} id={primera ? `simbolo-${s.letra || "otros"}` : undefined}><Html html={s.html} clase="signo" /><ul>{s.usos.map((u, i) => <li key={i}>{u.dice ? <Html html={u.dice} como="span" clase="" /> : <span />}<a href={`#/ficha/${u.ficha}`}>{porId.get(u.ficha)!.titulo}</a></li>)}</ul></li>; })}</ul></>;
}

const CON = lohr.map((x) => ({ ...x, f: fichas.filter((f) => f.lohr.includes(x.clave)) }));
export const seccionesLohr = (hallo: Lista["hallo"], coincide: (...t: string[]) => boolean) => (hallo ? CON.filter((x) => coincide(x.tema) || x.f.some((f) => hallo.has(f.id))) : CON);
export function Lohr({ l, filtrado }: { l: typeof CON; filtrado: boolean }) {
  const [pagina, ponPagina] = useState(""), n = Number(pagina), aqui = n > 0 ? seccionDe(lohr, n) : undefined, ultima = lohr.at(-1)!.pagina;
  const sirve = aqui && n <= ultima + 20 ? aqui : undefined;
  useEffect(() => { if (sirve) document.getElementById(`lohr-${sirve.clave}`)?.scrollIntoView({ behavior: quieto() ? "instant" : "smooth", block: "center" }); }, [sirve?.clave]);
  return <><p className="leer" style={{ marginTop: 16 }}>Las secciones y páginas son de la {edicionLohr}.ª edición.</p>
    {!filtrado && <div className="busca-pagina"><label className="etiqueta">Página del libro<input className="campo" inputMode="numeric" value={pagina} onChange={(e) => ponPagina(e.target.value.replace(/\D/g, "").slice(0, 3))} /></label><p role="status">{sirve ? <>La última sección de esta lista antes de esa página es la <b>{sirve.seccion}</b>, {sirve.tema.toLowerCase()}. Empieza en la {sirve.pagina}.</> : pagina ? `Las secciones de esta lista van de la página ${lohr[0].pagina} a la ${ultima}.` : ""}</p></div>}
    {[...new Set(l.map((x) => x.clave.split(".")[0]))].map((c) => <section className="grupo" key={c}><div className="cabeza"><h2>{c === "A" ? "Apéndice A" : `Capítulo ${c}`}</h2></div><ul className="lohr">{l.filter((x) => x.clave.split(".")[0] === c).map((x) => <li key={x.clave} id={`lohr-${x.clave}`} className={sirve?.clave === x.clave ? "aqui" : undefined}><b>{x.seccion}</b><span>{x.tema}<span className="menor">Página {x.pagina}{x.f.length || x.tema === "Ejercicios" ? "" : ". Sin ficha"}</span></span><span className="enlaces">{x.f.map((f) => <a key={f.id} href={`#/ficha/${f.id}`}>{f.titulo}</a>)}</span></li>)}</ul></section>)}</>;
}

/** Ninguna ficha tiene todas las palabras: las más cercanas, en ese orden. */
export const Parecidas = ({ l, estados }: { l: Filtrada[]; estados: Map<string, Estado> }): ReactNode => <><p className="leer" style={{ marginTop: 24 }}>Ninguna ficha contiene todas esas palabras. Resultados parecidos, del más cercano al más lejano:</p><ul className="parecidas">{l.map((x) => <li key={x.id}><FilaFicha f={porId.get(x.id)!} estado={estados.get(x.id)!} definicion cap /></li>)}</ul></>;
