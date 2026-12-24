import { useEffect, useRef, useState } from "react";
import { Boton, Html } from "../comun/piezas";
import { juzga } from "../ejercicios/juzga";
import type { Celda, Completa as C } from "../tipos";
import { dedo, respondeA, TITULOS } from "./Problemas";

/** `textos` guarda lo escrito, `listos` los pasos resueltos y `vistos` los que se pidió ver. La clave es "caso-fila". */
type Marcha = { caso: number; textos: Record<string, string>; listos: string[]; vistos: string[]; comprobado: boolean };
const EMPIEZA: Marcha = { caso: 1, textos: {}, listos: [], vistos: [], comprobado: false };
// Sigue como estaba al cambiar de paso o de ficha. No es parte del avance y se olvida al cerrar la app.
const marchas = new Map<string, Marcha>();
const CUANTOS = ["", "uno", "dos", "tres", "cuatro"];

/** El cálculo del ejemplo, con otros datos y cada vez más pasos por hacer. En el último caso tampoco se dice cómo sale cada paso, hasta resolverlo o equivocarse. */
export function Completa({ c, ficha }: { c: C; ficha: string }) {
  const [m, ponM] = useState(marchas.get(ficha) ?? EMPIEZA), marca = (x: Partial<Marcha>) => { const y = { ...m, ...x }; marchas.set(ficha, y); ponM(y); };
  const { caso } = m, casos = c.filas[0].celdas.length, tabla = useRef<HTMLTableElement>(null), mueve = useRef(false), clave = (k: number, i = caso) => `${i}-${k}`;
  const juicio = (x: Celda, k: number) => juzga(m.textos[clave(k)] ?? "", { valor: x.valor!, tol: x.tol!, proporcion: Math.abs(x.valor!) < 1 }, x.errores);
  const pide = c.filas.flatMap((f, k) => (f.celdas[caso]?.valor === undefined ? [] : [{ f, k, x: f.celdas[caso] }])), faltan = pide.filter(({ k }) => !m.listos.includes(clave(k)));
  const primera = faltan[0], j = m.comprobado && primera ? juicio(primera.x, primera.k) : null, acabo = !faltan.length;
  // Al pasar al caso siguiente, el cursor va a su primer paso.
  useEffect(() => { if (mueve.current) { mueve.current = false; tabla.current?.querySelector<HTMLInputElement>("input:not([readonly])")?.focus(); } }, [caso]);
  const comprueba = () => marca({ comprobado: true, listos: [...m.listos, ...faltan.filter(({ x, k }) => juicio(x, k).que === "bien").map(({ k }) => clave(k))] });
  const muestra = () => { const k = clave(primera.k); marca({ comprobado: false, textos: { ...m.textos, [k]: primera.x.ve }, listos: [...m.listos, k], vistos: [...m.vistos, k] }); };
  const titulo = (i: number) => { if (!i) return "Ejemplo"; const n = c.filas.filter((f) => f.celdas[i].valor !== undefined).length; return n === c.filas.filter((f) => f.como).length ? "Cálculo completo" : `${n > 1 ? "Faltan" : "Falta"} ${CUANTOS[n]}`; };
  return <form className="completa" onSubmit={(e) => { e.preventDefault(); if (!acabo) comprueba(); }}>
    <h3>El mismo cálculo con otros datos</h3>
    <table ref={tabla}>
      <thead><tr><td />{Array.from({ length: caso + 1 }, (_, i) => <th key={i} scope="col" className={i < caso - 1 ? "previo" : undefined}>{titulo(i)}</th>)}</tr></thead>
      <tbody>{c.filas.map((f, k) => <tr key={k} className={f.como && !c.filas[k - 1]?.como ? "primer-paso" : undefined}><th scope="row"><Html html={f.nombre} como="span" clase="" />{f.como && (caso < casos - 1 || m.listos.includes(clave(k))) && <Html html={f.como} como="span" clase="como" />}</th>
        {f.celdas.slice(0, caso + 1).map((x, i) => { const suya = i === caso && x.valor !== undefined, listo = m.listos.includes(clave(k, i)); return <td key={i} className={i < caso - 1 ? "previo" : undefined}>{suya && !listo
          ? <input value={m.textos[clave(k)] ?? ""} onChange={(e) => marca({ textos: { ...m.textos, [clave(k)]: e.target.value }, comprobado: false })} aria-label={`${f.llano}, ${titulo(i).toLowerCase()}`} aria-invalid={(j && primera.k === k && j.que === "mal") || undefined} autoComplete="off" inputMode={dedo ? "decimal" : "text"} />
          : <span className={x.valor !== undefined ? "hecha" : undefined}>{x.ve}</span>}</td>; })}</tr>)}</tbody>
    </table>
    <div aria-live="polite">{j && <div className="dicho"><b>{primera.f.llano}: {TITULOS[j.que].toLowerCase()}</b><Html clase="aviso" html={j.que === "mal" && !j.error ? `<p>Se calcula así: ${primera.f.como}.</p>` : respondeA({ errores: [], pistas: [], titulo: "", html: "", solucion: "" }, j, { valor: primera.x.valor!, tol: primera.x.tol! }, 0, 0, true)} /></div>}
      {acabo && <div className="dicho"><b>{pide.some(({ k }) => m.vistos.includes(clave(k))) ? "Caso completo, con pasos a la vista" : "Correcto"}</b></div>}</div>
    <div className="fila">
      {!acabo && <><button className="b">Comprobar</button><Boton onClick={muestra}>Ver el paso</Boton></>}
      {acabo && caso < casos - 1 && <Boton principal onClick={() => { mueve.current = true; marca({ caso: caso + 1, comprobado: false }); }}>Siguiente caso</Boton>}
      {acabo && caso === casos - 1 && <Boton onClick={() => marca(EMPIEZA)}>Empezar de nuevo</Boton>}
    </div>
  </form>;
}
