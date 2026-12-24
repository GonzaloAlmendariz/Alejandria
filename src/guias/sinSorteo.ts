import { n, uno, type Modelo } from "./modelo";

/** El valor de toda la población si quienes quedaron fuera opinan distinto en, a lo más, esa diferencia. */
export const sinSorteo: Modelo = {
  campos: {
    p: { r: "Resultado, en %", de: "55" },
    cubre: { r: "Población que pudo participar, en %", de: "60" },
    dif: { r: "Diferencia máxima con el resto, en puntos", de: "20" },
  },
  hace: ({ p, cubre, dif }) => {
    if (!(p >= 0 && p <= 100)) return "El resultado va de 0 a 100.";
    if (!(cubre > 0 && cubre <= 100)) return "La parte de la población que pudo participar va entre 0 y 100.";
    if (!(dif >= 0 && dif <= 100)) return "La diferencia va de 0 a 100 puntos.";
    const otros = 1 - cubre / 100, de = p + otros * (Math.max(0, p - dif) - p), a = p + otros * (Math.min(100, p + dif) - p), incluye = de < 50 && a > 50;
    return {
      cifras: [{ r: "Rango según el supuesto", v: `${uno(de)} a ${uno(a)}` }, { r: "Cambio máximo, en puntos", v: uno(Math.max(p - de, a - p)) }],
      intervalo: { valor: p, de, a, min: 0, max: 100, marca: 50, dice: "La mitad" },
      avisos: incluye ? ["El rango incluye la mitad. Con ese supuesto no se puede afirmar qué opina la mayoría."] : [],
      texto: `La muestra no es probabilística: las personas participaron por [forma de participación]. El ${n(p)} % describe a quienes respondieron y no lleva margen de error. Se estima que el ${n(cubre)} % de la población pudo participar, según [fuente]. Si el resto opinara distinto en hasta ${n(dif)} puntos, el valor de toda la población estaría entre ${uno(de)} % y ${uno(a)} %. Ese rango depende del supuesto y no es un intervalo de confianza.`,
    };
  },
};
