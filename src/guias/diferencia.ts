import { cuantil } from "../comun/numeros";
import { falta, miles, n, uno, valorP, Z, type Datos, type Modelo, type Resultado } from "./modelo";

/** Con 5 % de significancia y 80 % de poder. */
const PODER = Z + cuantil(0.8);
const sirven = (a: number, b: number) => a > 0 && a < 100 && b > 0 && b < 100;

/** La diferencia a - b, en puntos, con su intervalo y su valor p. */
function resta(d: number, s: number, dice: string): Pick<Resultado, "cifras" | "intervalo"> & { de: number; a: number; claro: boolean } {
  const de = d - Z * s, a = d + Z * s, max = Math.max(5, Math.abs(de), Math.abs(a)) * 1.15;
  return { de, a, claro: Math.abs(d) > Z * s, cifras: [{ r: "Diferencia", v: `${uno(d)}` }, { r: "Intervalo de 95 %", v: `${uno(de)} a ${uno(a)}` }, { r: "Valor p", v: valorP(d / s) }], intervalo: { valor: d, de, a, min: -max, max, marca: 0, dice } };
}
const pocos = (...g: [number, number, number][]) => (g.some(([p, k, f]) => (Math.min(p, 100 - p) / 100) * (k / f) < 10) ? ["Hay menos de 10 casos equivalentes en una de las categorías. El intervalo es aproximado."] : []);

export const dosGrupos: Modelo = {
  campos: {
    ga: { r: "Primer grupo", de: "Mujeres", texto: true },
    gb: { r: "Segundo grupo", de: "Hombres", texto: true },
    a: { r: "Primer grupo, en %", de: "48" },
    b: { r: "Segundo grupo, en %", de: "41" },
    na: { r: "Casos del primer grupo", de: "1000" },
    nb: { r: "Casos del segundo grupo", de: "1000" },
    f: { r: "Efecto de diseño", de: "1.6" },
    d: { r: "Diferencia mínima importante, en puntos", de: "5" },
  },
  hace: ({ a, b, na, nb, f, d }, x) => {
    if (!sirven(a, b)) return "Los porcentajes van entre 0 y 100.";
    if (!(na / f > 1 && nb / f > 1 && f > 0)) return "Hacen falta más casos por grupo, y el efecto de diseño debe ser mayor que cero.";
    if (!(d > 0 && d < 100)) return "La diferencia mínima va entre 0 y 100 puntos.";
    const s = Math.sqrt(f * ((a * (100 - a)) / na + (b * (100 - b)) / nb)), r = resta(a - b, s, "Sin diferencia"), m = (a + b) / 2, faltan = Math.ceil((2 * m * (100 - m) * PODER ** 2 * f) / d ** 2 - 1e-9), detecta = PODER * s;
    const A = falta(x.ga, "primer grupo"), B = falta(x.gb, "segundo grupo");
    return {
      cifras: [...r.cifras, { r: "Diferencia detectable", v: uno(detecta) }, { r: `Casos por grupo para detectar ${n(d)} puntos`, v: miles(faltan) }], intervalo: r.intervalo,
      avisos: [...pocos([a, na, f], [b, nb, f]), ...(detecta > d ? [`La muestra detecta con 80 % de poder diferencias de ${uno(detecta)} puntos o más. Una de ${n(d)} puede pasar inadvertida.`] : [])],
      texto: `${A}: ${n(a)} %. ${B}: ${n(b)} %. La diferencia es de ${uno(a - b)} puntos, con un intervalo de 95 % de ${uno(r.de)} a ${uno(r.a)}. ${r.claro ? "Es estadísticamente significativa." : `Con estos datos no se puede afirmar que los grupos sean distintos ni que sean iguales.`} El cálculo supone un efecto de diseño de ${n(f)} y muestras separadas.`,
    };
  },
};

const mismas = (x: Datos) => x.quienes === "mismas";
export const dosMediciones: Modelo = {
  campos: {
    quienes: { r: "Personas entrevistadas", de: "otras", opciones: [{ v: "otras", r: "Otras, elegidas de nuevo" }, { v: "mismas", r: "Las mismas" }] },
    a: { r: "Primera medición, en %", de: "48" },
    b: { r: "Segunda medición, en %", de: "44" },
    n: { r: "Entrevistas en la primera", de: "1000", ve: (x) => !mismas(x) },
    m: { r: "Entrevistas en la segunda", de: "1000", ve: (x) => !mismas(x) },
    k: { r: "Personas con las dos respuestas", de: "1000", ve: mismas },
    f: { r: "Efecto de diseño", de: "1" },
    r: { r: "Correlación entre las dos respuestas", de: "", opcional: true, nota: "Sin dato, se usa 0", ve: mismas },
  },
  hace: ({ a, b, n: na, m: nb, k, f, r: escrita }, x) => {
    if (!sirven(a, b)) return "Los porcentajes van entre 0 y 100.";
    const igual = mismas(x), va = a * (100 - a), vb = b * (100 - b), r = igual && !Number.isNaN(escrita) ? escrita : 0;
    if (!(f > 0 && (igual ? k / f > 1 : na / f > 1 && nb / f > 1))) return "Hacen falta más entrevistas, y el efecto de diseño debe ser mayor que cero.";
    // Dos respuestas de sí o no con porcentajes distintos no pueden coincidir en todas las personas.
    const p = a / 100, q = b / 100, raiz = Math.sqrt(p * (1 - p) * q * (1 - q)), tope = (Math.min(p, q) - p * q) / raiz, piso = (Math.max(0, p + q - 1) - p * q) / raiz;
    if (r > tope + 0.005 || r < piso - 0.005) return `Con ${n(a)} % y ${n(b)} %, la correlación va de ${n(Number(piso.toFixed(2)))} a ${n(Number(tope.toFixed(2)))}.`;
    const s = Math.sqrt(f * (igual ? (va + vb - 2 * r * Math.sqrt(va * vb)) / k : va / na + vb / nb));
    if (!(s > 1e-6)) return "Con esa correlación nadie cambió de respuesta y no hay margen que calcular.";
    const c = resta(b - a, s, "Sin cambio"), sin = igual && Number.isNaN(escrita);
    return {
      cifras: [{ r: "Cambio, en puntos", v: `${uno(b - a)} ± ${uno(Z * s)}` }, ...c.cifras.slice(1)], intervalo: c.intervalo,
      avisos: [...pocos([a, igual ? k : na, f], [b, igual ? k : nb, f]), ...(sin ? ["Sin la correlación se usa 0. Si es positiva, como suele ocurrir con las mismas personas, el margen verdadero es menor."] : [])],
      texto: `El resultado pasó de ${n(a)} % a ${n(b)} %, un cambio de ${uno(b - a)} puntos, con un intervalo de 95 % de ${uno(c.de)} a ${uno(c.a)}. ${c.claro ? "El cambio es estadísticamente significativo." : "Con estos datos no se puede afirmar que haya cambiado."} ${igual ? `Se entrevistó dos veces a las mismas ${miles(Math.round(k))} personas${sin ? "" : `, con una correlación de ${n(r)} entre sus respuestas`}.` : `Son dos muestras separadas, de ${miles(Math.round(na))} y ${miles(Math.round(nb))} entrevistas.`}`,
    };
  },
};
