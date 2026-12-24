// Qué letras de cada ficha completa no tienen renglón en Notación. Solo avisa: la explicación la escribe una persona.
// Uso: node scripts/simbolos.mjs [id…]   (sin ids, todas las fichas completas, de la que más necesita a la que menos)
import path from "node:path";
import { todo } from "./contenido.mjs";

const GENERALES = new Set(["E", "V", "P", "i", "j", "e", "π", "d", "Cov", "Σ"]);
const INDICE = /^[ijkghst0-9,+\-−′]*$/;

/** Árbol mínimo de un MathML de KaTeX, que siempre viene bien formado. */
function arbol(xml) {
  const raiz = { t: "raiz", h: [], x: "" }, pila = [raiz];
  for (const [, cierra, t, sola, suelto] of xml.matchAll(/<(\/?)([a-z]+)[^>]*?(\/?)>|([^<]+)/g)) {
    const arriba = pila.at(-1);
    if (suelto !== undefined) arriba.x += suelto;
    else if (cierra) pila.pop();
    else { const n = { t, h: [], x: "" }; arriba.h.push(n); if (!sola) pila.push(n); }
  }
  return raiz;
}
const llano = (n) => (n.x + n.h.map(llano).join("")).replace(/[\s\u2061-\u2064\u200b]/g, "");
const letra = (n) => n.t === "mi" && /^\p{L}$/u.test(llano(n));

/** Cada símbolo con su acento y su subíndice: "ŷ_i" es { base: "y^", sub: "i" }. */
function simbolos(n, van) {
  if (n.t === "annotation" || n.t === "mtext") return van;
  const [a, b] = n.h, una = (m) => { while (m && ["mrow", "mstyle", "mpadded"].includes(m.t) && m.h.length === 1) m = m.h[0]; return m; };
  if (["msub", "msubsup", "munder"].includes(n.t)) {
    const base = una(a), nombre = base && (letra(base) ? llano(base) : base.t === "mover" && letra(una(base.h[0]) ?? {}) ? llano(una(base.h[0])) + llano(base.h[1]) : null);
    if (nombre) { van.push({ base: nombre, sub: llano(b) }); if (n.t === "msubsup") simbolos(n.h[2], van); return van; }
  }
  if (n.t === "mover" && letra(una(a) ?? {})) { van.push({ base: llano(una(a)) + llano(b), sub: "" }); return van; }
  if (letra(n)) { van.push({ base: llano(n), sub: "" }); return van; }
  n.h.forEach((h) => simbolos(h, van));
  return van;
}
const deHtml = (html) => [...html.matchAll(/<math[\s\S]*?<\/math>/g)].flatMap(([m]) => simbolos(arbol(m), []));
const htmls = (x) => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.values(x).flatMap(htmls) : []);

export function faltan(f) {
  const nota = f.secciones.find((s) => s.tipo === "notacion"), dichos = [...(nota.filas ?? []), ...(nota.previas ?? [])].flatMap((r) => deHtml(r[0]));
  const exacto = new Set(dichos.map((s) => `${s.base}_${s.sub}`)), bases = new Set(dichos.filter((s) => INDICE.test(s.sub)).map((s) => s.base)), cuenta = new Map();
  const usa = [f.formula, ...f.secciones.filter((s) => !["problemas", "r"].includes(s.tipo)).flatMap(htmls)].flatMap(deHtml);
  for (const s of usa) {
    if (GENERALES.has(s.base) || exacto.has(`${s.base}_${s.sub}`) || (INDICE.test(s.sub) && bases.has(s.base))) continue;
    const k = s.sub ? `${s.base}_${s.sub}` : s.base;
    cuenta.set(k, (cuenta.get(k) ?? 0) + 1);
  }
  return { total: usa.length, sin: [...cuenta].filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]) };
}

if (process.argv[1] === import.meta.filename) {
  const ids = process.argv.slice(2), { fichas } = todo(path.resolve(import.meta.dirname, ".."));
  const van = fichas.filter((f) => f.completa && (!ids.length || ids.includes(f.id))).map((f) => [f, faltan(f)]).filter(([, r]) => r.sin.length);
  for (const [f, r] of van.sort((a, b) => b[1].sin.length - a[1].sin.length)) console.log(`${f.cap} ${f.id}: ${r.sin.map(([s, n]) => `${s} (${n})`).join(", ")}`);
}
