import path from "node:path";
import { expect, it } from "vitest";
import { creaBuscador, creaBuscaGuia, creaSentidos, formula } from "../src/buscador/buscar";
import { creaCalcula } from "../src/buscador/calcula";
import { CUENTAS } from "../src/comun/cuentas";
import { creaFiltro, filtraSimbolos, seccionDe, type Simbolo } from "../src/buscador/filtro";
import type { Resumen, Sentidos } from "../src/tipos";
// @ts-expect-error módulo de construcción sin tipos
import { COTIDIANAS, FORMAS, lohr as LOHR, resumen, SENTIDOS, todo } from "../scripts/contenido.mjs";
// @ts-expect-error módulo de construcción sin tipos
import { simbolos } from "../scripts/indice-simbolos.mjs";

const { fichas, guias } = todo(path.resolve(import.meta.dirname, "..")) as { fichas: Parameters<typeof resumen>[0][]; guias: Parameters<typeof creaBuscaGuia>[0] };
const resumidas = fichas.map(resumen) as Resumen[], completo = creaBuscador(resumidas), busca = (q: string) => completo(q).hallazgos.map((x) => x.id), escritas = new Set((fichas as unknown as { id: string }[]).map((f) => f.id));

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
  ["el programa funciono o ya eran mejores alumnos", ["sesgo-seleccion", "contrafactual"]], ["tengo antes y despues pero sin grupo de control", ["contrafactual", "did"]], ["experimento", ["sorteo"]], ["grupo de control", ["sorteo"]], ["colisionador", ["causas"]], ["por que variables controlo", ["causas", "malos"]], ["LATE", ["ofrecido"]], ["cumplidores", ["ofrecido"]], ["atricion", ["perdidos"]], ["validez externa", ["otro-lugar", "dos-sorteos"]], ["spillovers", ["derrames"]], ["etica", ["se-puede-sortear"]],
  ["valor p", ["valor-p"]], ["p-value", ["valor-p"]], ["pvalue", ["valor-p"]], ["mi resultado pudo salir por casualidad", ["valor-p"]], ["los intervalos se cruzan", ["lista-valores"]], ["wilson", ["lista-valores"]], ["teorema del limite central", ["limite-central"]], ["mis datos tienen que ser normales", ["limite-central"]], ["poder estadistico", ["poder"]], ["potencia", ["poder"]], ["error tipo 2", ["poder"]], ["falso positivo", ["poder"]], ["cuantos casos por grupo", ["tamano"]], ["cuantas encuestas por region", ["tamano", "cuanta-gente"]], ["MDE", ["emd"]], ["efecto minimo detectable", ["emd"]], ["no salio significativo", ["no-es-no"]], ["bonferroni", ["muchas"]], ["t de student", ["t-no-z"]], ["tengo pocos casos", ["t-no-z"]], ["bootstrap", ["boot-no", "replicas"]], ["chi cuadrado", ["ji"]], ["ji cuadrado", ["ji"]], ["maxima verosimilitud", ["verosimilitud", "maximo-curva"]], ["likelihood", ["verosimilitud"]],
  ["probabilidad de inclusion", ["inclusion"]], ["probabilidad de seleccion", ["inclusion"]], ["media ponderada", ["peso", "peso-idea"]], ["sobremuestra", ["peso"]], ["factor de elevacion", ["peso", "peso-idea"]], ["horvitz thompson", ["horvitz"]], ["estratificar", ["estratos"]], ["muestreo estratificado", ["estratos"]], ["neyman", ["reparto"]], ["afijacion", ["reparto"]], ["cuantas encuestas pongo en cada region", ["reparto", "tamano"]], ["kish", ["desiguales"]], ["muestra efectiva", ["desiguales", "deff", "tamano"]], ["muestreo sistematico", ["sistematico"]], ["una de cada diez casas", ["sistematico"]], ["gasto por persona", ["razon"]], ["estimador de razon", ["razon"]],
  ["edis", ["deff"]], ["deft", ["deff"]], ["efecto de diseño", ["deff"]], ["roh", ["icc"]], ["correlacion intraclase", ["icc"]], ["cuanto se parecen los vecinos", ["icc"]], ["cluster", ["conglomerados", "sortear-manzanas"]], ["upm", ["conglomerados", "ultimo"]], ["muestreo por conglomerados", ["conglomerados"]], ["cuantos alumnos por aula", ["cuantos-manzana"]], ["pps", ["dos-etapas"]], ["proporcional al tamaño", ["dos-etapas"]], ["bietapico", ["dos-etapas"]], ["autoponderada", ["dos-etapas"]], ["metodo del cubo", ["cubo"]], ["muestreo equilibrado", ["cubo"]], ["sortear comunidades", ["sortear-manzanas"]], ["cluster randomized", ["sortear-manzanas"]],
  ["conglomerado ultimo", ["ultimo"]], ["grados de libertad de mi encuesta", ["ultimo"]], ["jackknife", ["replicas"]], ["pesos replicados", ["replicas"]], ["brr", ["replicas"]], ["rao scott", ["rao-scott"]], ["svychisq", ["rao-scott"]], ["chi cuadrado aulas", ["rao-scott"]], ["filtrar solo mujeres", ["subgrupos"]], ["subpoblacion", ["subgrupos"]], ["coeficiente de variacion", ["publicable"]], ["referencial", ["publicable"]], ["ficha tecnica", ["ficha-tecnica"]],
  ["falta de respuesta", ["no-responde"]], ["tasa de respuesta", ["no-responde"]], ["gente que no contesta", ["no-responde", "segunda-visita"]], ["raking", ["calibracion"]], ["posestratificacion", ["calibracion"]], ["calibrar al censo", ["calibracion"]], ["muestreo indirecto", ["varias-aulas"]], ["alumno en varios cursos", ["varias-aulas"]], ["recortar pesos", ["recorte"]], ["trimming", ["recorte"]], ["volver a visitar", ["segunda-visita"]], ["callback", ["segunda-visita"]],
  ["error cuadratico medio", ["sesgo-varianza"]], ["mse", ["sesgo-varianza"]], ["error no muestral", ["error-total"]], ["error de cobertura", ["error-total"]], ["alfa de cronbach", ["fiabilidad"]], ["cronbach", ["fiabilidad"]], ["confiabilidad", ["fiabilidad"]], ["validez de constructo", ["validez"]], ["mi indice mide lo que digo", ["validez"]], ["efecto del encuestador", ["modo"]], ["encuesta telefonica", ["modo"]], ["pregunta sensible", ["sensible"]], ["experimento de lista", ["sensible"]], ["compra de votos", ["sensible"]],
  ["big data", ["mal-elegidos"]], ["encuesta en redes sociales", ["mal-elegidos"]], ["encuesta por internet", ["mal-elegidos", "modo"]], ["muestra no probabilistica", ["mal-elegidos", "cuotas"]], ["muestreo por cuotas", ["cuotas"]], ["panel en linea", ["combinar"]], ["registro administrativo", ["combinar"]], ["bola de nieve", ["referidos"]], ["rds", ["referidos"]], ["poblacion sin lista", ["referidos"]],
  ["minimos cuadrados", ["recta"]], ["regresion lineal", ["recta"]], ["variable de control", ["residuos"]], ["manteniendo constante", ["residuos"]], ["colinealidad", ["residuos"]], ["variable omitida", ["omitida"]], ["confounder", ["omitida"]], ["colisionador", ["malos"]], ["mediador", ["malos"]], ["interpretar coeficientes", ["coeficiente"]], ["heterocedasticidad", ["robusto"]], ["errores robustos", ["robusto"]], ["efectos heterogeneos", ["interaccion"]], ["elasticidad", ["log"]], ["logaritmo del ingreso", ["log"]],
  ["errores agrupados", ["agrupados"]], ["cluster", ["agrupados", "deff"]], ["factor de moulton", ["agrupados"]], ["regresion ponderada", ["pesos-regresion"]], ["svyglm", ["pesos-regresion"]], ["regresion logistica", ["si-no"]], ["odds ratio", ["si-no"]], ["efecto marginal", ["si-no"]], ["escala likert", ["likert"]], ["momios proporcionales", ["likert"]], ["efectos aleatorios", ["multinivel"]], ["ranking de escuelas", ["multinivel"]], ["leer una tabla de regresion", ["tabla"]], ["asteriscos", ["tabla", "valor-p"]], ["mapa de pobreza", ["areas"]], ["resultados por distrito", ["areas", "subgrupos"]],
  ["diferencias en diferencias", ["did"]], ["doble diferencia", ["did"]], ["efectos fijos", ["panel"]], ["datos de panel", ["panel"]], ["tendencias paralelas", ["paralelas"]], ["tendencias previas", ["paralelas", "eventos"]], ["event study", ["eventos"]], ["efectos dinamicos", ["eventos"]], ["entrada escalonada", ["prohibidas"]], ["twfe", ["prohibidas", "panel"]], ["callaway", ["prohibidas"]], ["control sintetico", ["sintetico"]], ["una politica en una sola region", ["sintetico"]], ["valor de quiebre", ["aguanta"]], ["analisis de sensibilidad", ["aguanta"]],
  ["que metodo uso", ["metodos"]], ["cuasiexperimento", ["metodos"]], ["regresion discontinua", ["rd"]], ["punto de corte", ["rd"]], ["ancho de banda", ["rd"]], ["fuzzy", ["filtraciones"]], ["variable instrumental", ["iv"]], ["2sls", ["iv"]], ["instrumento debil", ["debil"]], ["propensity score", ["emparejar"]], ["matching", ["emparejar"]], ["ipw", ["emparejar"]], ["mita", ["mita"]], ["correlacion espacial", ["mita"]],
  ["vector", ["dos-maneras"]], ["combinacion lineal", ["combinacion"]], ["span", ["combinacion"]], ["transformacion lineal", ["matriz"]], ["matriz identidad", ["producto", "matriz"]], ["multiplicar matrices", ["producto"]], ["transpuesta", ["producto"]], ["determinante", ["determinante"]], ["matriz singular", ["determinante", "inversa"]],
  ["producto punto", ["punto"]], ["ortogonal", ["perpendicular"]], ["ecuaciones normales", ["proyeccion"]], ["minimos cuadrados", ["proyeccion", "recta"]], ["por que sale na en r", ["rango"]], ["colinealidad", ["rango", "inversa"]], ["gauss", ["sistemas", "regresion-sombra"]], ["vif", ["inversa"]], ["matriz inversa", ["inversa"]], ["espacio nulo", ["nucleo"]], ["matriz de covarianzas", ["var-combinacion"]], ["error estandar de una diferencia", ["var-combinacion"]], ["gauss markov", ["regresion-sombra"]], ["leverage", ["regresion-sombra"]],
  ["pendiente", ["altura"]], ["derivada", ["derivada"]], ["regla de la cadena", ["reglas"]], ["rendimiento decreciente", ["siguiente"]], ["conviene duplicar la muestra", ["siguiente"]], ["condicion de primer orden", ["minimo"]], ["funcion de costo", ["optimo-manzana"]], ["manteniendo constante lo demas", ["parcial"]], ["descenso por gradiente", ["dos-mandos"]], ["curvas de nivel", ["gradiente"]], ["multiplicadores de lagrange", ["lagrange"]], ["precio sombra", ["lagrange"]], ["serie de taylor", ["taylor"]], ["metodo delta", ["delta"]], ["linealizacion", ["delta", "taylor"]], ["error estandar de una razon", ["delta"]],
  ["integral", ["pedacitos"]], ["area bajo la curva", ["pedacitos"]], ["teorema fundamental del calculo", ["pedacitos"]], ["funcion de densidad", ["altura-prob", "densidad"]], ["puede una densidad ser mayor que 1", ["altura-prob"]], ["distribucion uniforme", ["altura-prob"]], ["funcion acumulada", ["densidad"]], ["error estandar de la mediana", ["densidad"]], ["cuantil", ["densidad"]], ["gini", ["gini"]], ["desigualdad de ingresos", ["gini"]], ["curva de lorenz", ["gini"]], ["varianza de la uniforme", ["esperanza-cont"]], ["lognormal", ["cambio"]], ["distribucion conjunta", ["conjunta"]], ["marginal", ["conjunta", "siguiente"]],
  ["valores propios", ["propios"]], ["eigenvalue", ["propios"]], ["componentes principales", ["componentes"]], ["indice de riqueza", ["componentes"]], ["pca", ["componentes"]], ["teorema espectral", ["espectral"]], ["diagonalizar", ["espectral"]], ["rao scott por dentro", ["rao-dentro"]], ["valores singulares", ["svd"]], ["svd", ["svd"]],
  ["cadenas de markov", ["cadenas"]], ["mcmc", ["cadenas"]], ["previa informativa", ["elegir-previa"]], ["factor de bayes", ["factor-bayes"]], ["prueba ab bayesiana", ["comparar-bayes"]], ["predictiva posterior", ["predecir-bayes", "comprobar-modelo"]], ["brms", ["regresion-bayes", "cadenas"]],
  ["maxima verosimilitud", ["maximo-curva", "verosimilitud"]], ["no converge", ["maximo-curva"]], ["newton raphson", ["maximo-curva"]], ["informacion de fisher", ["curvatura"]], ["consistencia", ["buen-estimador"]], ["eficiencia", ["buen-estimador"]], ["cramer rao", ["cramer"]], ["prueba de wald", ["tres-pruebas"]], ["razon de verosimilitud", ["tres-pruebas", "verosimilitud"]], ["neyman pearson", ["np"]], ["demostracion del teorema central del limite", ["tcl-demo"]], ["bayes completo", ["conjugados"]], ["intervalo creible", ["conjugados"]], ["distribucion beta", ["beta-porcentajes", "conjugados"]],
  ["covariable", ["residuos"]], ["covariate", ["residuos"]], ["regresor", ["residuos"]], ["subcobertura", ["error-total"]], ["undercoverage", ["error-total"]], ["exactitud", ["sesgo-varianza"]], ["accuracy", ["sesgo-varianza"]],
  ["distribucion muestral", ["error-estandar"]], ["sampling distribution", ["error-estandar"]], ["estadistico muestral", ["poblacion"]], ["sampling frame", ["poblacion"]], ["unidad de muestreo", ["poblacion"]], ["sin reposicion", ["fpc"]], ["unidad secundaria de muestreo", ["dos-etapas"]], ["USM", ["dos-etapas"]], ["desgaste", ["perdidos"]], ["hipotesis nula", ["valor-p"]], ["muestra compleja", ["deff", "ultimo"]],
];
it.each(CONSULTAS.filter(([, ok]) => ok.some((x) => escritas.has(x))))("%s", (q, ok) => { const r = busca(q).slice(0, 3); expect(r.some((x) => ok.includes(x)), `salió ${r.join(", ")}`).toBe(true); });
// "Hormigón" no está; las demás palabras son muy comunes o no dicen nada. Se cuentan todos los hallazgos, no solo los tres primeros.
it.each([["hormigon", 1], ["clima en lima", 1], ["zzzz", 0]] as const)("no inventa resultados para %s", (q, tope) => { expect(busca(q).length).toBeLessThanOrEqual(tope); });

