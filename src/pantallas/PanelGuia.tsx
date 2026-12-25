import { useRef, useState } from "react";
import { MODELOS } from "../guias";
import { alAbrir, calcula, elegida, filasDe, registro, type Campo, type Datos, type Intervalo, type Modelo, type Resultado } from "../guias/modelo";
import { Boton, Copiable, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import { fijo } from "../comun/numeros";
import { porId } from "../catalogo";
import { Calculadora } from "./Calculadora";
import type { Guia } from "../tipos";

const hoy = () => new Date().toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });

/** Los pasos a un lado, con sus campos, y un solo resultado que los sigue a todos. */
export function PasosConDatos({ g }: { g: Guia }) {
  const m = MODELOS[g.id], [x, pon] = useRecuerdo<Datos>("datos", alAbrir(m)), [antes, ponAntes] = useState<Datos | null>(null), r = calcula(m, x);
  const cambia = (y: Datos) => { ponAntes(null); pon({ ...x, ...y }); }, inicial = alAbrir(m), igual = Object.keys(inicial).every((k) => x[k] === inicial[k]);
  return <div className="con-datos"><div className="pasos-datos">{g.pasos.map((p, i) => <section className="paso" key={i}><h2>{i + 1}. {p.titulo}</h2><Html html={p.html} />{p.campos && <Campos m={m} claves={p.campos} x={x} cambia={cambia} r={r} />}{p.calculadora && <div className="aparte"><Calculadora cual={p.calculadora.cual} /></div>}</section>)}
    {typeof r !== "string" && <a className="cifras-abajo" href="#resultado" onClick={(e) => { e.preventDefault(); document.getElementById("resultado")?.scrollIntoView({ block: "start" }); }}>{r.titulo && <b>{r.titulo}</b>}{r.cifras.slice(0, 3).map((c) => <span key={c.r}><small>{c.r}</small> <b>{c.v}</b></span>)}</a>}</div>
    <section className="resultado" aria-labelledby="resultado"><h2 id="resultado">Resultado</h2>
      <div aria-live="polite">{typeof r === "string" ? <p className="leer">{r}</p> : <Cifras r={r} />}</div>
      {typeof r !== "string" && r.texto && <><h3>Texto para el informe</h3><p className="codigo copia"><Marcado t={r.texto} /></p><Copiable key={r.texto} rotulo="Copiar el texto" texto={r.texto} /></>}
      <div className="fila otros">{typeof r !== "string" && <Copiable key={JSON.stringify(x)} rotulo="Copiar datos y resultado" texto={registro(g.titulo, m, x, hoy())!} />}
        {antes ? <Boton onClick={() => { pon(antes); ponAntes(null); }}>Deshacer</Boton> : !igual && <Boton onClick={() => { ponAntes(x); pon(inicial); }}>Valores iniciales</Boton>}</div>
    </section>
  </div>;
}

const Cifras = ({ r }: { r: Resultado }) => <>{r.titulo && <p className="metodo">{r.titulo}</p>}{r.partes?.map((p) => <div className="parte" key={p.r}><h3>{p.r}</h3><p className="leer">{p.t}</p></div>)}{r.fichas && <div className="fila">{r.fichas.map((f) => <a className="b dos chico" key={f} href={`#/ficha/${f}`}>{porId.get(f)?.titulo}</a>)}</div>}{r.cifras.length > 0 && <dl className="cifras">{r.cifras.map((c) => <div key={c.r}><dt>{c.r}</dt><dd className={c.v.length > 9 ? "larga" : ""}>{c.v}</dd></div>)}</dl>}{r.intervalo && <Dibujo {...r.intervalo} />}{r.avisos?.map((a) => <p className="aviso" key={a}>{a}</p>)}</>;
/** Lo que falta completar va entre corchetes y con marcador. */
const Marcado = ({ t }: { t: string }) => <>{t.split(/(\[[^\]]+\])/).map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : s))}</>;

function Dibujo({ valor, de, a, min, max, marca, dice }: Intervalo) {
  const en = (v: number) => 20 + (560 * (Math.min(max, Math.max(min, v)) - min)) / (max - min);
  return <svg className="intervalo" viewBox="0 0 600 96" role="img" aria-label={`Intervalo de ${fijo(de, 1)} a ${fijo(a, 1)}${dice ? `. ${dice} en ${fijo(marca!, 1)}` : ""}`}>
    <line x1="20" x2="580" y1="62" y2="62" stroke="var(--tinta)" />
    {marca !== undefined && <><line x1={en(marca)} x2={en(marca)} y1="10" y2="70" stroke="var(--tinta)" strokeDasharray="4 4" /><text x={Math.min(520, Math.max(80, en(marca)))} y="90" textAnchor="middle">{dice}</text></>}
    <g className="se-mueve" style={{ transform: `translateX(${en(de)}px)` }}><rect className="se-estira" y="33" height="6" width="1" style={{ transform: `scaleX(${en(a) - en(de)})` }} fill="var(--azul-texto)" /></g>
    <g className="se-mueve" style={{ transform: `translateX(${en(valor)}px)` }}><circle cy="36" r="9" fill="var(--azul-texto)" /></g>
  </svg>;
}

