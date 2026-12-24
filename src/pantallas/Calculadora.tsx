import { porId } from "../catalogo";
import { comoSeLee, CUENTAS, inicio, NEGATIVOS, numeros } from "../comun/cuentas";
import { lee, leeLista } from "../comun/numeros";
import { useRecuerdo } from "../comun/ritmo";

/** Lo escrito se conserva al volver atrás. `datos` cambia los valores con los que abre. */
export function Calculadora({ cual, datos }: { cual: string; datos?: Record<string, string> }) {
  const c = CUENTAS[cual], [x, pon] = useRecuerdo(`calculadora:${cual}`, inicio(cual, datos));
  const v = numeros(cual, x), es = (k: string) => c.listas?.includes(k), listas = Object.fromEntries((c.listas ?? []).map((k) => [k, leeLista(x[k], comoSeLee(c.campos.find(([z]) => z === k)![1]))]));
  const malo = c.campos.find(([k]) => x[k].trim() && (es(k) ? listas[k].some(Number.isNaN) : Number.isNaN(v[k]))), falta = c.campos.find(([k]) => !x[k].trim() && !c.opcionales?.includes(k));
  const r = malo ? (es(malo[0]) ? `En "${malo[1]}" hay un valor que no es un número.` : `"${x[malo[0]]}" no es un número.`) : falta ? `Falta: ${falta[1]}.` : c.hace(v, listas);
  // Con comas, puntos de miles, fracciones o % se dice qué número se usó.
  const dudosos = malo ? [] : c.campos.filter(([k]) => (es(k) ? /\d[,'’]\d|\.\d{3}(?!\d)|[/%]/ : /[,'’/%]|\d \d|^\s*[1-9]\d{0,2}\.\d{3}\s*$/).test(x[k]) || (!es(k) && x[k].trim() && v[k] !== lee(x[k])));
  return <section className="calc" aria-label={`Calculadora: ${porId.get(cual)?.titulo ?? ""}`}><h3>Calculadora</h3>
    <div className="campos">{c.campos.map(([k, r]) => <label key={k}>{r}<input value={x[k]} inputMode={es(k) || NEGATIVOS.test(cual) ? "text" : "decimal"} autoComplete="off" placeholder={k === "N" ? "enorme" : ""} onChange={(e) => pon({ ...x, [k]: e.target.value })} /></label>)}</div>
    <div aria-live="polite">{typeof r === "string" ? <p className="aviso" style={{ marginTop: 16 }}>{r}</p> : <><div className={`dato${r.valor.length > 13 ? " larga" : ""}`}>{r.valor}</div><p className="aviso">{r.dice}</p></>}
      {dudosos.length > 0 && <p className="menor" style={{ marginTop: 8 }}>{dudosos.map(([k, r]) => `${r}: se usa ${(es(k) ? listas[k] : [v[k]]).map((n) => String(Number(n.toPrecision(6))).replace("-", "−")).join("; ")}.`).join(" ")}</p>}</div>
  </section>;
}
