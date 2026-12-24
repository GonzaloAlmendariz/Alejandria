import { useMemo, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { contextoDe } from "../avance/repaso";
import { dia } from "../avance/eventos";
import { fijo, lecturas, mezcla } from "../comun/numeros";
import { Boton, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import { variante } from "../ejercicios/variantes";
import type { Ficha, Problema } from "../tipos";

type Anota = { bien: boolean; ayuda: boolean };

/** La ayuda que se abrió hoy en cada problema. Sigue contando si se cierra o si se sale y se vuelve, o si la app se recarga. */
type Ayuda = { dia: number; pista: boolean; solucion: boolean };
const AYUDAS = "alejandria-ayudas", abiertaHoy = new Map<string, Ayuda>();
try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(AYUDAS) ?? "{}") as Record<string, Ayuda>)) if (v?.dia === dia(Date.now())) abiertaHoy.set(k, v); } catch { /* sin almacenamiento */ }
const ayudaDe = (clave: string) => { const a = abiertaHoy.get(clave), hoy = dia(Date.now()); return a?.dia === hoy ? a : { dia: hoy, pista: false, solucion: false }; };
const abreAyuda = (clave: string, cual: "pista" | "solucion") => { abiertaHoy.set(clave, { ...ayudaDe(clave), [cual]: true }); try { localStorage.setItem(AYUDAS, JSON.stringify(Object.fromEntries(abiertaHoy))); } catch { /* sin almacenamiento */ } };

/** ¿Se pide un porcentaje? Entonces "70.5 %" es 70.5. Si lo pedido es una proporción, sigue siendo 0.705. */
const pidePorcentaje = (p: Problema) => Math.abs(p.respuesta!.valor) >= 1 && /%|porcentaje|por ciento|puntos|de cada (100|cien)/i.test(p.html);

/** Un problema escrito en la ficha. La primera respuesta del intento es la que cuenta. */
/** Un estado que se conserva al salir de la pantalla y volver, si `guarda`. */
function useSigue<T>(guarda: boolean, nombre: string, inicial: T): readonly [T, (x: T) => void] {
  const r = useRecuerdo(nombre, inicial, true), s = useState(inicial);
  return guarda ? r : s;
}

