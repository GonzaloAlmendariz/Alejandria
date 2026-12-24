import type { Resumen } from "../tipos";
import { corta, llano, raiz, signo, VACIAS } from "./buscar";

/* El filtro del Índice. El buscador ordena y acepta parecidos; el filtro es estricto: deja solo las fichas donde están todas las palabras escritas. */

const partes = (s: string) => corta(s).filter((t) => !VACIAS.has(t)).map(raiz);
/** La última palabra puede estar a medio escribir. */
const estan = (busca: string[], en: string[]) => busca.every((t, i) => en.some((w) => (i === busca.length - 1 && t.length > 2 ? w.startsWith(t) : w === t)));

/** Si todas las palabras escritas están en alguno de los textos. Para guías, historias y secciones de Lohr. */
export function creaCoincide(q: string) {
  const k = partes(q), l = llano(q.trim());
  return (...textos: string[]) => textos.some((t) => (k.length > 0 && estan(k, partes(t))) || (l.length > 1 && llano(t).includes(l)));
}

export type Filtrada = { id: string; /** Por qué salió, si el título no lo dice. */ motivo: string };

/** Primero las que coinciden por símbolo o por título, después por otro nombre y al final por una pregunta. */
export function creaFiltro(fichas: Resumen[]) {
  const l = fichas.map((f) => ({ f, textos: [["", f.titulo], [`En inglés: ${f.en}`, f.en], ...f.alias.map((a) => [`También se llama ${a}`, a]), ...f.preguntas.map((p) => [`Responde: ${p}`, p])].map(([motivo, t]) => ({ motivo, k: partes(t) })), nombres: 2 + f.alias.length }));
  return (q: string): Filtrada[] => {
    const k = partes(q), s = signo(q), r: (Filtrada & { orden: number })[] = [];
    if (!q.trim()) return [];
    for (const { f, textos, nombres } of l) {
      if (f.simbolos.some((x) => signo(x) === s)) { r.push({ id: f.id, motivo: "Usa este símbolo", orden: 0 }); continue; }
      const i = k.length ? textos.findIndex((x) => estan(k, x.k)) : -1;
      if (i >= 0) r.push({ id: f.id, motivo: textos[i].motivo, orden: i === 0 ? 0 : i < nombres ? 1 : 2 });
    }
    return r.sort((a, b) => a.orden - b.orden).map(({ id, motivo }) => ({ id, motivo }));
  };
}

export type Simbolo = { k: string; html: string; usos: { ficha: string; dice: string; llano: string }[]; letra: string; corto: boolean };
/** Por el símbolo mismo si se escribió uno; si no, por las palabras de su significado. */
export function filtraSimbolos(simbolos: Simbolo[], q: string) {
  const g = signo(q).normalize("NFKC").normalize("NFD"), propio = (s: Simbolo) => signo(s.k).normalize("NFKC").normalize("NFD");
  if (g && (g.length <= 4 || /[^a-z\s]/i.test(g))) {
    const iguales = simbolos.filter((s) => propio(s) === g), empiezan = g.length < 3 ? simbolos.filter((s) => propio(s) !== g && propio(s).startsWith(g) && !s.k.includes("=")) : [];
    if (iguales.length + empiezan.length) return [...iguales, ...empiezan];
  }
  const coincide = creaCoincide(q);
  return simbolos.filter((s) => s.usos.some((u) => coincide(u.llano)));
}

/** La sección donde cae una página: la última registrada que empieza en ella o antes. */
export const seccionDe = <T extends { pagina: number }>(secciones: T[], pagina: number) => secciones.findLast((x) => x.pagina <= pagina);