const suelto = (c: Campo) => !c.opciones && !c.tabla;
type Cambia = { x: Datos; cambia: (y: Datos) => void };
function Campos({ m, claves, x, cambia, r }: Cambia & { m: Modelo; claves: string[]; r: Resultado | string }) {
  const ven = claves.map((k) => [k, m.campos[k]] as const).filter(([, c]) => c.ve?.(x) ?? true), grupos: (readonly [string, Campo])[][] = [];
  for (const c of ven) { const u = grupos.at(-1); if (u && suelto(c[1]) && suelto(u[0][1])) u.push(c); else grupos.push([c]); }
  return <div className="calc">{grupos.map((g) => g[0][1].opciones ? <Opciones key={g[0][0]} k={g[0][0]} c={g[0][1]} x={x} cambia={cambia} /> : g[0][1].tabla ? <Tabla key={g[0][0]} k={g[0][0]} c={g[0][1]} x={x} cambia={cambia} salidas={typeof r === "string" ? undefined : r.filas} /> : <div className="campos" key={g[0][0]}>{g.map(([k, c]) => <label key={k} className={c.texto ? "ancha" : ""}><span>{c.r}</span><input value={x[k]} inputMode={c.texto ? "text" : "decimal"} autoComplete="off" placeholder={c.nota ?? ""} onChange={(e) => cambia({ [k]: e.target.value })} /></label>)}</div>)}</div>;
}
function Tabla({ k, c, x, cambia, salidas }: Cambia & { k: string; c: Campo; salidas?: string[][] }) {
  const t = c.tabla!, filas = filasDe(x[k]), ref = useRef<HTMLDivElement>(null), pon = (f: string[][]) => cambia({ [k]: f.map((y) => y.join("|")).join("\n") });
  // Al agregar o quitar una fila, el foco va a la última: la que se borró ya no está.
  const sigue = () => requestAnimationFrame(() => ref.current?.querySelector<HTMLInputElement>(".fila-tabla:last-of-type input")?.focus());
  return <div className={`tabla-datos${t.columnas.length > 2 ? " ancha-tres" : ""}`} ref={ref} role="group" aria-label={c.r}><div className="fila-tabla rotulos" aria-hidden="true">{[...t.columnas, ...t.salidas].map((y) => <span key={y}>{y}</span>)}<span /></div>
    {filas.map((f, i) => <div className="fila-tabla" key={i}>{t.columnas.map((y, j) => <input key={y} aria-label={`${y}, ${t.fila} ${i + 1}`} value={f[j] ?? ""} inputMode={j ? t.teclado ?? "numeric" : "text"} autoComplete="off" onChange={(e) => pon(filas.map((g, a) => (a === i ? t.columnas.map((_, b) => (b === j ? e.target.value.replace(/\|/g, " ") : g[b] ?? "")) : g)))} />)}
      {t.salidas.map((y, j) => <span className="salida" key={y}><small>{y} </small>{salidas?.[i]?.[j] ?? ""}</span>)}
      <button className="quita" aria-label={`Quitar ${t.fila} ${i + 1}`} disabled={filas.length < 3} onClick={() => { pon(filas.filter((_, a) => a !== i)); sigue(); }}><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" /></svg></button></div>)}
    <Boton onClick={() => { pon([...filas, t.columnas.map(() => "")]); sigue(); }}>{`Agregar ${t.fila}`}</Boton></div>;
}
const Opciones = ({ k, c, x, cambia }: Cambia & { k: string; c: Campo }) => <div className={`opciones${c.opciones!.some((o) => o.d) ? " largas" : ""}`} role="group" aria-labelledby={`op-${k}`}><p id={`op-${k}`}>{c.r}</p>
  <div>{c.opciones!.map((o) => <Boton key={o.v} aria-pressed={elegida(o, x, x[k])} onClick={() => cambia(o.pone ?? { [k]: o.v })}><span>{o.r}</span>{o.d && <span>{o.d}</span>}</Boton>)}</div>{c.nota && <p className="menor">{c.nota}</p>}</div>;
