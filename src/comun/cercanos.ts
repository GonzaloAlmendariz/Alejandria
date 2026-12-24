import { CUENTAS, numeros } from "./cuentas";

/* Tres calculadoras muestran lo que daría la misma cuenta con valores vecinos en dos de sus campos. */
type Eje = [campo: string, rotulo: string, valores: number[]];
const EJES: Record<string, { que: string; col: Eje; fila: Eje }> = {
  "cuanta-gente": { que: "personas que respondan", col: ["e", "Margen, en puntos", [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20]], fila: ["c", "Confianza", [80, 90, 95, 99]] },
  deff: { que: "efecto de diseño", col: ["b", "Entrevistas por punto", [1, 5, 8, 10, 15, 20, 25, 30, 40, 50]], fila: ["r", "Correlación", [0.01, 0.02, 0.05, 0.1, 0.15, 0.2, 0.3, 0.45]] },
  emd: { que: "efecto mínimo detectable", col: ["n", "Personas en total", [100, 200, 300, 400, 600, 900, 1200, 1500, 2000, 3000, 5000, 10000]], fila: ["f", "Efecto de diseño", [1, 1.5, 2, 3, 4]] },
};

/** El valor de ahora y los más cercanos de la escala, en orden. */
export function vecinos(v: number, escala: number[], cuantos: number) {
  const menos = escala.filter((x) => x < v), mas = escala.filter((x) => x > v), lado = Math.floor(cuantos / 2);
  const a = Math.max(lado, cuantos - 1 - mas.length), izq = menos.slice(-a);
  return [...izq, v, ...mas.slice(0, cuantos - 1 - izq.length)];
}

export function cercanos(cual: string, x: Record<string, string>) {
  const t = EJES[cual];
  if (!t) return null;
  const v = numeros(cual, x), [kc, columna, ec] = t.col, [kf, fila, ef] = t.fila, cs = vecinos(v[kc], ec, 5), fs = vecinos(v[kf], ef, 3);
  return { que: t.que, columna, fila, columnas: cs, filas: fs.map((f) => ({ v: f, celdas: cs.map((c) => {
    const datos = { [kc]: String(c), [kf]: String(f) }, r = CUENTAS[cual].hace(numeros(cual, { ...x, ...datos }), {});
    return typeof r === "string" ? null : { valor: r.valor, datos, actual: c === v[kc] && f === v[kf] };
  }) })) };
}
