import { porId } from "../catalogo";
import { comoSeLee, CUENTAS, inicio, NEGATIVOS, numeros } from "../comun/cuentas";
import { lee, leeLista } from "../comun/numeros";
import { useEffect, useRef } from "react";
import { Copiable } from "../comun/piezas";
import { escribe, propioPara, useEscritos } from "../comun/propios";
import { useRecuerdo } from "../comun/ritmo";
import { Sugerencia } from "../comun/Sugerencia";
import { cercanos } from "../comun/cercanos";

/** Lo escrito se conserva al volver atrás. `datos` cambia los valores con los que abre. */
export function Calculadora({ cual, datos }: { cual: string; datos?: Record<string, string> }) {
  const c = CUENTAS[cual], [x, pon] = useRecuerdo(`calculadora:${cual}`, inicio(cual, datos)), escritos = useEscritos(), propio = propioPara(cual, x, escritos), antes = useRef("");
  useEffect(() => { if (escritos[cual] !== x) escribe(cual, x); }, [cual, x]);
  const v = numeros(cual, x), es = (k: string) => c.listas?.includes(k), listas = Object.fromEntries((c.listas ?? []).map((k) => [k, leeLista(x[k], comoSeLee(c.campos.find(([z]) => z === k)![1]))]));
  const malo = c.campos.find(([k]) => x[k].trim() && (es(k) ? listas[k].some(Number.isNaN) : Number.isNaN(v[k]))), falta = c.campos.find(([k]) => !x[k].trim() && !c.opcionales?.includes(k));
  const r = malo ? (es(malo[0]) ? `En "${malo[1]}" hay un valor que no es un número.` : `"${x[malo[0]]}" no es un número.`) : falta ? `Falta: ${falta[1]}.` : c.hace(v, listas);
  // Con comas, puntos de miles, fracciones o % se dice qué número se usó.
  const dudosos = malo ? [] : c.campos.filter(([k]) => (es(k) ? /\d[,'’]\d|\.\d{3}(?!\d)|[/%]/ : /[,'’/%]|\d \d|^\s*[1-9]\d{0,2}\.\d{3}\s*$/).test(x[k]) || (!es(k) && x[k].trim() && v[k] !== lee(x[k])));
  return <section className="calc" aria-label={`Calculadora: ${porId.get(cual)?.titulo ?? ""}`}><h3>Calculadora</h3>
    <div className="campos">{c.campos.map(([k, r]) => <label key={k}>{r}<input value={x[k]} inputMode={es(k) || NEGATIVOS.test(cual) ? "text" : "decimal"} autoComplete="off" placeholder={k === "N" ? "enorme" : ""} onChange={(e) => pon({ ...x, [k]: e.target.value })} /></label>)}</div>
    <div><div aria-live="polite">{typeof r === "string" ? <p className="aviso" style={{ marginTop: 16 }}>{r}</p> : <><div className={`dato${r.valor.length > 13 ? " larga" : ""}`}>{r.valor}</div><p className="aviso">{r.dice}</p></>}
      {dudosos.length > 0 && <p className="menor" style={{ marginTop: 8 }}>{dudosos.map(([k, r]) => `${r}: se usa ${(es(k) ? listas[k] : [v[k]]).map((n) => String(Number(n.toPrecision(6))).replace("-", "−")).join("; ")}.`).join(" ")}</p>}</div>
    {typeof r !== "string" && <Cercanos cual={cual} x={x} alElegir={(y) => pon({ ...x, ...y })} />}
    <Sugerencia oferta={propio && { clave: `numero:${cual}:${propio.campo}`, propone: `Usar ${propio.valor} ${propio.que}`, motivo: `Es el resultado de "${porId.get(propio.de)?.titulo}" con los datos que escribiste.`, boton: "Usar", acepta: () => { antes.current = x[propio.campo]; pon({ ...x, [propio.campo]: propio.valor }); }, hecho: `Se usa ${propio.valor}.`, deshace: () => pon({ ...x, [propio.campo]: antes.current }) }} />
    {typeof r !== "string" && <Copiable key={JSON.stringify(x)} rotulo="Copiar datos y resultado" texto={registroDe(cual, x, r)} />}</div>
  </section>;
}

/** Los datos con los que se hizo el cálculo, para guardarlos junto al resultado. */
function registroDe(cual: string, x: Record<string, string>, r: { valor: string; dice: string }) {
  const fecha = new Date().toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
  return `${porId.get(cual)?.titulo ?? "Calculadora"}, ${fecha}\n\nDatos\n${CUENTAS[cual].campos.filter(([k]) => x[k].trim()).map(([k, y]) => `${y}: ${x[k].trim()}`).join("\n")}\n\nResultado\n${r.valor}\n${r.dice}`;
}

/** Lo que daría la misma cuenta con valores vecinos. Al tocar una celda, los campos toman esos datos. */
function Cercanos({ cual, x, alElegir }: { cual: string; x: Record<string, string>; alElegir: (y: Record<string, string>) => void }) {
  const t = cercanos(cual, x);
  return t && <div className="cercanos"><table><caption>Valores cercanos: {t.que}</caption><thead><tr><th scope="col">{t.fila}</th>{t.columnas.map((c) => <th scope="col" key={c}>{c}</th>)}</tr><tr className="de-que"><td /><td colSpan={t.columnas.length}>{t.columna}</td></tr></thead>
    <tbody>{t.filas.map((f) => <tr key={f.v}><th scope="row">{f.v}</th>{f.celdas.map((c, i) => <td key={i}>{c && <button aria-pressed={c.actual} onClick={() => alElegir(c.datos)}>{c.valor}</button>}</td>)}</tr>)}</tbody></table></div>;
}
