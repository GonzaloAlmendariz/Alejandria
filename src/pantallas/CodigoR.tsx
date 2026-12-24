import { useState } from "react";
import { CODIGO, conNombres, conNumeros, enR, nombresDe, ROTULOS, type Nombres } from "../comun/codigoR";
import { Boton, Copiable, Html } from "../comun/piezas";
import { numerosDe, useEscritos } from "../comun/propios";
import { useBorrador } from "../comun/ritmo";

/** Solo el código: la salida de R también va en un pre. */
const textos = (html: string) => [...new DOMParser().parseFromString(html, "text/html").querySelectorAll("pre>code")].map((p) => p.textContent!);
const lee = (t: string): Partial<Nombres> => { try { return JSON.parse(t) as Partial<Nombres>; } catch { return {}; } };

/** El código de R de una ficha. Usa los números de su calculadora si se cambiaron, y los nombres de la base si se escribieron. */
export function CodigoR({ s, cual }: { s: { titulo: string; html: string }; cual?: string }) {
  const [original] = useState(() => textos(s.html)), escritos = useEscritos(), [guardado, guarda] = useBorrador("nombres-base"), [ejemplo, ponEjemplo] = useState(false);
  const v = cual && CODIGO[cual] ? numerosDe(cual, escritos[cual]) : null, propios = lee(guardado), usa = v && !ejemplo;
  const bloques = original.map((t, i) => { const c = usa && i === 0 ? conNumeros(t, cual!, v) : t, n = nombresDe(t); return { n, trozos: conNombres(c, n ?? {}, propios) }; });
  const de = Object.assign({}, ...bloques.map((b) => b.n ?? {})) as Partial<Nombres>, claves = (Object.keys(ROTULOS) as (keyof Nombres)[]).filter((k) => de[k]), raro = claves.filter((k) => propios[k]?.trim() && enR(propios[k]).startsWith("`"));
  const cambio = usa || bloques.some((b) => b.trozos.some((t) => t.que === "nombre")), texto = bloques.map((b) => b.trozos.map((t) => t.t).join("")).join("\n\n");
  // Lo que rodea al código, como las tablas y las notas, sigue igual.
  return <section id="s-r"><h2>{s.titulo}</h2>
    {claves.length > 0 && <div className="calc nombres-base"><p className="rotulo">Nombres en tu base</p><div className="campos">{claves.map((k) => <label key={k}>{ROTULOS[k]}<input value={propios[k] ?? ""} placeholder={de[k]} autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" onChange={(e) => { const x = { ...propios, [k]: e.target.value }; guarda(Object.values(x).some((y) => y?.trim()) ? JSON.stringify(x) : ""); }} /></label>)}</div>
      {raro.length > 0 && <p className="menor">Un nombre con espacios o signos va entre acentos graves, como lo pide R.</p>}</div>}
    {v && <p className="menor numeros-r">{usa ? "Las primeras líneas usan los números de la calculadora." : "Se ve el ejemplo de la ficha."} <button className="enlace" onClick={() => ponEjemplo(!ejemplo)}>{usa ? "Volver al ejemplo" : "Usar los números de la calculadora"}</button></p>}
    {cambio ? <Cambiado html={s.html} bloques={bloques.map((b) => b.trozos)} /> : <Html html={s.html} />}
    <div className="fila copia-r"><Copiable key={texto} rotulo="Copiar el código" texto={texto} />{claves.some((k) => propios[k]?.trim()) && <Boton onClick={() => guarda("")}>Nombres del ejemplo</Boton>}</div>
  </section>;
}

const escapa = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function Cambiado({ html, bloques }: { html: string; bloques: ReturnType<typeof conNombres>[] }) {
  let i = 0;
  return <Html html={html.replace(/(<pre[^>]*><code>)[\s\S]*?(<\/code><\/pre>)/g, (_, a: string, b: string) => a + bloques[i++].map((t) => (t.que === "nombre" ? `<mark>${escapa(t.t)}</mark>` : t.que === "nota" ? `<i>${escapa(t.t)}</i>` : escapa(t.t))).join("") + b)} />;
}
