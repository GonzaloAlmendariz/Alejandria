import { miles, uno, type Modelo } from "./modelo";

const casos = (x: number) => `${miles(x)} ${x === 1 ? "caso" : "casos"}`;
export const revision: Modelo = {
  campos: {
    recibidas: { r: "Entrevistas recibidas", de: "1024" },
    repetidas: { r: "Casos repetidos", de: "12" },
    fuera: { r: "Personas fuera de la población", de: "8" },
    incompletas: { r: "Entrevistas incompletas", de: "14" },
    plan: { r: "Entrevistas planificadas", de: "1000" },
  },
  hace: ({ recibidas: n, repetidas: a, fuera: b, incompletas: c, plan }) => {
    if ([n, a, b, c, plan].some((x) => x < 0 || !Number.isInteger(x))) return "Las cantidades deben ser números enteros, de 0 en adelante.";
    if (!(n > 0 && plan > 0)) return "Hace falta al menos una entrevista recibida y una planificada.";
    const quita = a + b + c, quedan = n - quita;
    if (quedan < 0) return "Se excluyen más casos de los que se recibieron. Un caso con dos problemas se cuenta una sola vez.";
    const motivos = [[a, "por estar repetidos"], [b, "por no pertenecer a la población"], [c, "por estar incompletos"]].filter(([x]) => (x as number) > 0).map(([x, t]) => `${miles(x as number)} ${t}`).join(", ").replace(/, ([^,]*)$/, " y $1");
    return {
      cifras: [{ r: "Casos válidos", v: miles(quedan) }, { r: "Casos excluidos", v: `${miles(quita)} (${uno((100 * quita) / n)} %)` }, { r: "Cumplimiento del plan", v: `${uno((100 * quedan) / plan)} %` }],
      avisos: quedan < plan ? [`Faltan ${miles(plan - quedan)} para llegar al plan. Conviene revisar en qué zonas.`] : [],
      texto: `Se recibieron ${miles(n)} entrevistas. ${quita ? `Se excluyeron ${casos(quita)} (${uno((100 * quita) / n)} %): ${motivos}.` : "No se excluyó ninguna."} La base final tiene ${casos(quedan)}, el ${uno((100 * quedan) / plan)} % de lo planificado.`,
    };
  },
};