/** Con palabras de todos los días, sin el nombre del concepto. Salen de contenido/cotidianas.yml y de los títulos anteriores. */
it.each([
  ["nadie abrio la puerta", "no-responde"], ["las señoras mienten por vergüenza", "sensible"], ["una persona cuenta por varias", "peso-idea"], ["encuesta en facebook", "mal-elegidos"],
  ["r cuadrado", "proyeccion"], ["datos faltantes", "no-responde"], ["hipergeometrica", "fpc"], ["puntaje z", "limite-central"], ["media", "esperanza"],
  ["por que n-1", "n-1"], ["dos grupos, dos momentos", "did"], ["dibujar las causas", "causas"], ["serviria en otro lugar", "otro-lugar"], ["valor p, barajando ocho hogares", "valor-p"],
])("%s", (q, id) => expect(busca(q).slice(0, 3)).toContain(id));
it("cada línea de cotidianas.yml y formas.yml es de una ficha, con textos", () => {
  for (const [id, l] of [COTIDIANAS, FORMAS].flatMap((x) => Object.entries(x as Record<string, unknown>))) { expect(escritas.has(id), id).toBe(true); expect(Array.isArray(l) && l.length > 0 && l.every((x) => typeof x === "string" && x), id).toBe(true); }
});

it.each([
  ["s/√n", "error-estandar"], ["s / sqrt(n)", "error-estandar"], ["sqrt(p*(1-p)/n)", "cuanta-gente"], ["1+(b-1)ρ", "deff"], ["1 + (m-1) rho", "deff"], ["y barra", "error-estandar"], ["sigma cuadrado", "varianzas"], ["(X'X)^-1 X'y", "proyeccion"], ["N/n", "peso-idea"],
])("la fórmula %s", (q, id) => expect(busca(q).slice(0, 3)).toContain(id));
it("una fórmula es la misma se escriba como se escriba", () => { expect(formula("s/\\sqrt{n}")).toBe(formula("s / √(n)")); expect(formula("\\sigma^2")).toBe("σ²"); expect(formula("media")).toBe("media"); });
it("dice por qué salió cada resultado", () => {
  const motivo = (q: string, id: string, c = completo) => c(q).hallazgos.find((x) => x.id === id)?.motivo;
  expect(motivo("factor de expansion", "peso-idea")).toBe("También se llama factor de expansión"); expect(motivo("svyratio", "razon")).toBe("Usa svyratio en su código de R"); expect(motivo("s/√n", "error-estandar")).toBe("Usa esta fórmula");
  expect(motivo("error estandar", "error-estandar")).toBe(""); expect(motivo("cuantos alumnos por aula", "cuantos-manzana")).toMatch(/^Responde: ¿Cuántos alumnos/);
  const propio = creaBuscador(resumidas, { deff: "El caso del zapallo que vimos en la reunión con el cliente de siempre en Lima" }, { icc: ["cosa rara de aulas"] });
  expect(motivo("zapallo", "deff", propio)).toBe('En tus notas: "El caso del zapallo que vimos en la reunión con…"'); expect(propio("cosa rara de aulas").hallazgos[0].id).toBe("icc");
});
it.each(["fisica nuclear", "redes neuronales", "blockchain ethereum"])("avisa que %s no tiene ficha", (q) => expect(completo(q).firme).toBe(false));
it.each(["error estandar", "varianza", "s²", "svymean", "nadie abrio"])("no avisa de más con %s", (q) => expect(completo(q).firme).toBe(true));
it("los significados son de dos a cuatro, de fichas que existen, y se piden por palabra o por símbolo", () => {
  for (const { palabras, sentidos } of SENTIDOS as Sentidos[]) { expect(sentidos.length, palabras[0]).toBeGreaterThan(1); expect(sentidos.length, palabras[0]).toBeLessThan(5); for (const x of sentidos) expect(escritas.has(x.ficha), x.ficha).toBe(true); }
  const s = creaSentidos(SENTIDOS as Sentidos[]); expect(s("Media")).toHaveLength(4); expect(s("beta")).toEqual(s("β")); expect(s("media ponderada")).toEqual([]);
});
it("la guía sale con una tarea y no con el nombre de una ficha", () => {
  const guia = creaBuscaGuia(guias), arriba = (q: string) => { const g = guia(q)?.id; return g && !completo(q).comienza ? g : undefined; };
  expect(arriba("cuantos alumnos entrevisto por aula")).toBe("alumnos-aula"); expect(arriba("que metodo de evaluacion uso")).toBe("funciono");
  for (const f of resumidas) for (let i = 2; i <= f.titulo.length; i += 1) expect(arriba(f.titulo.slice(0, i)), f.titulo.slice(0, i)).toBeUndefined();
}, 20000); // Busca el comienzo de todos los títulos: tarda más con cada ficha nueva.

