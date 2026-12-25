import { useEffect, useMemo, useRef, useState } from "react";
import { useAvance } from "../avance/almacen";
import { guardadas } from "../avance/eventos";
import { creaFiltro } from "../buscador/filtro";
import { abiertas, CAPITULOS, capituloDe, fichas, traeFicha } from "../catalogo";
import { ajustaFormulas } from "../comun/cabe";
import { Boton, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import type { Ficha } from "../tipos";

const LISTAS = fichas.filter((f) => f.escrita), ORDEN = new Map(LISTAS.map((f, i) => [f.id, i])), MAS = 8;
const limite = (f: Ficha) => /<li>([\s\S]*?)<\/li>/.exec(f.secciones.find((s) => s.tipo === "novale")?.html ?? "")?.[1];

/** Una hoja con lo esencial de varias fichas: qué es, su fórmula y cuándo no vale. Al abrirla trae las guardadas. */
export function Formulario() {
  const { eventos } = useAvance(), [van, ponVan] = useRecuerdo<string[] | null>("formulario", null, true), [q, ponQ] = useRecuerdo("busca", ""), [quitada, ponQuitada] = useState(""), [, llegaron] = useState(0), hoja = useRef<HTMLDivElement>(null), campo = useRef<HTMLInputElement>(null);
  const guardo = guardadas(eventos).filter((x) => ORDEN.has(x)), ids = [...(van ?? guardo)].filter((x) => ORDEN.has(x)).sort((a, b) => ORDEN.get(a)! - ORDEN.get(b)!), clave = ids.join(" ");
  const filtra = useMemo(() => creaFiltro(LISTAS), []), [cap, ponCap] = useState("");
  const halla = (q.trim() ? filtra(q).map((x) => x.id) : cap ? capituloDe(Number(cap)).fichas.map((f) => f.id) : []).filter((x) => ORDEN.has(x) && !ids.includes(x));
  useEffect(() => { let vale = true; void Promise.allSettled(clave.split(" ").filter((x) => x && !abiertas.has(x)).map(traeFicha)).then((l) => { if (vale && l.length) llegaron((n) => n + 1); }); return () => { vale = false; }; }, [clave]);
  useEffect(() => (hoja.current ? ajustaFormulas(hoja.current) : undefined), [clave]);
  const agrega = (l: string[]) => { ponQuitada(""); ponVan([...ids, ...l]); if (l.length === halla.length) campo.current?.focus(); };
  const titulo = (id: string) => LISTAS[ORDEN.get(id)!].titulo, listas = ids.filter((x) => abiertas.has(x));
  return <div className="banda formulario"><div className="ancho">
    <div className="elige"><h1>Formulario</h1><p className="intro">Nombre, fórmula y límite principal de las fichas elegidas, en dos columnas A4.</p>
      <div className="campos"><label className="etiqueta">Buscar una ficha<input ref={campo} className="campo" type="search" value={q} onChange={(e) => { ponQ(e.target.value); ponCap(""); }} /></label>
        <label className="etiqueta">Capítulo<select className="campo" value={cap} onChange={(e) => { ponCap(e.target.value); ponQ(""); }}><option value="">Elegir</option>{CAPITULOS.filter((c) => c.fichas.length).map((c) => <option key={c.n} value={c.n}>{c.n}. {c.titulo}</option>)}</select></label></div>
      {(q.trim() || cap) && (halla.length ? <div className="fila" role="group" aria-label="Fichas para agregar">{halla.slice(0, cap ? undefined : MAS).map((x) => <Boton key={x} className="chico" aria-label={`Agregar ${titulo(x)}`} onClick={() => agrega([x])}>{titulo(x)}</Boton>)}{cap && halla.length > 1 && <Boton principal className="chico" onClick={() => agrega(halla)}>Agregar las {halla.length}</Boton>}</div> : <p className="menor">{cap ? "Las fichas de este capítulo ya están en la hoja." : `No hay otras fichas para "${q.trim()}".`}</p>)}
      <div className="fila pie-de-eleccion">{ids.length > 0 && <Boton principal disabled={listas.length < ids.length} onClick={() => print()}>Imprimir</Boton>}{ids.length > 0 && <Boton onClick={() => { ponQuitada(clave); ponVan([]); }}>Vaciar la hoja</Boton>}{van && guardo.some((x) => !ids.includes(x)) && <Boton onClick={() => { ponQuitada(""); ponVan([...new Set([...ids, ...guardo])]); }}>Agregar las guardadas</Boton>}
        <span role="status" className="menor">{quitada ? (quitada.includes(" ") ? "Hoja vacía." : `${titulo(quitada)}, fuera de la hoja.`) : ids.length ? `${ids.length} ${ids.length === 1 ? "ficha" : "fichas"}` : ""}</span>{quitada && <Boton onClick={() => { ponVan([...new Set([...ids, ...quitada.split(" ")])]); ponQuitada(""); }}>Deshacer</Boton>}</div>
    </div>
    {ids.length ? <div className="hoja" ref={hoja} aria-label="Hoja para imprimir" role="region"><p className="nombre-hoja" aria-hidden="true">Formulario</p><div className="columnas">{ids.map((id) => { const f = abiertas.get(id), l = f && limite(f); return <article key={id}>
      <h2><a href={`#/ficha/${id}`}>{titulo(id)}</a></h2>{f ? <><Html html={f.respuesta} como="p" clase="" />{f.formula && <Html html={f.formula} clase="ec" />}{l && <div className="limite"><b>Límite</b><Html html={l} como="p" clase="" /></div>}</> : <p className="menor">Abriendo la ficha.</p>}
      <Boton className="chico" aria-label={`Quitar ${titulo(id)}`} onClick={() => { ponQuitada(id); ponVan(ids.filter((x) => x !== id)); }}>Quitar</Boton></article>; })}</div></div>
      : <p className="intro">La hoja está vacía. Al agregar una ficha, aparece aquí.</p>}
  </div></div>;
}
