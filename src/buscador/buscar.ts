import MiniSearch from "minisearch";
import type { Resumen, Sentidos } from "../tipos";

export const llano = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
export const VACIAS = new Set("a al ante con como cual cuales cuando de del desde donde el ella en entre es esa ese eso esta este esto fue ha hay la las le les lo los me mi mis muy ni o para pero por porque pues que se ser si sin sobre solo son su sus te tengo tu tus un una uno y ya the of in for and to is an".split(" "));
export const raiz = (p: string) => {
  let t = p;
  if (t.length < 5 || /\d/.test(t)) return t;
  t = t.replace(/(aciones|acion)$/, "a").replace(/(iciones|icion|uciones|ucion)$/, "i").replace(/(siones|sion|ciones|cion)$/, "c").replace(/mente$/, "");
  if (t.length >= 5) t = t.replace(t.length > 5 ? /(es|s)$/ : /s$/, "");
  if (t.length >= 5) t = t.replace(/[aoe]$/, "");
  return t;
};
export const corta = (s: string) => llano(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const GRIEGAS: Record<string, string> = { sigma: "σ", mu: "μ", rho: "ρ", pi: "π", beta: "β", lambda: "λ", alfa: "α", alpha: "α", nabla: "∇", chi: "χ" };
/** Los símbolos distinguen S de s; "S2", "S^2" y "S²" son lo mismo. */
export const signo = (x: string) => {
  const s = x.trim().replace(/\\/g, "").replace(/\^\{?2\}?/g, "²").replace(/\^\{?[-−]1\}?/g, "⁻¹").replace(/[-−–]/g, "−").replace(/[\s{}]/g, "").replace(/^([sS])2$/, "$1²").replace(/chi/i, "χ");
  return GRIEGAS[s.toLowerCase()] ?? s.replace(/^(sigma|mu|rho|pi|beta|lambda|alpha)(?=[²_])/i, (_, g: string) => GRIEGAS[g.toLowerCase()]);
};

/** Una fórmula, como se la escriba: "s/sqrt(n)", "s / √n" y "\\sqrt" son lo mismo. */
const LETRAS: Record<string, string> = { ...GRIEGAS, theta: "θ", tau: "τ", gamma: "γ", delta: "δ" };
export const formula = (x: string) => {
  let s = x.normalize("NFC").replace(/\\/g, "")
    .replace(/\b([a-z]|theta|beta|pi)\s+(?:sombrero|gorro)\b/gi, "$1\u0302").replace(/\b([a-z])\s+(?:barra|raya)\b/gi, "$1\u0304").replace(/\s+(?:al\s+)?cuadrad[oa]\b/gi, "²")
    .replace(/\bra[ií]z\s*(?:cuadrada)?\s*(?:de)?\s*|sqrt/gi, "√").replace(/bar\{?(\w)\}?/g, "$1\u0304").replace(/hat\{?(\w)\}?/g, "$1\u0302");
  for (const [k, v] of Object.entries(LETRAS)) s = s.replace(new RegExp(`(?<![a-z])${k}(?![a-z])`, "gi"), v);
  return s.replace(/\*\*/g, "^").replace(/\^\{?2\}?/g, "²").replace(/\^\{?[-−]1\}?/g, "⁻¹").replace(/\^\{?T\}?/gi, "'").replace(/[−–]/g, "-").replace(/[*\u00b7×\s{}_]/g, "").replace(/\[/g, "(").replace(/\]/g, ")").replace(/√\((\w)\)/g, "√$1").replace(/1\.96/g, "z").normalize("NFC");
};

type Doc = { id: string; titulo: string; en: string; alias: string; simbolos: string; preguntas: string; respuesta: string; notas: string; cotidianas: string };

export type Hallazgo = { id: string; /** Por qué salió, si no se ve en el título. */ motivo: string };
/** `firme` es falso cuando ninguna ficha tiene más de la mitad de lo que se buscó: son resultados cercanos. */
export type Respuesta = { hallazgos: Hallazgo[]; firme: boolean; /** Lo escrito es el nombre o el símbolo de una ficha, o su comienzo. */ comienza: boolean };
type Busca = (consulta: string) => Respuesta;
const TOKENS = { tokenize: corta, processTerm: (t: string) => (VACIAS.has(t) ? null : raiz(t)) };
export const clave = (s: string) => corta(s).filter((t) => !VACIAS.has(t)).map(raiz).join(" ");

/** El pedazo de una nota donde está lo que se buscó. */
function trozo(nota: string, palabras: string[]) {
  const partes = nota.trim().split(/\s+/), i = Math.max(0, partes.findIndex((x) => corta(x).some((y) => palabras.some((p) => raiz(y).startsWith(p))))), de = Math.max(0, i - 4), a = i + 7;
  return `${de ? "…" : ""}${partes.slice(de, a).join(" ")}${a < partes.length ? "…" : ""}`;
}

/** Arma el índice de a pocas fichas: quien lo llama decide cuándo seguir, para no trabar la pantalla. */
export function* armaBuscador(fichas: Resumen[], notas: Record<string, string> = {}, propios: Record<string, string[]> = {}): Generator<void, Busca> {
  const m = new MiniSearch<Doc>({ fields: ["titulo", "en", "alias", "simbolos", "preguntas", "respuesta", "notas", "cotidianas"], ...TOKENS });
  const nombres: { id: string; n: [string, string][]; dicho: string[]; propio: string[]; formas: string[]; preguntas: [string[], string][] }[] = [], por = new Map(fichas.map((f) => [f.id, f]));
  for (const [i, f] of fichas.entries()) {
    const suyos = propios[f.id] ?? [];
    m.add({ id: f.id, titulo: f.titulo, en: f.en, alias: [...f.alias, ...suyos].join(" ; "), simbolos: f.simbolos.join(" ; "), preguntas: f.preguntas.join(" ; "), respuesta: f.respuestaLlana, notas: notas[f.id] ?? "", cotidianas: f.cotidianas.join(" ; ") });
    nombres.push({ id: f.id, n: [f.titulo, f.en, ...f.en.split(","), ...f.alias].map((x) => [clave(x), x.trim()]), dicho: f.cotidianas.map(clave), propio: suyos.map(clave), formas: [...f.simbolos, ...f.formas].map(formula), preguntas: f.preguntas.map((x) => [clave(x).split(" "), x]) });
    if (i % 5 === 4) yield;
  }
  return (consulta) => {
    const q = consulta.trim(), porque = new Map<string, string>();
    if (!q) return { hallazgos: [], firme: true, comienza: false };
    const pon = (l: string[], motivo: (id: string) => string) => { for (const id of l) if (!porque.has(id)) porque.set(id, motivo(id)); return l; };
    const s = signo(q), k = clave(q), palabras = k ? k.split(" ") : [], n = palabras.length, fo = formula(q), baja = fo.toLowerCase(), fn = q.replace(/\(.*$/, "").trim();
    const nombre = (id: string, vale: (c: string) => boolean) => { const f = por.get(id)!, h = nombres.find((x) => x.id === id)!.n.filter(([c]) => vale(c)); return h.some(([, x]) => x === f.titulo || x === f.en) || !h.length ? "" : `${h[0][0] === k ? "También se llama" : "Incluye"} ${h[0][1]}`; };
    if (k) pon(nombres.filter((x) => x.propio.includes(k)).map((x) => x.id), () => "Ficha que asignaste a esta búsqueda");
    // Muchas fichas usan "n": primero las que lo tienen como símbolo principal y, entre ellas, la del capítulo más temprano.
    const lugar = (f: (typeof fichas)[number]) => f.simbolos.findIndex((x) => signo(x) === s);
    const exactos = pon(fichas.filter((f) => lugar(f) >= 0).sort((a, b) => lugar(a) - lugar(b) || a.cap - b.cap).map((f) => f.id), () => "Usa este símbolo");
    if (k) pon(nombres.filter((x) => x.n.some(([c]) => c === k)).map((x) => x.id), (id) => nombre(id, (c) => c === k));
    // Primero la que coincide también en mayúsculas: N/n es el peso y n/N, la fracción de muestreo.
    const usa = (id: string) => (por.get(id)!.simbolos.some((x) => formula(x).toLowerCase() === baja) ? "Usa este símbolo" : "Usa esta fórmula");
    if (fo) for (const vale of [(x: string) => x === fo, (x: string) => x.toLowerCase() === baja]) pon(nombres.filter((x) => x.formas.some(vale)).map((x) => x.id), usa);
    const exacta = porque.size > 0;
    if (!exactos.length && s.length <= 6) pon(fichas.filter((f) => f.simbolos.some((x) => signo(x).toLowerCase() === s.toLowerCase())).map((f) => f.id), () => "Usa este símbolo");
    const enR = fn.length > 1 ? fichas.map((f) => ({ id: f.id, i: f.funciones.findIndex((x) => x.toLowerCase() === fn.toLowerCase()) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i) : [];
    pon(enR.map((x) => x.id), (id) => `Usa ${por.get(id)!.funciones.find((x) => x.toLowerCase() === fn.toLowerCase())} en su código de R`);
    // "media ponderada" antes que "mediador": primero lo que sigue con otra palabra.
    const empieza = k.length >= 2 ? [`${k} `, k].flatMap((ini) => pon(nombres.filter((x) => x.n.some(([c]) => c.startsWith(ini))).map((x) => x.id), (id) => nombre(id, (c) => c.startsWith(ini)))) : [];
    if (k) pon(nombres.filter((x) => x.dicho.includes(k)).map((x) => x.id), () => "");
    const directos = porque.size;
    const texto = n ? m.search(q, { boost: { titulo: 6, en: 4, alias: 4, preguntas: 3, simbolos: 2, cotidianas: 2, notas: 1.5, respuesta: 1 }, prefix: (t) => t.length >= 3, fuzzy: (t) => (t.length >= 5 ? 0.25 : false), weights: { fuzzy: 0.35, prefix: 0.6 }, combineWith: "OR" })
      .map((r) => { const c = new Set(r.queryTerms).size / n; return { id: r.id as string, c, p: r.score * c ** 1.5, en: r.match }; }).filter((r, _, l) => r.c >= (l.some((x) => x.c >= 0.5) ? 0.5 : 0.3)).sort((a, b) => b.p - a.p) : [];
    for (const r of texto) if (!porque.has(r.id)) {
      const campos = new Set(Object.values(r.en).flat()), hallados = Object.keys(r.en);
      const responde = n > 1 ? nombres.find((x) => x.id === r.id)!.preguntas.find(([c]) => palabras.every((p) => c.some((y) => y.startsWith(p)))) : undefined;
      porque.set(r.id, campos.size === 1 && campos.has("notas") ? `En tus notas: "${trozo(notas[r.id], hallados)}"` : responde ? `Responde: ${responde[1]}` : "");
    }
    return { hallazgos: [...porque].map(([id, motivo]) => ({ id, motivo })), firme: directos > 0 || (texto.length > 0 && Math.max(...texto.map((r) => r.c)) > 0.5), comienza: exacta || empieza.length > 0 || fichas.some((f) => llano(f.titulo).startsWith(llano(q))) };
  };
}

/** El buscador completo, de una vez. */
export function creaBuscador(...con: Parameters<typeof armaBuscador>): Busca {
  const g = armaBuscador(...con);
  for (;;) { const r = g.next(); if (r.done) return r.value; }
}

/** La guía que responde a una tarea, con la pregunta que más se le parece. */
export function creaBuscaGuia(guias: { id: string; titulo: string; preguntas: string[] }[]) {
  const m = new MiniSearch<{ id: string; titulo: string; preguntas: string }>({ fields: ["titulo", "preguntas"], ...TOKENS });
  for (const g of guias) m.add({ id: g.id, titulo: g.titulo, preguntas: g.preguntas.join(" ; ") });
  return (consulta: string) => {
    const palabras = clave(consulta).split(" ").filter(Boolean), n = palabras.length;
    if (n < 2) return null;
    const r = m.search(consulta, { prefix: (t) => t.length >= 4, fuzzy: (t) => (t.length >= 5 ? 0.2 : false), combineWith: "OR" }).map((x) => ({ id: x.id as string, c: new Set(x.queryTerms).size / n, p: x.score })).filter((x) => x.c >= 0.6).sort((a, b) => b.c - a.c || b.p - a.p)[0];
    if (!r) return null;
    const cuantas = (x: string) => palabras.filter((p) => clave(x).split(" ").includes(p)).length;
    return { id: r.id, pregunta: [...guias.find((g) => g.id === r.id)!.preguntas].sort((a, b) => cuantas(b) - cuantas(a))[0] };
  };
}

/** Los significados de una palabra o un símbolo que nombra varias cosas. */
export const creaSentidos = (lista: Sentidos[]) => {
  const de = new Map(lista.flatMap((x) => x.palabras.map((p) => [llano(p), x.sentidos] as const)));
  return (q: string) => de.get(llano(q.trim())) ?? de.get(formula(q).toLowerCase()) ?? [];
};
