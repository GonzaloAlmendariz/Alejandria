import type { Resumen } from "../tipos";
import { clave, llano } from "./buscar";

/** Lo que se necesita saber de una calculadora para llenarla desde el buscador. */
export type Molde = { campos: [clave: string, rotulo: string, inicial: string][]; listas?: string[]; opcionales?: string[] };
/** `ejemplos` son los campos que no se escribieron y llevan el valor de la calculadora. `dudas`, los números que no se sabe de qué son. */
export type Calculo = { ficha: string; cual: string; x: Record<string, string>; ejemplos: string[]; dudas: string[] };

const NUM = String.raw`[-−]?(?:\d[\d.,']*\d|\d|\.\d+)`;
const con = (antes: string, despues = "") => new RegExp(`(?<![\\p{L}\\d.])${antes}(${NUM})${despues}`, "u");
const CONFIANZA = [con("(?:al|del?|confianza(?: del?)?)\\s+", "\\s*%(?:\\s+de confianza)?"), con("", "\\s*%\\s+de confianza"), con("confianza\\s+")];
const GENTE = "(?:entrevistas|encuestas|personas|casos)";
/** Las cuentas más usadas también se entienden con los datos en cualquier orden, si cada número va con su nombre. */
const CON_NOMBRE: { cual: string; pide: RegExp; no?: RegExp; datos: [campo: string, ...RegExp[]][]; suelto?: (n: number) => string | undefined }[] = [
  { cual: "deff", pide: /\b(deff|efecto de diseno|edis)\b/, datos: [
    ["r", con("(?:icc|rho|ρ|roh|correlacion(?: intraclase)?)\\s*(?:de |=)?\\s*")],
    ["b", con("", `\\s*(?:${GENTE}|casas|alumnos|hogares)?\\s*(?:por|en cada)\\s+(?:punto|manzana|aula|salon|grupo|conglomerado|upm|colegio)`)],
    ["n", con("", `\\s*${GENTE}`), con("(?:muestra|n)\\s*(?:de |=)?\\s*")]] },
  // El margen de una muestra ya hecha es otra cuenta: aquí se pide cuánta gente hace falta.
  { cual: "cuanta-gente", pide: /\bmargen\b/, no: new RegExp(`${NUM}\\s*(?:entrevistas|encuestas|casos)`), datos: [
    ["c", ...CONFIANZA], ["p", con("(?:proporcion|porcentaje)\\s*(?:de |del |=)?\\s*")],
    ["N", con("(?:poblacion|universo)\\s*(?:de |=)?\\s*"), con("", "\\s*(?:personas|hogares|alumnos|habitantes|docentes)")],
    ["e", con("", "\\s*(?:puntos|%)")]], suelto: (n) => (n > 0 && n <= 15 ? "e" : undefined) },
  { cual: "intervalo", pide: /\bintervalo\b/, datos: [["c", ...CONFIANZA], ["e", con("error(?: estandar)?\\s*(?:de |=)?\\s*")], ["m", con("intervalo(?: de confianza)?\\s*(?:de |para )?\\s*"), con("(?:media|promedio|estimacion)\\s*(?:de |=)?\\s*")]] },
  { cual: "error-estandar", pide: /\berror estandar\b/, datos: [["s", con("desviacion(?: estandar)?\\s*(?:de |=)?\\s*")], ["N", con("poblacion\\s*(?:de |=)?\\s*")], ["m", con("(?:media|promedio)\\s*(?:de |=)?\\s*")], ["n", con("(?:muestra|n)\\s*(?:de |=)?\\s*"), con("", `\\s*${GENTE}`)]] },
];

const numero = (x: string) => Number(x.replace("−", "-").replace(/,(?=\d{3}(?!\d))/g, "").replace(",", "."));

/** Lee una cuenta escrita en el buscador: el nombre de un concepto y sus números, en el orden de los campos o cada uno con su nombre.
 *  Devuelve null si no es una cuenta. Si un número no se sabe de qué es, no llena nada con él: lo devuelve en `dudas`. */
