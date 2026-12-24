import { miles, n, puntos, Z, type Modelo } from "./modelo";

export const aulas: Modelo = {
  campos: {
    r: { r: "Correlación intraclase", de: "0.15" },
    n: { r: "Alumnos en total", de: "600" },
    b: { r: "Alumnos por aula", de: "10" },
    a: { r: "Costo por aula, S/", de: "60" },
    q: { r: "Costo por entrevista, S/", de: "5" },
  },
  hace: ({ r, n: total, b, a, q }) => {
    if (!(r >= 0 && r <= 1)) return "La correlación va de 0 a 1.";
    if (!(b >= 1 && total >= b)) return "Hace falta al menos un alumno por aula, y el total no puede ser menor.";
    if (!(a > 0 && q > 0)) return "Los costos deben ser mayores que cero.";
    const k = Math.ceil(total / b - 1e-9), d = 1 + (b - 1) * r, vale = total / d, optimo = r > 0 ? Math.max(1, Math.round(Math.sqrt((a / q) * ((1 - r) / r)))) : null;
    const m = 50 * Z * Math.sqrt(1 / vale);
    return {
      cifras: [{ r: "Aulas", v: miles(k) }, { r: "Alumnos equivalentes", v: miles(Math.round(vale)) }, { r: "Margen de error", v: `±${puntos(m)}` }, { r: "Alumnos por aula, óptimo", v: optimo === null ? "Todos" : miles(optimo) }, { r: "Costo de campo", v: `S/ ${miles(Math.round(k * a + total * q))}` }],
      avisos: [...(k < 30 ? [`Con ${k} ${k === 1 ? "aula" : "aulas"}, el margen calculado es poco confiable.`] : []), ...(optimo === null ? ["Con una correlación de 0, los alumnos de un aula no se parecen entre sí y conviene entrevistar a todos los de cada aula."] : [])],
      texto: `Se encuestará a ${miles(total)} alumnos en ${miles(k)} ${k === 1 ? "aula" : "aulas"}, ${n(b)} por aula. Con una correlación intraclase de ${n(r)}, tomada de [encuesta de origen], la muestra equivale a ${miles(Math.round(vale))} alumnos elegidos al azar y su margen de error es de ±${puntos(m)} puntos para porcentajes cercanos al 50 %, con 95 % de confianza.`,
    };
  },
};
