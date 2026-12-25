import type { Campo, Datos, Modelo } from "./modelo";

const op = (r: string, de: string, ...o: [string, string][]): Campo => ({ r, de, opciones: o.map(([v, r]) => ({ v, r })) });
const NO: [string, string] = ["calla", "No lo dice"];
/** Qué se revisa, en el orden en que un informe puede fallar. */
const campos: Record<string, Campo> = {
  grupo: op("Comparación", "voluntario", ["sorteo", "Con un grupo elegido por sorteo"], ["metodo", "Con un corte, otro lugar o el cambio de otro grupo"], ["voluntario", "Con quienes no quisieron o no pudieron entrar"], ["antes", "Con los mismos, antes y después"], NO),
  perdida: op("Personas sin medición final", "calla", ["poca", "Menos de 10 %"], ["pareja", "Más, y parecida en los dos grupos"], ["distinta", "Más, y distinta en cada grupo"], NO),
  margen: op("Margen de cada resultado", "no", ["si", "Lo informa"], ["no", "Solo dice si es significativo, o nada"]),
  unidad: op("Unidad de asignación y de análisis", "bien", ["persona", "Se asignaron personas"], ["bien", "Se asignaron grupos y el error lo toma en cuenta"], ["mal", "Se asignaron grupos y se analizan personas sueltas"], NO),
  plan: op("Resultados analizados", "antes", ["antes", "Definidos antes, y se muestran todos"], ["despues", "Se eligieron después o faltan algunos"], NO),
  tamano: op("Presentación del efecto", "si", ["si", "En la unidad original y con el punto de partida"], ["no", "Solo un porcentaje de mejora o una desviación"]),
  alcance: op("Conclusión", "todos", ["medido", "Vale para la población que se estudió"], ["todos", "Se extiende a otros lugares o a todo el país"]),
};
type Falla = { r: string; t: string; pide: string; f: string; grave?: true };
const FALLAS: Record<string, Record<string, Falla>> = {
  grupo: {
    voluntario: { r: "Comparación con quienes no entraron", t: "Quien decide entrar suele ser distinto desde antes. Parte de la diferencia puede venir de ahí.", pide: "una tabla que compare a los dos grupos antes del programa y el método usado para ajustar las diferencias", f: "sesgo-seleccion", grave: true },
    antes: { r: "Antes y después sin otro grupo", t: "Todo lo demás que cambió en ese tiempo queda sumado al programa.", pide: "datos de un grupo parecido sin el programa en las mismas fechas, o varios años previos", f: "contrafactual", grave: true },
    calla: { r: "Comparación sin explicar", t: "Sin saber contra quién se compara no se puede interpretar ninguna cifra de efecto.", pide: "cómo se eligió a los participantes y contra quién se los compara", f: "metodos", grave: true },
  },
  perdida: {
    pareja: { r: "Pérdida de personas", t: "Aunque sea parecida en los dos grupos, pueden haberse ido personas distintas.", pide: "las características iniciales de quienes se fueron, por grupo", f: "perdidos" },
    distinta: { r: "Pérdida distinta en cada grupo", t: "Los que quedaron ya no son comparables, aunque al inicio lo fueran.", pide: "el resultado con cotas para quienes faltan", f: "cotas-lee", grave: true },
    calla: { r: "Pérdida sin informar", t: "No se sabe cuántas personas faltan al final ni de qué grupo.", pide: "cuántas personas empezaron y cuántas se midieron al final, por grupo", f: "perdidos" },
  },
  margen: { no: { r: "Resultados sin margen", t: "Significativo no dice cuánto. No significativo no quiere decir que no haya efecto.", pide: "el intervalo de 95 % de cada resultado principal", f: "intervalo" } },
  unidad: {
    mal: { r: "Error calculado con la unidad equivocada", t: "Si se asignaron colegios y se cuentan alumnos, el margen sale demasiado angosto.", pide: "los errores agrupados por la unidad que se asignó y cuántas unidades hubo", f: "agrupados" },
    calla: { r: "Unidad de asignación sin informar", t: "No se sabe si se asignaron personas o grupos, y de eso depende el margen.", pide: "qué se asignó, cuántas unidades hubo y cómo se calculó el error", f: "agrupados" },
  },
  plan: {
    despues: { r: "Resultados elegidos después", t: "Entre muchos resultados, alguno sale bien por azar.", pide: "la lista completa de resultados medidos, con el efecto de cada uno", f: "muchas" },
    calla: { r: "Lista de resultados sin informar", t: "No se sabe si se midieron otros que no se muestran.", pide: "el plan de análisis o el cuestionario, para ver qué más se midió", f: "plan-analisis" },
  },
  tamano: { no: { r: "Tamaño del efecto difícil de juzgar", t: "Una mejora de 50 % puede ser pasar de 2 a 3 de cada 100.", pide: "el valor sin programa y la diferencia en la unidad original", f: "presentar-efecto" } },
  alcance: { todos: { r: "Conclusión más amplia que los datos", t: "El efecto se midió en un lugar y una población. En otros puede ser distinto.", pide: "a quiénes representa la muestra y por qué se espera lo mismo en otros lugares", f: "otro-lugar" } },
};
/** Lo que conviene pedir, primero lo que impide atribuir el resultado. */
const fallas = (x: Datos) => Object.keys(campos).flatMap((k) => FALLAS[k][x[k]] ?? []).sort((a, b) => Number(!!b.grave) - Number(!!a.grave));

export const informe: Modelo = {
  campos,
  hace: (_, x) => {
    const F = fallas(x), graves = F.filter((f) => f.grave).length;
    const titulo = graves ? "No permite atribuir el resultado al programa" : F.length ? "Se puede usar con reservas" : "Sin observaciones en lo revisado";
    return {
      titulo, cifras: [{ r: "Observaciones", v: String(F.length) }], fichas: [...new Set(F.length ? F.map((f) => f.f) : ["revisar-evaluacion"])],
      partes: F.length ? F.map((f) => ({ r: f.r, t: f.t })) : [{ r: "Lo que falta mirar", t: "Que el informe esté bien hecho no quiere decir que el programa convenga. Falta comparar el efecto con su costo." }],
      texto: F.length ? `${graves ? "Con la información del informe no se puede atribuir el resultado al programa." : "El resultado se puede usar con reservas."} Se recomienda pedir a los autores: ${F.map((f, i) => `${i + 1}) ${f.pide}`).join(", ")}.` : "En los siete aspectos revisados el informe no tiene observaciones. La revisión se hizo sobre el informe y no sobre la base de datos.",
    };
  },
};
