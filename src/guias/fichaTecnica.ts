import { falta, lectura, miles, n, puntos, Z, type Campo, type Datos, type Modelo } from "./modelo";

const sorteada = (x: Datos) => x.seleccion === "sorteo";
const campos: Record<string, Campo> = {
  encargo: { r: "Encargo y financiación", de: "", texto: true },
  poblacion: { r: "Población y lugar", de: "personas de 18 a más años de Lima Metropolitana", texto: true },
  marco: { r: "Marco y año", de: "", texto: true },
  seleccion: { r: "Selección", de: "sorteo", opciones: [{ v: "sorteo", r: "Aleatoria en todas las etapas" }, { v: "cuotas", r: "Con cuotas o a criterio del encuestador" }, { v: "voluntaria", r: "Participación voluntaria" }] },
  etapas: { r: "Etapas", de: "manzanas, viviendas y una persona por vivienda", texto: true, ve: sorteada },
  modo: { r: "Modo de entrevista", de: "cara a cara", texto: true },
  fechas: { r: "Fechas", de: "", texto: true },
  n: { r: "Entrevistas", de: "1000" },
  t: { r: "Tasa de respuesta, en %", de: "", opcional: true, ve: (x) => x.seleccion !== "voluntaria" },
  b: { r: "Entrevistas por punto", de: "17", ve: sorteada },
  r: { r: "Correlación intraclase", de: "0.05", ve: sorteada },
  pregunta: { r: "Texto exacto de la pregunta", de: "", texto: true },
  pesos: { r: "Variables de ponderación", de: "", texto: true },
};
export const fichaTecnica: Modelo = {
  campos,
  hace: ({ n: k, t, b, r }, x) => {
    if (!(k >= 1)) return "Hace falta al menos una entrevista.";
    if (t <= 0 || t > 100) return "La tasa de respuesta va entre 0 y 100.";
    const azar = sorteada(x);
    if (azar && !(b >= 1 && r >= 0 && r <= 1)) return "Hace falta al menos una entrevista por punto, y la correlación va de 0 a 1.";
    const d = 1 + (b - 1) * r, e = 50 * Z * Math.sqrt(d / k), pide = (c: string) => falta(x[c], campos[c].r.toLowerCase());
    const sin = Object.entries(campos).filter(([c, y]) => (y.texto || y.opcional) && (y.ve?.(x) ?? true) && !x[c].trim()).map(([, y]) => y.r.replace(", en %", ""));
    const como = { sorteo: `Muestra probabilística, con selección aleatoria en todas las etapas: ${pide("etapas")}.`, cuotas: "Muestra no probabilística: en la última etapa la selección fue por cuotas o a criterio del encuestador.", voluntaria: "Muestra no probabilística, con participación voluntaria." }[x.seleccion];
    const tasa = x.seleccion === "voluntaria" ? "" : `, con una tasa de respuesta de ${Number.isNaN(t) ? "[tasa de respuesta]" : `${n(lectura(campos.t, x.t))} %`}`;
    return {
      cifras: [...(azar ? [{ r: "Margen de error", v: `±${puntos(e)}` }, { r: "Efecto de diseño", v: n(Number(d.toFixed(2))) }] : [{ r: "Margen de error", v: "No se informa" }]), { r: "Datos por completar", v: String(sin.length) }],
      avisos: [...(azar && e >= 50 ? ["El margen es tan amplio que el resultado no informa nada. Conviene revisar las entrevistas por punto y la correlación."] : []), ...(sin.length ? [`Por completar: ${sin.map((c) => c.toLowerCase()).join(", ")}.`] : [])],
      texto: `Encuesta encargada y financiada por ${pide("encargo")}. Población: ${pide("poblacion")}. Marco: ${pide("marco")}. ${como} Se completaron ${miles(Math.floor(k))} entrevistas (${pide("modo")}) en estas fechas: ${pide("fechas")}${tasa}. ${azar ? `Margen de error de ±${puntos(e)} puntos para porcentajes cercanos al 50 %, con 95 % de confianza y un efecto de diseño de ${n(Number(d.toFixed(2)))}.` : "No se informa un margen de error, porque no se conoce la probabilidad de selección de cada persona."} Los datos están ponderados por ${pide("pesos")}. Pregunta: "${pide("pregunta")}".`,
    };
  },
};
