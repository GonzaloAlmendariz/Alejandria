import { useState } from "react";
import { cuantil, fijo, lee } from "../comun/numeros";

type Campo = [clave: string, rotulo: string, inicial: string];
type Cuenta = { campos: Campo[]; hace: (x: Record<string, number>) => { valor: string; dice: string } | string };
const num = (x: number) => (Math.abs(x) >= 100 ? fijo(x, 1) : Math.abs(x) < 0.1 && x !== 0 ? fijo(x, 4) : fijo(x, 2));
const fpc = (n: number, N: number) => (Number.isFinite(N) && N > 0 ? 1 - n / N : 1);

/** Calculadoras para usar con tus números. Un campo vacío de N quiere decir población enorme. */
export const CUENTAS: Record<string, Cuenta> = {
  "error-estandar": { campos: [["s", "Desviación, s", "9"], ["n", "Muestra, n", "100"], ["N", "Población, N", "900"], ["m", "Media", "21.6"]], hace: ({ s, n, N, m }) => {
    if (!(n > 0) || s < 0) return "La muestra debe ser mayor que cero y la desviación no puede ser negativa.";
    if (N < n) return "La muestra no puede ser mayor que la población.";
    const e = Math.sqrt((fpc(n, N) * s * s) / n);
    return { valor: num(e), dice: `Es el error estándar, en las unidades de tu variable.${Number.isFinite(m) ? ` El intervalo al 95 % va de ${num(m - 1.96 * e)} a ${num(m + 1.96 * e)}.` : ""}${N > 0 ? ` Sin corrección sería ${num(s / Math.sqrt(n))}.` : ""}` };
  } },
  intervalo: { campos: [["m", "Estimación", "14.2"], ["e", "Error estándar", "0.458"], ["c", "Confianza, en %", "95"]], hace: ({ m, e, c }) => {
    if (!(c > 0 && c < 100) || e < 0) return "La confianza va entre 0 y 100, y el error no puede ser negativo.";
    const z = cuantil(0.5 + c / 200);
    return { valor: `${num(m - z * e)} a ${num(m + z * e)}`, dice: `Es la estimación más y menos ${fijo(z, 2)} errores estándar: un margen de ${num(z * e)}.` };
  } },
  "cuanta-gente": { campos: [["e", "Margen, en puntos", "5"], ["p", "Proporción, en %", "50"], ["N", "Población, N", ""], ["c", "Confianza, en %", "95"]], hace: ({ e, p, N, c }) => {
    if (!(e > 0) || !(p > 0 && p < 100) || !(c > 0 && c < 100)) return "El margen debe ser mayor que cero; la proporción y la confianza, entre 0 y 100.";
    const z = cuantil(0.5 + c / 200), n0 = (z * z * p * (100 - p)) / (e * e), n = N > 0 ? n0 / (1 + (n0 - 1) / N) : n0;
    return { valor: String(Math.ceil(n - 1e-9)), dice: `personas que respondan, con muestra aleatoria simple.${N > 0 ? ` En una población enorme serían ${Math.ceil(n0 - 1e-9)}.` : ""} Si vas por manzanas o aulas, hacen falta más.` };
  } },
  fpc: { campos: [["n", "Muestra, n", "150"], ["N", "Población, N", "1200"]], hace: ({ n, N }) => (!(N > 0) || !(n > 0) || n > N ? "La muestra va de 1 hasta la población." : { valor: num(1 - n / N), dice: `La varianza se multiplica por ese número y el error estándar por su raíz, ${num(Math.sqrt(1 - n / N))}.` }) },
  peso: { campos: [["n", "Muestra, n", "8"], ["N", "Población, N", "40"], ["t", "Suma de tu muestra", "55"]], hace: ({ n, N, t }) => (!(N > 0) || !(n > 0) || n > N ? "La muestra va de 1 hasta la población." : { valor: num(N / n), dice: `Cada entrevistado habla por ${num(N / n)} personas.${Number.isFinite(t) ? ` El total estimado es ${num((N / n) * t)}.` : ""}` }) },
  covarianza: { campos: [["a", "Covarianza", "3.5"], ["b", "Desviación de x", "2.1"], ["c", "Desviación de y", "2.5"]], hace: ({ a, b, c }) => { const r = a / b / c; return !(b > 0 && c > 0) ? "Las desviaciones deben ser mayores que cero." : Math.abs(r) > 1.0005 ? "Con esas desviaciones la covarianza no puede ser tan grande. Revisa los números." : { valor: num(r), dice: "Es la correlación, que va de −1 a 1 y no depende de las unidades." }; } },
};

export function Calculadora({ cual }: { cual: string }) {
  const c = CUENTAS[cual], [x, pon] = useState(() => Object.fromEntries(c.campos.map(([k, , v]) => [k, v])));
  const v = Object.fromEntries(Object.entries(x).map(([k, t]) => [k, t.trim() ? lee(t) : NaN])), malo = c.campos.find(([k]) => x[k].trim() && !Number.isFinite(v[k])), falta = c.campos.find(([k]) => !x[k].trim() && k !== "N" && k !== "m" && k !== "t");
  const r = malo ? `"${x[malo[0]]}" no es un número.` : falta ? `Falta: ${falta[1]}.` : c.hace(v);
  return <section className="calc" aria-label="Calculadora"><h3>Con tus números</h3>
    <div className="campos">{c.campos.map(([k, r]) => <label key={k}>{r}<input value={x[k]} inputMode="decimal" autoComplete="off" placeholder={k === "N" ? "enorme" : ""} onChange={(e) => pon({ ...x, [k]: e.target.value })} /></label>)}</div>
    <div aria-live="polite">{typeof r === "string" ? <p className="aviso" style={{ marginTop: 16 }}>{r}</p> : <><div className="dato">{r.valor}</div><p className="aviso">{r.dice}</p></>}</div>
  </section>;
}
