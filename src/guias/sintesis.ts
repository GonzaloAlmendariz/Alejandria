import { lee } from "../comun/numeros";
import { falta, filasDe, fijoDe, uno, Z, type Modelo } from "./modelo";

/** Varios estudios en un solo número: promedio con pesos que cuentan el error de cada uno y la variación entre estudios. */
export const sintesis: Modelo = {
  campos: {
    u: { r: "Unidad del efecto", de: "puntos", texto: true },
    t: { r: "Estudios", de: "Estudio A|12|4\nEstudio B|5|2\nEstudio C|3|1\nEstudio D|9|3", tabla: { columnas: ["Estudio", "Efecto", "Error estándar"], salidas: ["Peso", "Margen"], fila: "estudio", teclado: "text" } },
  },
  hace: (_, x) => {
    const E = filasDe(x.t).map(([a = "", y = "", e = ""], i) => ({ a: a.trim() || `Estudio ${i + 1}`, y: lee(y.replace("−", "-")), e: lee(e) })), sin = E.find((f) => !Number.isFinite(f.y));
    if (sin) return `Falta el efecto de ${sin.a}.`;
    const mal = E.find((f) => !(f.e > 0));
    if (mal) return `Falta el error estándar de ${mal.a}. Debe ser mayor que cero.`;
    const suma = (v: number[]) => v.reduce((a, b) => a + b, 0), prom = (w: number[]) => suma(E.map((f, i) => w[i] * f.y)) / suma(w), k = E.length;
    const w = E.map((f) => 1 / f.e ** 2), fijo = prom(w), Q = suma(E.map((f, i) => w[i] * (f.y - fijo) ** 2)), tau2 = Math.max(0, (Q - (k - 1)) / (suma(w) - suma(w.map((v) => v * v)) / suma(w))), I = Q > 0 ? Math.max(0, (Q - (k - 1)) / Q) * 100 : 0;
    const v = E.map((f) => 1 / (f.e ** 2 + tau2)), m = prom(v), ee = 1 / Math.sqrt(suma(v)), de = m - Z * ee, a = m + Z * ee, max = Math.max(Math.abs(de), Math.abs(a), 1e-9) * 1.2, claro = de > 0 || a < 0, d = Math.max(Math.abs(m), ee) < 1 ? 2 : 1, f = (z: number) => fijoDe(z, d), u = falta(x.u, "unidad del efecto");
    return {
      cifras: [{ r: "Efecto promedio", v: f(m) }, { r: "Intervalo de 95 %", v: `${f(de)} a ${f(a)}` }, { r: "Variación entre estudios", v: f(Math.sqrt(tau2)) }, { r: "Parte que no es azar", v: `${Math.round(I)} %` }],
      intervalo: { valor: m, de, a, min: -max, max, marca: 0, dice: "Sin efecto" }, filas: E.map((g, i) => [`${Math.round((100 * v[i]) / suma(v))} %`, `±${f(Z * g.e)}`]), fichas: ["metaanalisis", "heterogeneidad", "sesgo-publicacion"],
      avisos: [...(k < 5 ? [`Con ${k} estudios, la variación entre ellos se estima con poca precisión y el intervalo puede ser más angosto de lo debido.`] : []), ...(I > 75 ? ["Los estudios difieren mucho. Conviene explicar por qué antes de informar el promedio."] : [])],
      texto: `Se juntaron ${k} estudios. El efecto promedio es de ${f(m)} ${u}, con un intervalo de 95 % de ${f(de)} a ${f(a)}. ${claro ? "El intervalo no incluye el cero." : "El intervalo incluye el cero: con estos estudios no se puede afirmar que haya efecto."} ${tau2 > 0 ? `Los estudios difieren entre sí más de lo que explica el azar (${uno(I)} % de la variación), y el efecto en un lugar nuevo puede quedar fuera de ese intervalo.` : "Las diferencias entre estudios no son mayores que las del azar."} [Cómo se buscaron los estudios y cuáles se dejaron fuera.]`,
    };
  },
};
