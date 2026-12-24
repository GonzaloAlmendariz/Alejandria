import { useEffect, useMemo, useRef, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { contextoDe } from "../avance/repaso";
import { previaDe } from "../avance/estudio";
import { dia } from "../avance/eventos";
import { abiertas, fichas, porId } from "../catalogo";
import { fijo, mezcla, num } from "../comun/numeros";
import { Notacion } from "../comun/Notacion";
import { Boton, Html, ve } from "../comun/piezas";
import { Sugerencia } from "../comun/Sugerencia";
import { abreAyuda, ayudaDe, useMarcha } from "../ejercicios/hoy";
import { decimalesDe, juzga, leeRespuesta, type Clave, type Juicio } from "../ejercicios/juzga";
import { variante } from "../ejercicios/variantes";
import { Hoja } from "./Hoja";
import type { Ficha, Parte, Problema } from "../tipos";

type Anota = { bien: boolean; ayuda: boolean };
type Previsto = Problema["errores"][number];

export const claveDe = (p: Problema): Clave => ({ ...p.respuesta!, proporcion: /proporci[oó]n|probabilidad|porcentaje|poder|por ciento/i.test(p.html), dudoso: Math.abs(p.respuesta!.valor) >= 1 && /%|porcentaje|por ciento|puntos|de cada (100|cien)/i.test(p.html) });
export const TITULOS: Record<Juicio<Previsto>["que"], string> = { bien: "Correcto", mal: "Incorrecto", vacio: "Falta un número", precision: "Falta precisión", porcentaje: "Falta pasar a porcentaje", proporcion: "Falta pasar a proporción", unidad: "Otra unidad" };
const DECIMALES = ["", "un decimal", "dos decimales", "tres decimales", "cuatro decimales", "cinco decimales", "seis decimales"];
const cifra = (v: number) => num(v, Math.abs(v) < 0.1 ? 5 : 4);
/** El título ya dice si está bien: el texto empieza por lo que agrega. */
export const sinTitulo = (html: string) => { const t = html.replace(/^(\s*<p>)?\s*Correcto[.:]\s*(\p{Ll}?)/u, (_, p = "", l: string) => p + l.toUpperCase()); return /^\s*(<p>\s*<\/p>)?\s*$/.test(t) ? "" : t; };

/** Lo que se contesta a un número. */
export function respondeA(p: Problema, j: Juicio<Previsto>, clave: Clave, distintos: number, quedan: number, abierta: boolean) {
  switch (j.que) {
    case "bien": return sinTitulo(p.respuesta!.dice);
    case "vacio": return "<p>Escribe un número, una fracción o una cuenta, como −3/50 o √12.</p>";
    case "precision": return `<p>${cifra(j.valor!)} es un redondeo de la respuesta. Hace falta ${DECIMALES[decimalesDe(clave)]}. No cuenta como error.</p>`;
    case "porcentaje": return `<p>${cifra(j.valor!)} está en proporción. No cuenta como error.</p>`;
    case "proporcion": return `<p>${cifra(j.valor!)} está en porcentaje. No cuenta como error.</p>`;
    case "unidad": return `<p>La respuesta se pide en ${clave.unidad === "%" ? "porcentaje" : clave.unidad}. No cuenta como error.</p>`;
    default: return (j.error?.dice ?? `<p>${cifra(j.valor!)} no es el resultado${j.signo ? ": el número coincide y el signo es el contrario" : ""}.${distintos < 2 ? " Revisa el cálculo." : ""}</p>`) + (distintos > 1 && !abierta ? `<p>Debajo ${quedan ? "hay una pista y la solución" : "está la solución"}.</p>` : "");
  }
}

/** La ficha previa que conviene repasar, debajo del segundo problema incorrecto. */
function Previa({ ficha, clave }: { ficha: string; clave: string }) {
  const { eventos } = useAvance(), x = previaDe(ficha, fichas, eventos, dia(Date.now())), t = x && porId.get(x.id)!.titulo;
  return <Sugerencia oferta={x && x.en === clave.split("@")[0] ? { clave: `previa:${ficha}:${x.id}`, propone: `Ficha previa: ${t}`, motivo: `Hay dos problemas incorrectos en esta ficha, que usa la previa.${x.errores ? " Ahí también quedó una respuesta incorrecta." : " Todavía no tiene respuestas."}`, boton: "Abrir la ficha", acepta: () => ve(`/ficha/${x.id}`) } : null} />;
}

/** Las partes del teorema que un texto cita por su letra, como "Usa (a)". En Estudiar y en Repaso el teorema no está a la vista. */
export function citadas(html: string, f?: Ficha): Parte[] {
  const partes = f?.secciones.find((s) => s.tipo === "teorema")?.partes;
  if (!partes || !/\([a-h]\)/.test(html)) return [];
  const b = new DOMParser().parseFromString(html, "text/html").body;
  b.querySelectorAll(".katex").forEach((x) => x.remove());
  const letras = new Set([...b.textContent!.matchAll(/(?:^|\s)\(([a-h])\)/g)].map((m) => m[1]));
  return partes.filter((x) => letras.has(/^([a-h])\./.exec(x.titulo)?.[1] ?? ""));
}

export const dedo = matchMedia("(pointer: coarse)").matches;
const TECLAS = [["−", "Menos"], ["/", "Dividido entre"], ["√", "Raíz"], ["(", "Abrir paréntesis"], [")", "Cerrar paréntesis"]] as const;

/** El campo de la respuesta, con su unidad, los decimales que hacen falta y lo que se leyó si se escribió una cuenta. Con `sinBoton`, quien lo usa pone los suyos; con `fijo`, ya no se cambia. */
export function Campo({ id, clave, texto, pon, comprueba, sinBoton, fijo }: { id: string; clave: Clave; texto: string; pon: (t: string) => void; comprueba: () => void; sinBoton?: boolean; fijo?: boolean }) {
  const ref = useRef<HTMLInputElement>(null), [leido, ponLeido] = useState(""), d = decimalesDe(clave), u = clave.unidad;
  useEffect(() => {
    ponLeido("");
    const n = setTimeout(() => {
      const { valores, cuenta, unidad } = leeRespuesta(texto), suf = unidad === "%" ? " %" : "";
      if (cuenta && valores.length) ponLeido(`Leído como ${valores.map(cifra).join(" o ")}${suf}`);
      else if (valores.length > 1 && texto.includes(",")) ponLeido(`Puede ser ${[...valores].sort((a, b) => a - b).map(cifra).join(" o ")}`);
    }, 400);
    return () => clearTimeout(n);
  }, [texto]);
  const mete = (t: string) => { const i = ref.current!; i.focus(); i.setRangeText(t, i.selectionStart ?? i.value.length, i.selectionEnd ?? i.value.length, "end"); pon(i.value); };
  return <form className="resp" onSubmit={(e) => { e.preventDefault(); comprueba(); }}>
    <label htmlFor={id}>Respuesta{d > 0 && `, con ${DECIMALES[d]}`}<span className="con-unidad"><input ref={ref} id={id} value={texto} readOnly={fijo} onChange={(e) => pon(e.target.value)} autoComplete="off" inputMode={dedo ? "decimal" : "text"} aria-describedby={u ? `${id}-u` : undefined} />{u && <span className="unidad" id={`${id}-u`}>{u}</span>}</span></label>
    {!sinBoton && <button className="b">Comprobar</button>}
    <output className="leido" htmlFor={id}>{leido}</output>
    {!fijo && <div className="teclas" role="group" aria-label="Signos">{TECLAS.map(([t, n]) => <button key={t} type="button" className="b dos" aria-label={n} onPointerDown={(e) => e.preventDefault()} onClick={() => mete(t)}>{t}</button>)}</div>}
  </form>;
}

export const Marca = ({ bien }: { bien: boolean }) => <span className="juicio"><svg viewBox="0 0 16 16" aria-hidden="true"><path d={bien ? "M2.5 8.5 6.5 12.5 13.5 4" : "M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"} /></svg>{bien ? "Correcta" : "Tu respuesta"}</span>;

/** Un problema escrito en la ficha. La primera respuesta del día es la que cuenta. Con `de`, la ficha de origen, muestra los datos que ahí se dan por sabidos. */
export function UnProblema({ p, n, ficha, clave, alResponder, de }: { de?: Ficha; p: Problema; n: number; ficha: string; clave: string; alResponder?: (r: Anota) => void }) {
  // Dentro de la ficha, lo de hoy sigue ahí al salir y volver. En el Repaso y en los mezclados cada pregunta empieza vacía.
  const { eventos } = useAvance(), hoy = dia(Date.now()), guarda = !alResponder, [m, marca] = useMarcha(clave, guarda), [contado, ponContado] = useState(-1);
  const orden = useMemo(() => p.orden ?? mezcla(p.opciones?.length ?? 0), [p]), abierta = !p.respuesta && !p.opciones, pide = useMemo(() => (p.respuesta ? claveDe(p) : null), [p]);
  const juicio = pide && m.comprobado ? juzga(m.texto, pide, p.errores) : null, elegida = p.opciones?.[m.toca];
  const bien = juicio ? juicio.que === "bien" : m.toca === 0, dicho = juicio ? respondeA(p, juicio, pide!, m.malos.length, p.pistas.length - m.pistas, m.ve) : elegida ? sinTitulo(elegida.dice) : "";
  const cuenta = (b: boolean, clase: "calcular" | "elegir" | "demostrar", error?: string) => {
    if (contado === hoy) return;
    ponContado(hoy);
    const a = ayudaDe(clave), ayuda = clase === "demostrar" ? !b || a.pista : a.pista || a.solucion;
    // Cuenta el primer intento del día, aunque se salga de la ficha y se vuelva.
    if (!eventos.some((e) => e.tipo === "respuesta" && e.ejercicio === clave && dia(e.t) === hoy)) anota({ tipo: "respuesta", ficha, ejercicio: clave, bien: b, ayuda, clase, ...(error && { error }) });
    alResponder?.({ bien: b, ayuda });
  };
  const comprueba = () => {
    const j = juzga(m.texto, pide!, p.errores), mal = j.que === "mal";
    marca({ comprobado: true, malos: mal && !m.malos.includes(j.valor!) ? [...m.malos, j.valor!] : m.malos });
    if (mal || j.que === "bien") cuenta(!mal, "calcular", j.error && (j.error.id ?? String(j.error.valor)));
  };
  const responde = (b: boolean) => { marca({ propia: b }); cuenta(b, "demostrar"); };
  const f = de ?? abiertas.get(ficha), ayudas = [...p.pistas.slice(0, m.pistas).map((x, i) => ({ t: p.pistas.length > 1 ? `Pista ${i + 1} de ${p.pistas.length}` : "Pista", x })), ...(m.ve ? [{ t: "Solución", x: p.solucion }] : [])], vistas = new Set<Parte>();
  const [gemelo, ponGemelo] = useState(false);
  const antes = guarda && !juicio && !elegida && m.propia === null && eventos.some((e) => e.tipo === "respuesta" && e.ejercicio === clave && dia(e.t) === hoy);
  return <li><span className="num" aria-hidden="true">{n}</span><div>
    <h3 dangerouslySetInnerHTML={{ __html: p.titulo }} />
    <Html html={p.html} />
    {de && <Contexto f={de} p={p} />}
    {pide && <Campo id={`${clave}-r`} clave={pide} texto={m.texto} pon={(texto) => marca({ texto, comprobado: false })} comprueba={comprueba} />}
    {p.opciones && <div className="opciones">{orden.map((i) => { const buena = i === 0 && (bien || m.ve), suya = i === m.toca && i > 0; return <button key={i} type="button" className={`b dos ${buena ? "buena" : ""}`} aria-pressed={m.toca === i} onClick={() => { if (bien) return; marca({ toca: i }); cuenta(i === 0, "elegir"); }}><span className="o" dangerouslySetInnerHTML={{ __html: p.opciones![i].html }} />{(buena || suya) && <Marca bien={buena} />}</button>; })}</div>}
    {abierta && <Hoja clave={clave} />}
    <div aria-live="polite">{(juicio || elegida) && <div className="dicho" key={juicio ? `${juicio.que}${juicio.valor}` : m.toca}><b>{juicio ? TITULOS[juicio.que] : bien ? "Correcto" : "Incorrecto"}</b>{dicho && <Html html={dicho} clase="aviso" />}</div>}{antes && <p className="menor" style={{ marginTop: 16 }}>Respondido hoy.</p>}</div>
    {guarda && <Previa ficha={ficha} clave={clave} />}
    <div className="ayudas"><div className="fila">
      {m.pistas < p.pistas.length && <Boton onClick={() => { abreAyuda(clave, "pista"); marca({ pistas: m.pistas + 1 }); }}>{m.pistas ? "Otra pista" : "Ver una pista"}</Boton>}
      <Boton aria-expanded={m.ve} onClick={() => { abreAyuda(clave, "solucion"); marca({ ve: !m.ve }); }}>{m.ve ? "Ocultar la solución" : "Ver la solución"}</Boton>
      {guarda && (juicio?.que === "bien" || elegida || m.propia !== null) && <Boton onClick={() => marca(null)}>Responder de nuevo</Boton>}
    </div>
      {ayudas.map(({ t, x }) => <div className="ayuda" key={t}><h4>{t}</h4><Html html={x} />
        {citadas(x, f).filter((y) => !vistas.has(y) && vistas.add(y)).map((y) => <div className="citada" key={y.titulo}><Html html={y.titulo} como="h4" clase="" /><Html html={y.html} /></div>)}
        {t === "Solución" && guarda && p.gemelo && !gemelo && <Boton style={{ marginTop: 16 }} onClick={() => ponGemelo(true)}>Repetir con otros números</Boton>}
        {t === "Solución" && abierta && (m.propia === null ? <div style={{ marginTop: 16 }}><p className="rotulo">Compara con lo que escribiste. ¿La resolviste sin ayuda?</p><div className="fila" style={{ marginTop: 8 }}><Boton onClick={() => responde(true)}>Sí</Boton><Boton onClick={() => responde(false)}>Todavía no</Boton></div></div> : <p className="menor" style={{ marginTop: 12 }}>Respuesta registrada.</p>)}
      </div>)}
    </div>
    {gemelo && <ol className="pro gemelo"><ConVariantes id={p.gemelo!} ficha={ficha} n={n} conAyuda /></ol>}
  </div></li>;
}

/** Los datos de la ficha que un problema da por sabidos. Fuera de su ficha no están a la vista. */
export const Contexto = ({ f, p }: { f: Ficha; p: Problema }) => <>{p.datos && <div className="contexto"><p className="rotulo">Datos del problema</p><Html html={p.datos} /></div>}{contextoDe(f, p).map((c, i) => <details className="contexto" key={i} open={"p" in c && c.p.html.length < 900}><summary>{c.titulo}</summary>{"p" in c ? <Html html={c.p.html} /> : <>
  <Html html={c.s.html} />
  <Notacion s={c.s} />
  {c.s.partes?.map((x, k) => <div key={k}><Html html={x.titulo} como="h4" clase="" /><Html html={x.html} /></div>)}</>}</details>)}</>;

const parrafos = (t: string) => t.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`).split(/\n\n+/).map((x) => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("");

/** El problema que sale de un ejercicio con esos números. */
export function problemaDe(id: string, semilla: number): Problema {
  const v = variante(id, semilla), e = v.plantilla;
  const dato = (f: string | ((p: any, c: any) => string)) => (typeof f === "function" ? f(v.p, v.c) : f);
  return {
    titulo: e.titulo, html: parrafos(e.forma === "linea" ? v.enunciado.replace("Toca la línea donde se equivoca y escribe el número que debió salir.", "Busca la línea donde se equivoca y escribe el número que debió salir ahí.") : v.enunciado),
    respuesta: v.valor === undefined ? undefined : { valor: v.valor, tol: v.tol, dice: `<p>El resultado es ${fijo(v.valor, e.decimales ?? 2)}.</p>` },
    errores: (e.errores ?? []).map((x) => ({ id: x.id, valor: x.valor(v.p, v.c), dice: `<p>${x.dice(v.p, v.c)}</p>` })).filter((x) => Number.isFinite(x.valor)),
    pistas: e.pistas.map((x) => parrafos(dato(x))), solucion: e.solucion(v.p, v.c).map(parrafos).join(""),
  };
}

/** Ejercicio con números que cambian. Cada variante es un intento nuevo. */
export function ConVariantes({ id, ficha, n, semilla: inicial, alResponder, conAyuda = false }: { id: string; ficha: string; n: number; semilla?: number; /** Es el gemelo de un problema cuya solución ya se vio: cada respuesta se anota como hecha con ayuda. */ conAyuda?: boolean; alResponder?: (r: Anota) => void }) {
  const [semilla, ponSemilla] = useState(inicial ?? (conAyuda ? 1 + (dia(Date.now()) % 40) : 1)), p = useMemo(() => problemaDe(id, semilla), [id, semilla]);
  useEffect(() => { if (conAyuda) abreAyuda(`${id}@${semilla}`, "solucion"); }, [conAyuda, id, semilla]);
  return <><UnProblema key={`${id}-${semilla}`} p={p} n={n} ficha={ficha} clave={`${id}@${semilla}`} alResponder={alResponder} />
    {inicial === undefined && <li style={{ borderTop: 0, paddingTop: 0 }}><span /><div><Boton onClick={() => ponSemilla(semilla + 1)}>Cambiar los números</Boton></div></li>}</>;
}
