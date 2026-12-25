import { lee } from "../comun/numeros";
import { falta, filasDe, miles, n, type Modelo } from "./modelo";

const soles = (x: number) => (x >= 1000 ? miles(Math.round(x)) : n(Number(x.toFixed(x < 100 ? 1 : 0))));

/** Varios programas con el mismo objetivo: cuánto cuesta cada unidad de resultado y cuánto cuesta lograr más. */
export const costos: Modelo = {
  campos: {
    u: { r: "Unidad del resultado", de: "días de clase", texto: true },
    t: { r: "Programas", de: "Desayuno|120|8\nTutoría|300|10\nKits escolares|80|4", tabla: { columnas: ["Programa", "Costo", "Resultado"], salidas: ["Por unidad", "Alcanza"], fila: "programa", teclado: "decimal" } },
    P: { r: "Presupuesto disponible, en soles", de: "60000" },
    s: { r: "Variación posible de los resultados, en %", de: "25" },
  },
  hace: ({ P, s }, x) => {
    const filas = filasDe(x.t).map(([a = "", c = "", e = ""], i) => ({ a: a.trim() || `Programa ${i + 1}`, c: lee(c), e: lee(e) })), sin = filas.find((f) => !(f.c > 0));
    if (sin) return `Falta el costo de ${sin.a}.`;
    const nada = filas.find((f) => !(f.e > 0));
    if (nada) return `El resultado de ${nada.a} debe ser mayor que cero. Un programa sin efecto no tiene costo por resultado.`;
    if (!(P > 0)) return "El presupuesto debe ser mayor que cero.";
    if (!(s >= 0 && s < 100)) return "La variación va de 0 a 99 %.";
    const por = (f: { c: number; e: number }) => f.c / f.e, orden = [...filas].sort((p, q) => por(p) - por(q) || q.e - p.e), m = orden[0], v = s / 100, unidad = falta(x.u, "unidad del resultado");
    const peor = filas.filter((f) => filas.some((g) => g.c <= f.c && g.e >= f.e && (g.c < f.c || g.e > f.e))), mas = filas.filter((f) => f.e > m.e && f.c > m.c && !peor.includes(f)).sort((p, q) => (p.c - m.c) / (p.e - m.e) - (q.c - m.c) / (q.e - m.e))[0];
    const rival = orden.slice(1).find((f) => por(f) / (1 + v) < por(m) / (1 - v)), gente = Math.floor(P / m.c + 1e-9), paso = mas && (mas.c - m.c) / (mas.e - m.e);
    return {
      titulo: m.a,
      cifras: [{ r: "Costo por unidad de resultado", v: `S/ ${soles(por(m))}` }, { r: "Personas con el presupuesto", v: miles(gente) }, { r: "Unidades de resultado", v: soles(gente * m.e) }, ...(mas ? [{ r: `Cada unidad adicional con ${mas.a}`, v: `S/ ${soles(paso)}` }] : [])],
      filas: filas.map((f) => [soles(por(f)), miles(Math.floor(P / f.c + 1e-9))]), fichas: ["costo-efectividad", ...(mas ? ["costo-beneficio"] : [])],
      avisos: [...(rival ? [`Si los resultados variaran ±${n(s)} %, ${rival.a} podría costar menos por unidad. El orden no es seguro.`] : []), ...(peor.length ? [`${peor.map((f) => f.a).join(", ")}: hay otro programa que no cuesta más y no logra menos.`] : [])],
      texto: `${m.a} tiene el menor costo por unidad de resultado: S/ ${soles(por(m))}. El resultado se mide en ${unidad}. Con S/ ${miles(P)} alcanza para ${miles(gente)} personas. ${mas ? `${mas.a} logra más por persona, y cada unidad adicional cuesta S/ ${soles(paso)}.` : "Ningún otro programa de la lista logra más por persona."} ${rival ? `Con una variación de ±${n(s)} % en los resultados, el orden podría cambiar.` : `El orden se mantiene aunque los resultados varíen ±${n(s)} %.`}`,
    };
  },
};
