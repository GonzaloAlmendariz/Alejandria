import { useMemo, useState } from "react";
import { anota } from "../avance/almacen";
import { fijo, lee } from "../comun/numeros";
import { Boton, Html } from "../comun/piezas";
import { variante } from "../ejercicios/variantes";
import type { Problema } from "../tipos";

type Anota = { bien: boolean; ayuda: boolean };

/** Un problema escrito en la ficha. La primera respuesta del intento es la que cuenta. */
export function UnProblema({ p, n, ficha, clave, alResponder }: { p: Problema; n: number; ficha: string; clave: string; alResponder?: (r: Anota) => void }) {
  const [texto, ponTexto] = useState(""), [dicho, ponDicho] = useState(""), [bien, ponBien] = useState<boolean | null>(null), [pistas, ponPistas] = useState(0), [ve, ponVe] = useState(false), [contado, ponContado] = useState(false), [toca, ponToca] = useState(-1);
  const orden = useMemo(() => (p.opciones ?? []).map((_, i) => i).sort((a, b) => ((a * 7 + n * 3) % 5) - ((b * 7 + n * 3) % 5) || a - b), [p, n]);
  const abierta = !p.respuesta && !p.opciones, id = `${clave}-r`;
  const cuenta = (b: boolean, clase: "calcular" | "elegir" | "demostrar") => {
    ponBien(b);
    if (contado) return;
    ponContado(true);
    const ayuda = pistas > 0 || ve;
    anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: b, ayuda, clase });
    alResponder?.({ bien: b, ayuda });
  };
  const comprueba = (e: React.FormEvent) => {
    e.preventDefault();
    const v = lee(texto), r = p.respuesta!;
    if (!Number.isFinite(v)) return ponDicho("<p>Escribe un número o una fracción, como −3/50.</p>");
    const ok = Math.abs(v - r.valor) <= r.tol + 1e-9, error = p.errores.find((x) => Math.abs(v - x.valor) <= Math.max(0.0006, Math.abs(x.valor) * 0.004));
    ponDicho(ok ? r.dice || "<p>Correcto.</p>" : error?.dice ?? "<p>Todavía no. Revisa la cuenta o abre la pista.</p>");
    cuenta(ok, "calcular");
  };
  return <li><span className="num" aria-hidden="true">{n}</span><div>
    <h3 dangerouslySetInnerHTML={{ __html: p.titulo }} />
    <Html html={p.html} />
    {p.respuesta && <form className="resp" onSubmit={comprueba}><label htmlFor={id}>Tu respuesta<input id={id} value={texto} onChange={(e) => ponTexto(e.target.value)} autoComplete="off" inputMode="text" /></label><button className="b">Comprobar</button></form>}
    {p.opciones && <div className="opciones">{orden.map((i) => <button key={i} type="button" className="b dos" aria-pressed={toca === i} onClick={() => { ponToca(i); ponDicho(p.opciones![i].dice || (i === 0 ? "Correcto." : "No es esa.")); cuenta(i === 0, "elegir"); }} dangerouslySetInnerHTML={{ __html: p.opciones![i].html }} />)}</div>}
    <div aria-live="polite">{dicho && <div className="dicho"><b>{bien ? "Bien" : bien === false ? "Todavía no" : "Falta algo"}</b><Html html={dicho} clase="aviso" /></div>}</div>
    <div className="ayudas"><div className="fila">
      {pistas < p.pistas.length && <Boton onClick={() => ponPistas(pistas + 1)}>{pistas ? "Otra pista" : "Ver una pista"}</Boton>}
      <Boton aria-expanded={ve} onClick={() => ponVe(!ve)}>{ve ? "Ocultar la solución" : "Ver la solución"}</Boton>
    </div>
      {p.pistas.slice(0, pistas).map((x, i) => <div className="ayuda" key={i}><h4>Pista</h4><Html html={x} /></div>)}
      {ve && <div className="ayuda"><h4>Solución</h4><Html html={p.solucion} />
        {abierta && !contado && <div style={{ marginTop: 16 }}><p className="rotulo">Compara con lo que escribiste. ¿Te salió sin mirar?</p><div className="fila" style={{ marginTop: 8 }}><Boton onClick={() => { ponContado(true); ponBien(true); anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: true, ayuda: pistas > 0, clase: "demostrar" }); alResponder?.({ bien: true, ayuda: pistas > 0 }); }}>Me salió</Boton><Boton onClick={() => { ponContado(true); ponBien(false); anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: false, ayuda: true, clase: "demostrar" }); alResponder?.({ bien: false, ayuda: true }); }}>Todavía no</Boton></div></div>}
        {abierta && contado && <p className="menor" style={{ marginTop: 12 }}>Anotado.</p>}
      </div>}
    </div>
  </div></li>;
}

const parrafos = (t: string) => t.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`).split(/\n\n+/).map((x) => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("");

/** Ejercicio con números que cambian. Cada variante es un intento nuevo. */
export function ConVariantes({ id, ficha, n, semilla: inicial, alResponder }: { id: string; ficha: string; n: number; semilla?: number; alResponder?: (r: Anota) => void }) {
  const [semilla, ponSemilla] = useState(inicial ?? 1), v = useMemo(() => variante(id, semilla), [id, semilla]), e = v.plantilla;
  const p: Problema = useMemo(() => {
    const dato = (f: string | ((p: any, c: any) => string)) => (typeof f === "function" ? f(v.p, v.c) : f);
    return {
      titulo: e.titulo, html: parrafos(e.forma === "linea" ? v.enunciado.replace("Toca la línea donde se equivoca y escribe el número que debió salir.", "Busca la línea donde se equivoca y escribe el número que debió salir ahí.") : v.enunciado),
      respuesta: v.valor === undefined ? undefined : { valor: v.valor, tol: v.tol, dice: `<p>Correcto: ${fijo(v.valor, e.decimales ?? 2)}.</p>` },
      errores: (e.errores ?? []).map((x) => ({ valor: x.valor(v.p, v.c), dice: `<p>${x.dice(v.p, v.c)}</p>` })).filter((x) => Number.isFinite(x.valor)),
      pistas: e.pistas.map((x) => parrafos(dato(x))), solucion: e.solucion(v.p, v.c).map(parrafos).join(""),
    };
  }, [e, v]);
  return <><UnProblema key={`${id}-${semilla}`} p={p} n={n} ficha={ficha} clave={`${id}@${semilla}`} alResponder={alResponder} />
    {inicial === undefined && <li style={{ borderTop: 0, paddingTop: 0 }}><span /><div><Boton onClick={() => ponSemilla(semilla + 1)}>Otra vez con otros números</Boton></div></li>}</>;
}
