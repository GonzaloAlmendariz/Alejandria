import { useEffect } from "react";
import { porId } from "../catalogo";
import { CUENTAS, inicio, NEGATIVOS, resultado } from "../comun/cuentas";
import { lee } from "../comun/numeros";
import { useRecuerdo } from "../comun/ritmo";

type Valores = Record<string, string>;
/** Los datos con los que se abre una calculadora desde el buscador. Quedan hasta cerrar la app; no son parte del avance. */
const dadas = new Map<string, Valores>(), LLENA = "llena-calculadora";
export const llenaCalculadora = (cual: string, x: Valores) => { dadas.set(cual, x); dispatchEvent(new CustomEvent(LLENA, { detail: cual })); };

/** Lo escrito se conserva al volver atrás. `datos` cambia los valores con los que abre. */
export function Calculadora({ cual, datos }: { cual: string; datos?: Valores }) {
  const [x, pon] = useRecuerdo(`calculadora:${cual}`, (datos ? undefined : dadas.get(cual)) ?? inicio(cual, datos));
  useEffect(() => { const f = (e: Event) => { if (!datos && (e as CustomEvent).detail === cual) pon(dadas.get(cual)!); }; addEventListener(LLENA, f); return () => removeEventListener(LLENA, f); });
  return <Llenada cual={cual} x={x} alCambiar={pon} />;
}

/** La calculadora con los valores que le pasan. En `ejemplos` van los campos que nadie llenó. */
export function Llenada({ cual, x, alCambiar, ejemplos = [] }: { cual: string; x: Valores; alCambiar: (x: Valores, campo: string) => void; ejemplos?: string[] }) {
  const c = CUENTAS[cual], { r, v, listas, malo } = resultado(cual, x), es = (k: string) => c.listas?.includes(k);
  // Con comas, puntos de miles, fracciones o % se dice qué número se usó.
  const dudosos = malo ? [] : c.campos.filter(([k]) => (es(k) ? /\d[,'’]\d|\.\d{3}(?!\d)|[/%]/ : /[,'’/%]|\d \d|^\s*[1-9]\d{0,2}\.\d{3}\s*$/).test(x[k]) || (!es(k) && x[k].trim() && v[k] !== lee(x[k])));
  return <section className="calc" aria-label={`Calculadora: ${porId.get(cual)?.titulo ?? ""}`}><h3>Calculadora</h3>
    <div className="campos">{c.campos.map(([k, r]) => <label key={k} className={ejemplos.includes(k) ? "ejemplo" : undefined}>{r}<input value={x[k]} inputMode={es(k) || NEGATIVOS.test(cual) ? "text" : "decimal"} autoComplete="off" placeholder={k === "N" ? "enorme" : ""} onChange={(e) => alCambiar({ ...x, [k]: e.target.value }, k)} />{ejemplos.includes(k) && <span className="menor">Valor de ejemplo</span>}</label>)}</div>
    <div aria-live="polite">{typeof r === "string" ? <p className="aviso" style={{ marginTop: 16 }}>{r}</p> : <><div className={`dato${r.valor.length > 13 ? " larga" : ""}`}>{r.valor}</div><p className="aviso">{r.dice}</p></>}
      {dudosos.length > 0 && <p className="menor" style={{ marginTop: 8 }}>{dudosos.map(([k, r]) => `${r}: se usa ${(es(k) ? listas[k] : [v[k]]).map((n) => String(Number(n.toPrecision(6))).replace("-", "−")).join("; ")}.`).join(" ")}</p>}</div>
  </section>;
}
