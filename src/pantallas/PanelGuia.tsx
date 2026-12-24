import { useState } from "react";
import { MODELOS } from "../guias";
import { alAbrir, calcula, elegida, registro, type Campo, type Datos, type Intervalo, type Modelo, type Resultado } from "../guias/modelo";
import { Boton, Copiable, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import { fijo } from "../comun/numeros";
import type { Guia } from "../tipos";

const hoy = () => new Date().toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });

/** Los pasos a un lado, con sus campos, y un solo resultado que los sigue a todos. */
export function PasosConDatos({ g }: { g: Guia }) {
  const m = MODELOS[g.id], [x, pon] = useRecuerdo<Datos>("datos", alAbrir(m)), [antes, ponAntes] = useState<Datos | null>(null), r = calcula(m, x);
  const cambia = (y: Datos) => { ponAntes(null); pon({ ...x, ...y }); }, inicial = alAbrir(m), igual = Object.keys(inicial).every((k) => x[k] === inicial[k]);
  return <div className="con-datos"><div className="pasos-datos">{g.pasos.map((p, i) => <section className="paso" key={i}><h2>{i + 1}. {p.titulo}</h2><Html html={p.html} />{p.campos && <Campos m={m} claves={p.campos} x={x} cambia={cambia} />}</section>)}
    {typeof r !== "string" && <a className="cifras-abajo" href="#resultado" onClick={(e) => { e.preventDefault(); document.getElementById("resultado")?.scrollIntoView({ block: "start" }); }}>{r.cifras.slice(0, 3).map((c) => <span key={c.r}><small>{c.r}</small> <b>{c.v}</b></span>)}</a>}</div>
    <section className="resultado" aria-labelledby="resultado"><h2 id="resultado">Resultado</h2>
      <div aria-live="polite">{typeof r === "string" ? <p className="leer">{r}</p> : <Cifras r={r} />}</div>
      {typeof r !== "string" && r.texto && <><h3>Texto para el informe</h3><p className="codigo copia"><Marcado t={r.texto} /></p><Copiable key={r.texto} rotulo="Copiar el texto" texto={r.texto} /></>}
      <div className="fila otros">{typeof r !== "string" && <Copiable key={JSON.stringify(x)} rotulo="Copiar datos y resultado" texto={registro(g.titulo, m, x, hoy())!} />}
        {antes ? <Boton onClick={() => { pon(antes); ponAntes(null); }}>Deshacer</Boton> : !igual && <Boton onClick={() => { ponAntes(x); pon(inicial); }}>Valores iniciales</Boton>}</div>
    </section>
  </div>;
}

const Cifras = ({ r }: { r: Resultado }) => <><dl className="cifras">{r.cifras.map((c) => <div key={c.r}><dt>{c.r}</dt><dd>{c.v}</dd></div>)}</dl>{r.intervalo && <Dibujo {...r.intervalo} />}{r.avisos?.map((a) => <p className="aviso" key={a}>{a}</p>)}</>;
/** Lo que falta completar va entre corchetes y con marcador. */
const Marcado = ({ t }: { t: string }) => <>{t.split(/(\[[^\]]+\])/).map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : s))}</>;

function Dibujo({ valor, de, a, min, max, marca, dice }: Intervalo) {
  const en = (v: number) => 20 + (560 * (Math.min(max, Math.max(min, v)) - min)) / (max - min);
  return <svg className="intervalo" viewBox="0 0 600 96" role="img" aria-label={`Intervalo de ${fijo(de, 1)} a ${fijo(a, 1)}${dice ? `. ${dice} en ${fijo(marca!, 1)}` : ""}`}>
    <line x1="20" x2="580" y1="62" y2="62" stroke="var(--tinta)" />
    {marca !== undefined && <><line x1={en(marca)} x2={en(marca)} y1="10" y2="70" stroke="var(--tinta)" strokeDasharray="4 4" /><text x={Math.min(520, Math.max(80, en(marca)))} y="90" textAnchor="middle">{dice}</text></>}
    <g className="se-mueve" style={{ transform: `translateX(${en(de)}px)` }}><rect className="se-estira" y="33" height="6" width="1" style={{ transform: `scaleX(${en(a) - en(de)})` }} fill="var(--dato-estimacion)" /></g>
    <g className="se-mueve" style={{ transform: `translateX(${en(valor)}px)` }}><circle cy="36" r="9" fill="var(--dato-estimacion)" /></g>
  </svg>;
}

function Campos({ m, claves, x, cambia }: { m: Modelo; claves: string[]; x: Datos; cambia: (y: Datos) => void }) {
  const ven = claves.map((k) => [k, m.campos[k]] as const).filter(([, c]) => c.ve?.(x) ?? true), grupos: (readonly [string, Campo])[][] = [];
  for (const c of ven) { const u = grupos.at(-1); if (u && !c[1].opciones && !u[0][1].opciones) u.push(c); else grupos.push([c]); }
  return <div className="calc">{grupos.map((g) => g[0][1].opciones ? <Opciones key={g[0][0]} k={g[0][0]} c={g[0][1]} x={x} cambia={cambia} /> : <div className="campos" key={g[0][0]}>{g.map(([k, c]) => <label key={k} className={c.texto ? "ancha" : ""}><span>{c.r}</span><input value={x[k]} inputMode={c.texto ? "text" : "decimal"} autoComplete="off" placeholder={c.nota ?? ""} onChange={(e) => cambia({ [k]: e.target.value })} /></label>)}</div>)}</div>;
}
const Opciones = ({ k, c, x, cambia }: { k: string; c: Campo; x: Datos; cambia: (y: Datos) => void }) => <div className={`opciones${c.opciones!.some((o) => o.d) ? " largas" : ""}`} role="group" aria-labelledby={`op-${k}`}><p id={`op-${k}`}>{c.r}</p>
  <div>{c.opciones!.map((o) => <Boton key={o.v} aria-pressed={elegida(o, x, x[k])} onClick={() => cambia(o.pone ?? { [k]: o.v })}><span>{o.r}</span>{o.d && <span>{o.d}</span>}</Boton>)}</div>{c.nota && <p className="menor">{c.nota}</p>}</div>;
