import { cuantil } from "../comun/numeros";
import { miles, n, puntos, type Modelo } from "./modelo";
import { ENDES, ICC } from "./referencias";

const calculado = (x: Record<string, string>) => x.origen === "calculo";
export const tamano: Modelo = {
  campos: {
    fijo: { r: "Dato fijo del estudio", de: "margen", opciones: [{ v: "margen", r: "Margen de error" }, { v: "entrevistas", r: "Entrevistas" }, { v: "presupuesto", r: "Presupuesto" }] },
    e: { r: "Margen, en puntos", de: "5", ve: (x) => x.fijo === "margen" },
    n: { r: "Entrevistas", de: "600", ve: (x) => x.fijo === "entrevistas" },
    s: { r: "Presupuesto de campo, S/", de: "30000", ve: (x) => x.fijo === "presupuesto" },
    q: { r: "Costo por entrevista, S/", de: "60", ve: (x) => x.fijo === "presupuesto" },
    p: { r: "Proporción, en %", de: "50" },
    c: { r: "Confianza, en %", de: "95" },
    N: { r: "Población", de: "", opcional: true, nota: "Solo si es chica" },
    origen: { r: "Origen del efecto de diseño", de: "calculo", opciones: [{ v: "calculo", r: "Cálculo con la correlación" }, { v: "publicado", r: "Valor publicado" }] },
    tema: { r: "Correlación de un tema parecido", de: "", ve: calculado, opciones: ICC.map((t) => ({ v: t.v, r: t.r, d: t.rango, pone: { r: t.v } })) },
    b: { r: "Entrevistas por manzana", de: "10", ve: calculado },
    r: { r: "Correlación intraclase", de: "0.05", ve: calculado },
    variable: { r: "Efecto de diseño en la ENDES 2018", de: "anemia", ve: (x) => !calculado(x), opciones: ENDES.map((t) => ({ v: t.v, r: t.r, d: t.deff.toFixed(1) })), nota: "INEI, apéndice B, cuadro B.2.1, total nacional. Otro diseño o tamaño por punto da otro efecto." },
    k: { r: "Regiones con dato propio", de: "1" },
    t: { r: "Tasa de respuesta, en %", de: "65" },
  },
  hace: ({ e, n: escritas, s, q, p, c, N, b, r, k, t }, x) => {
    if (!(p > 0 && p < 100 && c > 0 && c < 100)) return "La proporción y la confianza van entre 0 y 100.";
    if (N < 1) return "La población debe ser de 1 o más. Si es muy grande, el campo puede quedar vacío.";
    if (calculado(x) && !(b >= 1 && r >= 0 && r <= 1)) return "Hace falta al menos una entrevista por manzana, y la correlación va de 0 a 1.";
    if (!(k >= 1 && Number.isInteger(k))) return "Las regiones deben ser un número entero, de 1 en adelante.";
    if (!(t > 0 && t <= 100)) return "La tasa de respuesta va entre 0 y 100.";
    const z = cuantil(0.5 + c / 200), dato = ENDES.find((d) => d.v === x.variable)!, d = calculado(x) ? 1 + (b - 1) * r : dato.deff, hay = N > 0;
    let m: number;
    if (x.fijo === "margen") {
      if (!(e > 0)) return "El margen debe ser mayor que cero.";
      // El tamaño con el efecto de diseño. La corrección por población va después.
      const m0 = Math.ceil((z * z * p * (100 - p)) / (e * e) - 1e-9) * d;
      m = Math.ceil((hay ? m0 / (1 + (m0 - 1) / N) : m0) - 1e-9);
    } else {
      if (x.fijo === "presupuesto" && !(s > 0 && q > 0)) return "El presupuesto y el costo deben ser mayores que cero.";
      m = Math.floor(x.fijo === "presupuesto" ? s / q + 1e-9 : escritas);
    }
    if (m < 2 * k) return `Con ${m} ${m === 1 ? "entrevista" : "entrevistas"} no alcanza para ${k === 1 ? "calcular un margen" : `${k} regiones`}.`;
    if (hay && m > N) return `La población es de ${miles(N)} y no alcanza para ${miles(m)} entrevistas.`;
    const error = (m: number, N = NaN) => z * Math.sqrt((d * p * (100 - p) * (N > 1 ? (N - m) / (N - 1) : 1)) / m);
    const total = x.fijo === "margen" ? e : error(m, N), region = error(Math.floor(m / k)), v = Math.ceil((100 * m) / t - 1e-9), chico = Math.min(p, 100 - p), tema = ICC.find((i) => Number(i.v) === r);
    const avisos = [
      total >= chico && `Con ese margen, el intervalo incluye valores imposibles. Para una proporción de ${n(p)} % conviene un margen de ${puntos(chico / 3)} puntos o menos.`,
      hay && v > N && `Hacen falta ${miles(v)} visitas y la población es de ${miles(N)}. Conviene buscar a todos.`,
      k > 1 && total < chico && region >= chico && "En cada región, el intervalo incluye valores imposibles.",
    ].filter((a) => typeof a === "string");
    const origen = calculado(x) ? `(${n(b)} entrevistas por manzana y correlación intraclase de ${n(r)}, ${tema ? `el valor más alto del rango de referencia para ${tema.tema}` : "tomada de [encuesta de origen]"})` : `, el de "${dato.r}" en la ENDES 2018 del INEI`;
    return {
      cifras: [{ r: "Entrevistas", v: miles(m) }, { r: k > 1 ? "Margen del total" : "Margen de error", v: `±${puntos(total)}` }, ...(k > 1 ? [{ r: "Margen por región", v: `±${puntos(region)}` }] : []), { r: "Viviendas por visitar", v: miles(v) }],
      avisos,
      texto: `Se realizarán ${miles(m)} entrevistas${hay ? ` en una población de ${miles(N)}` : ""}, con un margen de error de ±${puntos(total)} puntos${k > 1 ? ` para el total y de ±${puntos(region)} puntos para cada una de las ${k} regiones, si se reparten por igual,` : ""} para porcentajes cercanos al ${n(p)} % y ${n(c)} % de confianza. El cálculo supone un efecto de diseño de ${n(Number(d.toFixed(2)))}${calculado(x) ? " " : ""}${origen}. Con una tasa de respuesta de ${n(t)} %, se seleccionarán ${miles(v)} viviendas.`,
    };
  },
};
