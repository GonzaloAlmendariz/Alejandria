import { useMemo, useState } from "react";
import { CAPITULOS, fichas, guias } from "../catalogo";
import { llano } from "../buscador/buscar";
import { Boton } from "../comun/piezas";
import type { Resumen } from "../tipos";

const Fila = ({ f, nombre }: { f: Resumen; nombre?: string }) => <a className="item" href={`#/ficha/${f.id}`}><span><b>{nombre ?? f.titulo}</b><span className="menor" lang={nombre ? "es" : "en"}>{nombre ? `ver ${f.titulo}` : f.en}</span></span><span className="r" dangerouslySetInnerHTML={{ __html: nombre ? "" : f.escrita ? f.respuesta : "Por escribir." }} /><span className="menor">Capítulo {f.cap}<br />{CAPITULOS[f.cap - 1].titulo}</span></a>;

export function Indice() {
  const [ver, pon] = useState<"hacer" | "letras" | "simbolos" | "capitulos">(guias.length ? "hacer" : "letras"), [filtro, ponFiltro] = useState("");
  const q = llano(filtro.trim()), pasa = (...t: string[]) => !q || t.some((x) => llano(x).includes(q));
  const letras = useMemo(() => {
    const e = fichas.flatMap((f) => [{ n: f.titulo, f, r: false }, ...f.alias.map((n) => ({ n, f, r: true }))]).filter((x) => pasa(x.n, x.f.en, x.f.titulo));
    const g = new Map<string, typeof e>();
    const limpio = (s: string) => llano(s).replace(/^[^\p{L}]*/u, "");
    e.sort((a, b) => limpio(a.n).localeCompare(limpio(b.n), "es")).forEach((x) => { const l = limpio(x.n)[0]?.toUpperCase() ?? "#"; g.set(l, [...(g.get(l) ?? []), x]); });
    return [...g];
  }, [q]);
  const simbolos = useMemo(() => { const m = new Map<string, Resumen[]>(); fichas.forEach((f) => f.simbolos.forEach((s) => m.set(s, [...(m.get(s) ?? []), f]))); return [...m].filter(([s, l]) => pasa(s, ...l.map((f) => f.titulo))).sort(([a], [b]) => a.localeCompare(b)); }, [q]);
  return <div className="banda"><div className="ancho"><h1>Índice</h1>
    <div className="fila" role="group" aria-label="Cómo ordenar" style={{ margin: "24px 0 20px" }}>{([["hacer", "Qué quiero hacer"], ["letras", "De la A a la Z"], ["simbolos", "Símbolos"], ["capitulos", "Capítulos"]] as const).map(([k, t]) => <Boton key={k} aria-pressed={ver === k} onClick={() => pon(k)}>{t}</Boton>)}</div>
    {ver !== "hacer" && <label className="etiqueta">Filtrar<input className="campo" type="search" style={{ marginTop: 8, maxWidth: 592, display: "block" }} value={filtro} onChange={(e) => ponFiltro(e.target.value)} /></label>}
    {ver === "hacer" && <ul className="lista">{guias.map((g) => <li key={g.id}><a className="item" href={`#/guia/${g.id}`}><b>{g.titulo}</b><span className="r">{g.preguntas[0]}</span><span className="menor">{g.pasos.length} pasos</span></a></li>)}</ul>}
    {ver === "letras" && <div style={{ marginTop: 32 }}>{letras.length ? letras.map(([l, x]) => <section className="letra" key={l}><b aria-hidden="true">{l}</b><ul>{x.map((y) => <li key={y.n + y.f.id}><Fila f={y.f} nombre={y.r ? y.n[0].toUpperCase() + y.n.slice(1) : undefined} /></li>)}</ul></section>) : <p className="leer">Ningún concepto con esas palabras. Prueba con menos letras.</p>}</div>}
    {ver === "simbolos" && <><p className="leer" style={{ marginTop: 16 }}>Un mismo símbolo puede querer decir varias cosas. Aquí están todos sus usos en la app.</p><ul className="lista">{simbolos.map(([s, l]) => <li key={s}><div className="item" style={{ gridTemplateColumns: "minmax(0,160px) minmax(0,1fr)" }}><b style={{ fontSize: 28 }}>{s}</b><div className="fila">{l.map((f) => <a key={f.id} className="b dos" style={{ textDecoration: "none" }} href={`#/ficha/${f.id}`}>{f.titulo}, capítulo {f.cap}</a>)}</div></div></li>)}</ul></>}
    {ver === "capitulos" && CAPITULOS.map((c) => { const l = c.fichas.filter((f) => pasa(f.titulo, f.en, ...f.alias)); return l.length > 0 && <section key={c.n} style={{ marginTop: 48 }}><h2><a href={`#/capitulo/${c.n}`} style={{ color: "inherit", textDecoration: "none" }}>{c.n}. {c.titulo}</a></h2><ul className="lista">{l.map((f) => <li key={f.id}><Fila f={f} /></li>)}</ul></section>; })}
  </div></div>;
}
