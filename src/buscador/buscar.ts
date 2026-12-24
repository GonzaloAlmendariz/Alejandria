import MiniSearch from "minisearch";
import type { Resumen } from "../tipos";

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

type Doc = { id: string; titulo: string; en: string; alias: string; simbolos: string; preguntas: string; respuesta: string; notas: string; cotidianas: string };

type Busca = (consulta: string) => string[];
/** Arma el índice de a pocas fichas: quien lo llama decide cuándo seguir, para no trabar la pantalla. */
export function* armaBuscador(fichas: Resumen[], notas: Record<string, string> = {}, propios: Record<string, string[]> = {}): Generator<void, Busca> {
  const m = new MiniSearch<Doc>({ fields: ["titulo", "en", "alias", "simbolos", "preguntas", "respuesta", "notas", "cotidianas"], tokenize: corta, processTerm: (t) => (VACIAS.has(t) ? null : raiz(t)) });
  const clave = (s: string) => corta(s).filter((t) => !VACIAS.has(t)).map(raiz).join(" "), nombres: { id: string; n: string[]; dicho: string[] }[] = [];
  for (const [i, f] of fichas.entries()) {
    m.add({ id: f.id, titulo: f.titulo, en: f.en, alias: [...f.alias, ...(propios[f.id] ?? [])].join(" ; "), simbolos: f.simbolos.join(" ; "), preguntas: f.preguntas.join(" ; "), respuesta: f.respuestaLlana, notas: notas[f.id] ?? "", cotidianas: f.cotidianas.join(" ; ") });
    nombres.push({ id: f.id, n: [f.titulo, f.en, ...f.alias, ...(propios[f.id] ?? [])].map(clave), dicho: f.cotidianas.map(clave) });
    if (i % 5 === 4) yield;
  }
  return (consulta) => {
    const q = consulta.trim();
    if (!q) return [];
    const s = signo(q), k = clave(q), palabras = k ? k.split(" ") : [];
    const exactos = fichas.filter((f) => f.simbolos.some((x) => signo(x) === s)).map((f) => f.id);
    const flojos = exactos.length || s.length > 6 ? [] : fichas.filter((f) => f.simbolos.some((x) => signo(x).toLowerCase() === s.toLowerCase())).map((f) => f.id);
    const nombre = k ? nombres.filter((x) => x.n.includes(k)).map((x) => x.id) : [];
    const empieza = k.length >= 2 ? nombres.filter((x) => x.n.some((n) => n.startsWith(k))).map((x) => x.id) : [];
    const dicho = k ? nombres.filter((x) => x.dicho.includes(k)).map((x) => x.id) : [];
    const n = palabras.length;
    const texto = n ? m.search(q, { boost: { titulo: 6, en: 4, alias: 4, preguntas: 3, simbolos: 2, cotidianas: 2, notas: 1.5, respuesta: 1 }, prefix: (t) => t.length >= 3, fuzzy: (t) => (t.length >= 5 ? 0.25 : false), weights: { fuzzy: 0.35, prefix: 0.6 }, combineWith: "OR" })
      .map((r) => { const c = new Set(r.queryTerms).size / n; return { id: r.id as string, c, p: r.score * c ** 1.5 }; }).filter((r, _, l) => r.c >= (l.some((x) => x.c >= 0.5) ? 0.5 : 0.3)).sort((a, b) => b.p - a.p).map((r) => r.id) : [];
    return [...new Set([...exactos, ...nombre, ...flojos, ...empieza, ...dicho, ...texto])];
  };
}

/** El buscador completo, de una vez. */
export function creaBuscador(...con: Parameters<typeof armaBuscador>): Busca {
  const g = armaBuscador(...con);
  for (;;) { const r = g.next(); if (r.done) return r.value; }
}
