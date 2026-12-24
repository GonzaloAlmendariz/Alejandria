/* Lee los símbolos de una fórmula ya dibujada por KaTeX y los empareja con los renglones de Notación. No agrega contenido: si un símbolo no está ahí, no responde.
 * La clave junta la base, el subíndice y el exponente, así que la covarianza S con subíndice xy no toma el significado de S. */

export type Renglon = { simbolo: string; que: string; casas: string };

const limpia = (t: string) => t.replace(/[\u200b\s]/g, "");
const LETRA: [RegExp, string][] = [[/mathcal/, "cal:"], [/mathbf|boldsymbol/, "b:"], [/mathbb/, "bb:"]];
function fuente(e: Element) { const c = e.closest(".mathcal,.mathbf,.boldsymbol,.mathbb")?.className ?? ""; return LETRA.find(([r]) => r.test(c))?.[1] ?? ""; }

function texto(e: Element): string {
  let s = "";
  const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const t = limpia((w.currentNode as Text).data); if (t) s += fuente(w.currentNode.parentElement!) + t; }
  return s;
}

/** Una letra con raya, sombrero u otra marca encima. */
function acento(e: Element): string | null {
  const a = e.matches(".katex-accent") ? e : e.querySelector(":scope>.katex-accent"), base = a && [...a.querySelectorAll(".mord")].find((x) => !x.closest(".accent-body"));
  if (!a || !base) return null;
  const m = limpia(a.querySelector(".accent-body")?.textContent ?? "");
  const marca = a.querySelector("svg") || /[\^ˆ]/.test(m) ? "hat" : /[ˉ¯]/.test(m) ? "bar" : /[~˜]/.test(m) ? "til" : m || "hat";
  return `${marca}(${texto(base)})`;
}

/** Subíndice y exponente. KaTeX los apila: abajo primero. Con uno solo, la altura dice cuál es. */
function indices(ms: Element): [string, string] {
  const f = [...ms.querySelectorAll<HTMLElement>(":scope>.vlist-t>.vlist-r:first-child>.vlist>span")];
  if (!f.length) return ["", ""];
  if (f.length > 1) return [texto(f[0]), texto(f[f.length - 1])];
  return ms.querySelector(":scope>.vlist-t2") && parseFloat(f[0].style.top) > -2.75 ? [texto(f[0]), ""] : ["", texto(f[0])];
}

/** Los nombres con que puede estar en Notación, del más exacto al menos: un cuadrado también encuentra a su letra. */
export function claves(e: Element): string[] {
  const ms = e.querySelector(":scope>.msupsub"), nucleo = ms ? ms.previousElementSibling : e;
  if (!nucleo) return [];
  const b = acento(nucleo) || texto(nucleo);
  if (!/[A-Za-z\u0370-\u03ff∑∫]/.test(b)) return [];
  if (!ms) return [b];
  const [s, p] = indices(ms), sub = b + (s && `_${s}`);
  return [...new Set([sub + (p && `^${p}`), ...(/^[0-9k]$/.test(p) ? [sub] : [])])];
}

/** De un trozo cualquiera, el símbolo entero al que pertenece: la letra con su acento, su subíndice y su exponente. */
function entero(t: Element): Element | null {
  let e = t.closest(".mord,.mop,.katex-accent"), m = e;
  while (e && !e.matches(".base")) {
    if (e.querySelector(":scope>.msupsub") || e.querySelector(":scope>.katex-accent")) m = e;
    const pa: Element | null = e.parentElement;
    if (!pa || pa.matches(".base,.mfrac,.delimsizing,.minner,.vlist>span>.mord:not(.mtight)")) break;
    e = pa.closest(".mord,.mop,.katex-accent,.msupsub");
    if (e?.matches(".minner") || e?.querySelector(".mfrac,.minner")) break;
  }
  return m;
}

/** Los renglones de Notación, por símbolo. Uno que dice "S, s" define los dos; en uno con igual o con paréntesis vale solo el primero. */
export function tabla(filas: [string, string, string][]): Map<string, Renglon> {
  const T = new Map<string, Renglon>();
  for (const [simbolo, que, casas] of filas) {
    const caja = document.createElement("div");
    caja.innerHTML = simbolo;
    for (const k of caja.querySelectorAll(".katex-html")) {
      const sueltas = [...k.querySelectorAll(".mord,.mop")].filter((x) => { const p = x.parentElement!.closest(".mord,.katex-accent"); return !p || !k.contains(p); }), t = limpia(k.textContent!);
      for (const x of t.includes("=") || (t.includes("(") && !t.includes(",")) ? sueltas.slice(0, 1) : sueltas) { const c = claves(x)[0]; if (c && !T.has(c)) T.set(c, { simbolo, que, casas }); }
    }
  }
  return T;
}

/** Los lugares de una fórmula donde está un símbolo. */
export const donde = (formula: Element, letra: string) => [...formula.querySelectorAll<HTMLElement>(".katex-html .mord,.katex-html .mop")].filter((e) => entero(e) === e && claves(e).includes(letra));

/** Los símbolos de una fórmula que tienen renglón, en el orden en que se leen. */
export const definidos = (formula: Element, T: Map<string, Renglon>) => [...formula.querySelectorAll<HTMLElement>(".katex-html .mord,.katex-html .mop")].flatMap((e) => { const clave = entero(e) === e ? claves(e).find((c) => T.has(c)) : undefined; return clave ? [{ e, clave }] : []; });
