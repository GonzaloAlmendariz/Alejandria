import { lee } from "../comun/numeros";
import { filasDe, miles, n, puntos, uno, Z, type Modelo } from "./modelo";

/** Reparte n entrevistas en enteros que suman n. Con un mínimo, las regiones que no llegan se fijan en él y el resto va según la población. */
export function reparte(N: number[], total: number, prioridad: string, minimo: number) {
  const T = N.reduce((a, b) => a + b, 0);
  let x = N.map((v) => (prioridad === "igual" ? total / N.length : (total * v) / T));
  if (prioridad === "ambos") for (const fijas = new Set<number>(); ; ) {
    const libres = N.map((_, i) => i).filter((i) => !fijas.has(i)), s = libres.reduce((a, i) => a + N[i], 0), queda = total - minimo * fijas.size;
    x = N.map((v, i) => (fijas.has(i) ? minimo : (queda * v) / s));
    const cortas = libres.filter((i) => x[i] < minimo - 1e-9);
    if (!cortas.length) break;
    cortas.forEach((i) => fijas.add(i));
  }
  const e = x.map((v) => Math.floor(v + 1e-9)), sobran = total - e.reduce((a, b) => a + b, 0);
  x.map((v, i) => [v - e[i], i]).sort((a, b) => b[0] - a[0]).slice(0, sobran).forEach(([, i]) => e[i]++);
  return e;
}

export const regiones: Modelo = {
  campos: {
    prioridad: { r: "Prioridad del estudio", de: "ambos", opciones: [{ v: "total", r: "Resultado total" }, { v: "igual", r: "Comparación entre regiones" }, { v: "ambos", r: "Total y un dato por región" }] },
    n: { r: "Entrevistas en total", de: "1200" },
    m: { r: "Mínimo por región", de: "150", ve: (x) => x.prioridad === "ambos" },
    f: { r: "Efecto de diseño", de: "1.5" },
    t: { r: "Regiones", de: "Costa norte|900000\nSierra central|420000\nSelva alta|160000\nSelva baja|60000", tabla: { columnas: ["Región", "Población"], salidas: ["Entrevistas", "Margen"], fila: "región" } },
  },
  hace: ({ n: escritas, m, f }, x) => {
    const filas = filasDe(x.t), total = Math.floor(escritas), k = filas.length, N = filas.map(([, v]) => lee(v ?? "", { conteo: true }));
    const nombres = filas.map(([a], i) => a.trim() || `Región ${i + 1}`), sin = N.findIndex((v) => !(v > 0));
    if (sin >= 0) return `Falta la población de ${nombres[sin]}.`;
    if (!(f > 0)) return "El efecto de diseño debe ser mayor que cero.";
    if (!(total >= 2 * k)) return `Hacen falta al menos ${2 * k} entrevistas para ${k} regiones.`;
    if (x.prioridad === "ambos" && !(m >= 1)) return "El mínimo por región debe ser de 1 o más.";
    if (x.prioridad === "ambos" && Math.ceil(m) * k > total) return `Con ${miles(total)} entrevistas alcanza para un mínimo de ${Math.floor(total / k)} por región.`;
    const e = reparte(N, total, x.prioridad, Math.ceil(m)), llena = e.findIndex((v, i) => v > N[i]), T = N.reduce((a, b) => a + b, 0);
    if (llena >= 0) return `${nombres[llena]} tiene menos personas que entrevistas asignadas.`;
    if (e.some((v) => v < 2)) return "Una región queda con menos de dos entrevistas. Conviene fijar un mínimo por región.";
    const V = N.reduce((a, v, i) => a + (v / T) ** 2 / e[i], 0), margen = (v: number) => 50 * Z * Math.sqrt(f / v);
    const como = { total: "en proporción a su población", igual: "por igual", ambos: `con un mínimo de ${miles(Math.ceil(m))} por región y el resto en proporción a la población` }[x.prioridad];
    return {
      cifras: [{ r: "Margen del total", v: `±${puntos(50 * Z * Math.sqrt(f * V))}` }, { r: "Efecto de los pesos", v: (total * V).toFixed(2) }, { r: "Entrevistas equivalentes", v: miles(Math.round(1 / V / f)) }],
      filas: e.map((v) => [miles(v), `±${uno(margen(v))}`]),
      texto: `Se realizarán ${miles(total)} entrevistas, repartidas ${como}: ${nombres.map((a, i) => `${miles(e[i])} en ${a}`).join(", ").replace(/, ([^,]*)$/, " y $1")}. El margen de error es de ±${puntos(50 * Z * Math.sqrt(f * V))} puntos para el total y va de ±${uno(margen(Math.max(...e)))} a ±${uno(margen(Math.min(...e)))} en las regiones, para porcentajes cercanos al 50 %, con 95 % de confianza y un efecto de diseño de ${n(f)}. El total se calcula con pesos por región.`,
    };
  },
};