export function creaCalcula(fichas: Resumen[], moldes: Record<string, Molde>) {
  const de = new Map<string, Resumen>(), nombres = new Set<string>();
  for (const f of fichas) for (const n of [f.titulo, ...f.en.split(","), ...f.alias, ...f.simbolos]) { const k = clave(n); if (!k) continue; nombres.add(k); if (f.calculadora && moldes[f.calculadora] && !de.has(k)) de.set(k, f); }
  const porId = new Map(fichas.map((f) => [f.id, f]));
  const llena = (ficha: string, cual: string, dados: Record<string, string>, dudas: string[]): Calculo => {
    const m = moldes[cual], faltan = m.campos.filter(([k]) => !(k in dados)), ejemplos = dudas.length ? [] : faltan.filter(([k, , v]) => !m.opcionales?.includes(k) && v).map(([k]) => k);
    return { ficha, cual, x: { ...Object.fromEntries(m.campos.map(([k, , v]) => [k, ejemplos.includes(k) ? v : ""])), ...dados }, ejemplos, dudas };
  };
  return (consulta: string): Calculo | null => {
    const t = ` ${llano(consulta).replace(/[¿?!¡]/g, " ").replace(/([.,;:])(?=\s|$)/g, " ")} `, sueltos = [...t.matchAll(new RegExp(`(?<![\\p{L}\\d.])(${NUM})(\\s*%)?(?![\\p{L}\\d])`, "gu"))];
    if (!sueltos.length || nombres.has(clave(consulta))) return null;
    // El nombre primero y después solo números, en el orden de los campos.
    const corte = sueltos[0].index, nombre = clave(t.slice(0, corte)), soloNumeros = !/\p{L}/u.test(t.slice(corte)), f = nombre && soloNumeros ? de.get(nombre) : undefined, valores = sueltos.map((x) => x[0].replace(/\s/g, ""));
    if (f) {
      const m = moldes[f.calculadora!], todos = m.campos.map(([k]) => k), pide = todos.filter((k) => !m.opcionales?.includes(k));
      if (m.listas?.length === 1 && todos.length === 1) return llena(f.id, f.calculadora!, { [todos[0]]: valores.join(" ") }, []);
      const orden = m.listas?.length ? undefined : [todos, pide].find((l) => l.length === valores.length);
      if (orden) return llena(f.id, f.calculadora!, Object.fromEntries(orden.map((k, i) => [k, valores[i]])), []);
    }
    const c = CON_NOMBRE.find((x) => x.pide.test(t) && !x.no?.test(t));
    if (c && porId.has(c.cual)) {
      const dados: Record<string, string> = {};
      let resto = t;
      for (const [k, ...formas] of c.datos) for (const r of formas) { const h = resto.match(r); if (h && !(k in dados)) { dados[k] = h[1]; resto = resto.replace(h[0], " "); } }
      const quedan = [...resto.matchAll(new RegExp(`(?<![\\p{L}\\d.])(${NUM})(?![\\p{L}\\d])`, "gu"))].map((x) => x[1]), unico = quedan.length === 1 ? c.suelto?.(numero(quedan[0])) : undefined;
      if (unico && !(unico in dados)) return llena(c.cual, c.cual, { ...dados, [unico]: quedan[0] }, []);
      if (!quedan.length && Object.keys(dados).some((k) => k !== "c")) return llena(c.cual, c.cual, dados, []);
      // Solo se pregunta si lo demás son datos de esta cuenta: "intervalo entre encuestas 2024" es una búsqueda.
      if (quedan.length && !clave(resto.replace(c.pide, " ").replace(new RegExp(NUM, "g"), " ").replace(/\b(error|confianza|muestra|estandar)\b/g, " "))) return llena(c.cual, c.cual, dados, quedan);
    }
    const m = f && moldes[f.calculadora!];
    return f && m && !m.listas?.length && valores.length < m.campos.length ? llena(f.id, f.calculadora!, {}, valores) : null;
  };
}
