// Reúne las tablas de Notación de todas las fichas: cada símbolo una vez, con lo que significa en cada una.

/** El texto de una fórmula ya dibujada, para reconocer el mismo símbolo escrito en dos fichas. */
const deFormula = (html) => (html.match(/<math[\s\S]*?<\/math>/g) ?? [html]).map((m) => m.replace(/<annotation[\s\S]*?<\/annotation>/g, "").replace(/<[^>]+>/g, "")).join(" ")
  .replace(/\u2061/g, "").replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, "").normalize("NFC");
/** Dos maneras de escribir lo mismo, "ȳₕ" en un título y y̅ con su subíndice en una fórmula, tienen la misma clave. */
const comun = (k) => k.normalize("NFKC").normalize("NFD").replace(/\u0304/g, "ˉ").replace(/\u0302/g, "^").replace(/\u0303/g, "~").replace(/[′’]/g, "'").replace(/∗/g, "*").replace(/∥/g, "‖").replace(/−/g, "-").replace(/\[/g, "(").replace(/\]/g, ")").replace(/_/g, "");
const llana = (html) => html.replace(/<math[\s\S]*?<\/math>/g, "").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

/** La letra que se busca: la de σ²/n es σ y la de E(X) es X. */
const letraDe = (k) => {
  const s = k.normalize("NFD"), m = s.replace(/^(E|V|Cov|P|Corr|SE|ECM|ln|logit|sesgo|∑|∂|√|∇|[({[∥|−\d])+(?=.)/u, "").match(/\p{L}/u) ?? s.match(/\p{L}/u);
  return m ? m[0].toLowerCase() : "";
};
const grupo = (l) => (!l ? 2 : /[a-zℓ]/.test(l) ? 0 : 1); // latinas, griegas y el resto
const sigla = (k) => /^\d?[A-Z]{2,}|[a-z]{4,}/.test(k) || /^[a-z]{3}/i.test(k);

export function simbolos(fichas) {
  const m = new Map(), pon = (k, html, uso) => { const c = comun(k); if (!m.has(c)) m.set(c, { k, html, usos: [] }); const x = m.get(c); if (!x.usos.some((u) => u.ficha === uso.ficha && u.dice === uso.dice)) x.usos.push(uso); };
  for (const f of fichas) for (const [html, dice] of f.secciones.find((s) => s.tipo === "notacion")?.filas ?? []) {
    const k = deFormula(html);
    if (!/[→←↓↑]|[a-záéíóú]{5,}/.test(k)) pon(k, html, { ficha: f.id, dice, llano: llana(dice) }); // una palabra o un recorrido no son un símbolo
  }
  // Los que una ficha anuncia y ninguna tabla explica todavía van con su ficha y sin significado. Las siglas están en la lista de la A a la Z.
  for (const f of fichas) for (const s of f.simbolos) {
    const k = s.replace(/\s+/g, "").normalize("NFC");
    if (!m.has(comun(k)) && !sigla(k) && !/^[*±]+$/.test(k)) pon(k, s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), { ficha: f.id, dice: "", llano: "" });
  }
  return [...m.values()].map((x) => ({ ...x, letra: letraDe(x.k), corto: x.k.length <= 3 && !/[=,]/.test(x.k) && !sigla(x.k) }))
    .sort((a, b) => grupo(a.letra) - grupo(b.letra) || a.letra.localeCompare(b.letra, "es") || a.k.length - b.k.length);
}
