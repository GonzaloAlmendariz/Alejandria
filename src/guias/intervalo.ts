import { falta, n, puntos, type Modelo } from "./modelo";

export const intervalo: Modelo = {
  campos: {
    p: { r: "Resultado, en %", de: "44" },
    e: { r: "Margen, en puntos", de: "3" },
    quienes: { r: "Personas", de: "personas", texto: true },
    que: { r: "Respuesta", de: "apoyan la medida", texto: true },
    v: { r: "Valor de comparación, en %", de: "50" },
  },
  hace: ({ p, e, v }, x) => {
    const de = p - e, a = p + e;
    if (!(p >= 0 && p <= 100 && v >= 0 && v <= 100)) return "El resultado y el valor de comparación van de 0 a 100.";
    if (!(e > 0)) return "El margen debe ser mayor que cero.";
    if (de < 0 || a > 100) return "El rango se sale de 0 a 100. Con porcentajes tan bajos o tan altos el margen no puede ser ese.";
    const valor = v === 50 ? "la mitad" : `${n(v)} %`, dudoso = de <= v && v <= a;
    return {
      cifras: [{ r: "Rango", v: `${puntos(de)} a ${puntos(a)}` }, { r: "Posición", v: dudoso ? `Incluye ${valor}` : a < v ? `Debajo de ${valor}` : `Encima de ${valor}` }],
      intervalo: { valor: p, de, a, min: Math.max(0, Math.min(de, v) - 8), max: Math.min(100, Math.max(a, v) + 8), marca: v, dice: v === 50 ? "La mitad" : `${n(v)} %` },
      texto: `Entre ${puntos(de)} y ${puntos(a)} de cada 100 ${falta(x.quienes, "personas")} ${falta(x.que, "respuesta")}. El rango existe porque entrevistamos a una parte y no a todos. De cada 100 encuestas hechas de esta manera, unas 95 dan un rango que contiene el valor real. ${dudoso ? `El rango incluye ${valor}, y con estos datos no se puede afirmar si el valor real está por encima o por debajo.` : `En cualquier punto de ese rango, el resultado ${a < v ? "no llega a" : "supera"} ${valor}.`}`,
    };
  },
};