/** Con `de`, la ficha de origen, muestra los datos que ahí se dan por sabidos. */
export function UnProblema({ p, n, ficha, clave, alResponder, de }: { de?: Ficha; p: Problema; n: number; ficha: string; clave: string; alResponder?: (r: Anota) => void }) {
  // Dentro de la ficha, lo respondido hoy sigue ahí al cambiar de paso. En el Repaso y en los mezclados cada pregunta empieza vacía.
  const { eventos } = useAvance(), hoy = dia(Date.now()), marca = `problema-${hoy}-${clave}`;
  const [texto, ponTexto] = useSigue(!alResponder, `${marca}-texto`, ""), [dicho, ponDicho] = useSigue(!alResponder, `${marca}-dicho`, ""), [bien, ponBien] = useSigue<boolean | null>(!alResponder, `${marca}-bien`, null), [pistas, ponPistas] = useState(0), [ve, ponVe] = useState(false), [contado, ponContado] = useState(false), [toca, ponToca] = useSigue(!alResponder, `${marca}-toca`, -1);
  const orden = useMemo(() => mezcla(p.opciones?.length ?? 0), [p]);
  const abierta = !p.respuesta && !p.opciones, id = `${clave}-r`;
  const cuenta = (b: boolean, clase: "calcular" | "elegir" | "demostrar") => {
    ponBien(b);
    if (contado) return;
    ponContado(true);
    const a = ayudaDe(clave), ayuda = a.pista || a.solucion;
    // Cuenta el primer intento del día, aunque se salga de la ficha y se vuelva.
    if (!eventos.some((e) => e.tipo === "respuesta" && e.ejercicio === clave && dia(e.t) === hoy)) anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: b, ayuda, clase });
    alResponder?.({ bien: b, ayuda });
  };
  const comprueba = (e: React.FormEvent) => {
    e.preventDefault();
    const r = p.respuesta!, van = [...new Set([...lecturas(texto), ...(pidePorcentaje(p) ? lecturas(texto, true) : [])])];
    if (!van.length) return ponBien(null), ponDicho("<p>Escribe un número o una fracción, como −3/50.</p>");
    // "1,200" y "70.5 %" se pueden leer de dos maneras: basta con que una sea la respuesta.
    const ok = van.some((v) => Math.abs(v - r.valor) <= r.tol + 1e-9), error = p.errores.find((x) => van.some((v) => Math.abs(v - x.valor) <= Math.max(0.0006, Math.abs(x.valor) * 0.004)));
    ponDicho(ok ? r.dice || "<p>Correcto.</p>" : error?.dice ?? `<p>${texto.trim().replace(/[<&]/g, "")} no es el resultado. Revisa el cálculo o abre una pista.</p>`);
    cuenta(ok, "calcular");
  };
  return <li><span className="num" aria-hidden="true">{n}</span><div>
    <h3 dangerouslySetInnerHTML={{ __html: p.titulo }} />
    <Html html={p.html} />
    {de && <Contexto f={de} p={p} />}
    {p.respuesta && <form className="resp" onSubmit={comprueba}><label htmlFor={id}>Respuesta<input id={id} value={texto} onChange={(e) => { ponTexto(e.target.value); if (!bien) ponDicho(""); }} autoComplete="off" inputMode="text" /></label><button className="b">Comprobar</button></form>}
    {p.opciones && <div className="opciones">{orden.map((i) => <button key={i} type="button" className="b dos" aria-pressed={toca === i} onClick={() => { ponToca(i); ponDicho(p.opciones![i].dice || (i === 0 ? "Correcto." : "No es esa.")); cuenta(i === 0, "elegir"); }} dangerouslySetInnerHTML={{ __html: p.opciones![i].html }} />)}</div>}
    <div aria-live="polite">{dicho && <div className="dicho"><b>{bien ? "Bien" : bien === false ? "Todavía no" : "Falta un número"}</b><Html html={dicho} clase="aviso" /></div>}</div>
    <div className="ayudas"><div className="fila">
      {pistas < p.pistas.length && <Boton onClick={() => { abreAyuda(clave, "pista"); ponPistas(pistas + 1); }}>{pistas ? "Otra pista" : "Ver una pista"}</Boton>}
      <Boton aria-expanded={ve} onClick={() => { abreAyuda(clave, "solucion"); ponVe(!ve); }}>{ve ? "Ocultar la solución" : "Ver la solución"}</Boton>
    </div>
      {p.pistas.slice(0, pistas).map((x, i) => <div className="ayuda" key={i}><h4>Pista</h4><Html html={x} /></div>)}
      {ve && <div className="ayuda"><h4>Solución</h4><Html html={p.solucion} />
        {abierta && !contado && <div style={{ marginTop: 16 }}><p className="rotulo">Compara con lo que escribiste. ¿La resolviste sin ayuda?</p><div className="fila" style={{ marginTop: 8 }}><Boton onClick={() => { const ayuda = ayudaDe(clave).pista; ponContado(true); ponBien(true); anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: true, ayuda, clase: "demostrar" }); alResponder?.({ bien: true, ayuda }); }}>Sí</Boton><Boton onClick={() => { ponContado(true); ponBien(false); anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: false, ayuda: true, clase: "demostrar" }); alResponder?.({ bien: false, ayuda: true }); }}>Todavía no</Boton></div></div>}
        {abierta && contado && <p className="menor" style={{ marginTop: 12 }}>Respuesta registrada.</p>}
      </div>}
    </div>
  </div></li>;
}

/** Los datos de la ficha que un problema da por sabidos. Fuera de su ficha no están a la vista. */
export const Contexto = ({ f, p }: { f: Ficha; p: Problema }) => <>{p.datos && <div className="contexto"><p className="rotulo">Datos del problema</p><Html html={p.datos} /></div>}{contextoDe(f, p).map((c, i) => <details className="contexto" key={i} open={"p" in c && c.p.html.length < 900}><summary>{c.titulo}</summary>{"p" in c ? <Html html={c.p.html} /> : <>
  <Html html={c.s.html} />
  {c.s.filas && <dl className="nota">{c.s.filas.map((x, k) => <div key={k}><Html html={x[0]} como="dt" clase="" /><Html html={x[1]} como="dd" clase="" /><Html html={x[2]} como="dd" clase="" /></div>)}</dl>}
  {c.s.partes?.map((x, k) => <div key={k}><Html html={x.titulo} como="h4" clase="" /><Html html={x.html} /></div>)}</>}</details>)}</>;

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
    {inicial === undefined && <li style={{ borderTop: 0, paddingTop: 0 }}><span /><div><Boton onClick={() => ponSemilla(semilla + 1)}>Cambiar los números</Boton></div></li>}</>;
}