const calcula = creaCalcula(resumidas, CUENTAS);
it.each([
  ["deff 1200 20 0.10", "deff", { n: "1200", b: "20", r: "0.10" }, []], ["efecto de diseño: icc 0.05 con 1,200 entrevistas y 12 por manzana", "deff", { n: "1,200", b: "12", r: "0.05" }, []],
  ["margen 3 puntos población 1200", "cuanta-gente", { e: "3", N: "1200", p: "50", c: "95" }, ["p", "c"]], ["margen de error 5 % al 99 %", "cuanta-gente", { e: "5", c: "99" }, ["p"]], ["margen de error 3", "cuanta-gente", { e: "3" }, ["p", "c"]],
  ["intervalo 14.2 error 0.458", "intervalo", { m: "14.2", e: "0.458" }, ["c"]], ["error estándar, desviación 9, muestra 100", "error-estandar", { s: "9", n: "100", N: "" }, []], ["fpc 150 1200", "fpc", { n: "150", N: "1200" }, []], ["conglomerado último 18 25 21 30 26", "ultimo", { z: "18 25 21 30 26" }, []],
] as const)("calcula %s", (q, cual, x, ejemplos) => { const r = calcula(q); expect(r?.cual).toBe(cual); expect(r?.x).toMatchObject(x); expect(r?.ejemplos).toEqual(ejemplos); expect(r?.dudas).toEqual([]); });
it("si no se sabe de qué es un número, lo pregunta y no llena nada con él", () => { for (const q of ["margen con 1200", "fpc 150"]) { const r = calcula(q)!; expect(r.dudas).toHaveLength(1); expect(Object.values(r.x).join("")).toBe(""); } });
it("una búsqueda con números que no es una cuenta sigue siendo una búsqueda", () => {
  for (const q of ["385", "1.96", "error tipo 2", "chi cuadrado 2x2", "intervalo entre encuestas 2024 y 2025", "intervalo de 95 %", "margen de error para 600 encuestas", "s²", "n-1"]) expect(calcula(q), q).toBeNull();
  const activan = [...resumidas.flatMap((f) => [f.titulo, f.en, ...f.alias, ...f.preguntas, ...f.cotidianas, ...f.formas, ...f.simbolos]), ...guias.flatMap((g) => [g.titulo, ...g.preguntas])].filter(calcula);
  expect(activan.every((q) => /margen de \d+ puntos/.test(q)), activan.join()).toBe(true);
});
it("con el nombre y todos los números en orden, llena la calculadora de cualquier ficha", () => {
  for (const f of resumidas) { const m = CUENTAS[f.calculadora ?? ""]; if (!m || m.listas?.length) continue; const van = m.campos.filter(([, , v]) => v), r = calcula(`${f.titulo.replace(/\d+/g, "")} ${van.map(([, , v]) => v).join(" ")}`); if (r && !r.dudas.length && r.ficha === f.id) for (const [k, , v] of van) expect(r.x[k], `${f.id} ${k}`).toBe(v); }
  expect(resumidas.filter((f) => { const m = CUENTAS[f.calculadora ?? ""]; return m && !m.listas?.length && calcula(`${f.titulo} ${m.campos.map(([, , v]) => v).filter(Boolean).join(" ")}`)?.cual === f.calculadora; }).length).toBeGreaterThan(40);
});
it("el filtro del Índice deja la ficha buscada, con pocas fichas de más", () => {
  const filtra = creaFiltro(resumidas), cuantas: number[] = [];
  for (const [q, van] of CONSULTAS) {
    const firmes = filtra(q).map((x) => x.id), l = firmes.length ? firmes : busca(q).slice(0, 7);
    if (van.some((x) => busca(q).slice(0, 3).includes(x))) expect(l.some((x) => van.includes(x)), `${q}: ${l.join(", ")}`).toBe(true);
    cuantas.push(l.length);
  }
  expect(cuantas.sort((a, b) => a - b)[Math.floor(cuantas.length / 2)]).toBeLessThanOrEqual(2);
}), 20000); // Filtra todas las consultas: también tarda más con cada ficha nueva.
it("cada símbolo sale una vez, con sus significados", () => {
  const l = simbolos(fichas) as Simbolo[], de = (q: string) => filtraSimbolos(l, q);
  expect(new Set(l.map((x) => x.k)).size).toBe(l.length);
  for (const q of ["λ", "lambda"]) { const u = de(q)[0].usos.map((x) => x.ficha); expect(new Set(u).size).toBe(u.length); expect(u).toEqual(expect.arrayContaining(["calibracion", "combinar", "lagrange", "poisson", "propios"])); }
  expect(de("s²").length).toBeGreaterThan(0); expect(de("multiplicador")[0].usos.some((u) => /multiplicador/i.test(u.llano))).toBe(true); expect(l.some((x) => ["DAG", "RCT"].includes(x.k))).toBe(false);
});
it("una página de Lohr cae en su sección", () => {
  const l = Object.keys(LOHR.temas).map((k) => ({ clave: k, ...LOHR.secciones[k] }));
  expect(l.map((x) => x.clave)).toEqual(Object.keys(LOHR.secciones)); expect(l.map((x) => x.pagina)).toEqual(l.map((x) => x.pagina).sort((a, b) => a - b));
  expect(seccionDe(l, 87)?.clave).toBe("3.3"); expect(seccionDe(l, 88)?.clave).toBe("3.3"); expect(seccionDe(l, 3)).toBeUndefined();
});
