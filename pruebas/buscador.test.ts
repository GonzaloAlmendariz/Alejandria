import path from "node:path";
import { expect, it } from "vitest";
import { creaBuscador } from "../src/buscador/buscar";
import type { Resumen } from "../src/tipos";
// @ts-expect-error módulo de construcción sin tipos
import { resumen, todo } from "../scripts/contenido.mjs";

const { fichas } = todo(path.resolve(import.meta.dirname, "..")) as { fichas: Parameters<typeof resumen>[0][] };
const busca = creaBuscador(fichas.map(resumen) as Resumen[]), escritas = new Set((fichas as unknown as { id: string }[]).map((f) => f.id));

/** Cómo pregunta una persona, y qué ficha debe salir entre las tres primeras. */
const CONSULTAS: [string, string[]][] = [
  ["error estandar", ["error-estandar"]], ["standard error", ["error-estandar"]], ["SE", ["error-estandar"]], ["cuanto se puede equivocar mi promedio", ["error-estandar"]], ["error tipico", ["error-estandar"]],
  ["varianza", ["varianzas"]], ["variansa", ["varianzas"]], ["S²", ["varianzas"]], ["s2", ["varianzas"]], ["S", ["varianzas"]], ["desviacion tipica", ["varianzas"]], ["desviasion estandar", ["varianzas"]],
  ["por que n-1", ["n-1"]], ["grados de libertad", ["n-1"]], ["esperanza", ["esperanza"]], ["valor esperado", ["esperanza"]], ["E[X]", ["esperanza"]], ["insesgadez", ["esperanza"]],
  ["fpc", ["fpc"]], ["1 - n/N", ["fpc"]], ["finite population correction", ["fpc"]], ["mi poblacion es de solo 300 docentes", ["fpc"]], ["ya encueste a casi todos", ["fpc"]],
  ["intervalo", ["intervalo"]], ["que significa 95% de confianza", ["intervalo"]], ["IC", ["intervalo"]],
  ["cuantas personas tengo que entrevistar", ["cuanta-gente"]], ["que pongo como margen de error", ["cuanta-gente"]], ["sample size", ["cuanta-gente"]], ["n", ["cuanta-gente"]], ["385", ["cuanta-gente"]],
  ["factor de expansion", ["peso-idea", "peso"]], ["tengo que ponderar", ["peso-idea", "peso"]], ["correlacion", ["covarianza"]], ["covariance", ["covarianza"]], ["sumatoria", ["sumatorias"]], ["Σ", ["sumatorias"]], ["combinaciones", ["contar-muestras"]], ["muestra aleatoria simple", ["sorteado"]], ["parametro", ["poblacion"]],
  ["probabilidad condicional", ["condicional"]], ["bayez", ["condicional"]], ["P(A|B)", ["condicional"]], ["porcentaje por fila o columna", ["condicional"]], ["independientes", ["independencia"]], ["esperanza condicional", ["promedio-grupo"]], ["paradoja de simpson", ["promedio-grupo"]], ["varianza total", ["entre-dentro"]], ["anova", ["entre-dentro"]],
  ["el programa funciono o ya eran mejores alumnos", ["sesgo-seleccion", "contrafactual"]], ["tengo antes y despues pero sin grupo de control", ["contrafactual", "did"]], ["experimento", ["sorteo"]], ["grupo de control", ["sorteo"]], ["colisionador", ["causas"]], ["por que variables controlo", ["causas"]], ["LATE", ["ofrecido"]], ["cumplidores", ["ofrecido"]], ["atricion", ["perdidos"]], ["validez externa", ["otro-lugar", "dos-sorteos"]], ["spillovers", ["derrames"]], ["etica", ["se-puede-sortear"]],
  ["valor p", ["valor-p"]], ["p-value", ["valor-p"]], ["pvalue", ["valor-p"]], ["mi resultado pudo salir por casualidad", ["valor-p"]], ["los intervalos se cruzan", ["lista-valores"]], ["wilson", ["lista-valores"]], ["teorema del limite central", ["limite-central"]], ["mis datos tienen que ser normales", ["limite-central"]], ["poder estadistico", ["poder"]], ["potencia", ["poder"]], ["error tipo 2", ["poder"]], ["falso positivo", ["poder"]], ["cuantos casos por grupo", ["tamano"]], ["cuantas encuestas por region", ["tamano", "cuanta-gente"]], ["MDE", ["emd"]], ["efecto minimo detectable", ["emd"]], ["no salio significativo", ["no-es-no"]], ["bonferroni", ["muchas"]], ["t de student", ["t-no-z"]], ["tengo pocos casos", ["t-no-z"]], ["bootstrap", ["boot-no", "replicas"]], ["chi cuadrado", ["ji"]], ["ji cuadrado", ["ji"]], ["maxima verosimilitud", ["verosimilitud", "maximo-curva"]], ["likelihood", ["verosimilitud"]],
  ["probabilidad de inclusion", ["inclusion"]], ["probabilidad de seleccion", ["inclusion"]], ["media ponderada", ["peso", "peso-idea"]], ["sobremuestra", ["peso"]], ["factor de elevacion", ["peso", "peso-idea"]], ["horvitz thompson", ["horvitz"]], ["estratificar", ["estratos"]], ["muestreo estratificado", ["estratos"]], ["neyman", ["reparto"]], ["afijacion", ["reparto"]], ["cuantas encuestas pongo en cada region", ["reparto", "tamano"]], ["kish", ["desiguales"]], ["muestra efectiva", ["desiguales", "deff", "tamano"]], ["muestreo sistematico", ["sistematico"]], ["una de cada diez casas", ["sistematico"]], ["gasto por persona", ["razon"]], ["estimador de razon", ["razon"]],
];
it.each(CONSULTAS.filter(([, ok]) => ok.some((x) => escritas.has(x))))("%s", (q, ok) => { const r = busca(q).slice(0, 3); expect(r.some((x) => ok.includes(x)), `salió ${r.join(", ")}`).toBe(true); });
it.each(["cadenas de markov", "clima en lima", "zzzz"])("no inventa resultados para %s", (q) => { expect(busca(q).slice(0, 3).length).toBeLessThanOrEqual(1); });
