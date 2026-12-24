/** Cómo se dice en voz alta una parte corta de una fórmula, para que quien escucha la ficha sepa a qué parte se refiere cada nota.
 *  Si no la reconoce entera o queda larga, devuelve "" y se escucha solo la nota: es mejor callar que decirla mal. */
const GRIEGAS = { alpha: "alfa", beta: "beta", gamma: "gamma", delta: "delta", Delta: "delta mayúscula", epsilon: "épsilon", varepsilon: "épsilon", theta: "theta", lambda: "lambda", mu: "mu", pi: "pi", rho: "rho", sigma: "sigma", Sigma: "sigma mayúscula", tau: "tau", varphi: "fi", phi: "fi", Phi: "fi mayúscula", chi: "chi", ell: "ele", nabla: "nabla", partial: "derivada parcial de", infty: "infinito" };
const SIGNOS = { "+": "más", "-": "menos", "=": "igual a", "<": "menor que", ">": "mayor que", "/": "entre", "|": null, ",": ",", "'": "prima" };
const PALABRAS = { cdot: "por", times: "por", pm: "más y menos", le: "menor o igual que", ge: "mayor o igual que", mid: "dado", cap: "y", sum: "suma de", approx: "aproximadamente", cos: "coseno de", ln: "logaritmo de", log: "logaritmo de", in: "en", prime: "prima" };
const MARCAS = { bar: "barra", hat: "estimado", widehat: "estimado", tilde: "tilde" }, LETRAS = ["text", "operatorname", "mathbf", "mathcal", "mathrm", "boldsymbol"], NADA = ["bigl", "bigr", "Bigl", "Bigr", "left", "right", "displaystyle"];
const POTENCIA = { 2: "al cuadrado", 3: "al cubo", "'": "prima", prime: "prima" };

const FUNCION = /(^| )((?:P|E|V|f|F|L|I|SE|EE|ECM|Cov|Corr|sesgo|ele|Y i)(?: prima| estimad[oa]| nuevo)?) \( ([^()]+) \)(?! al | a la | prima)/;

class No extends Error {}
function lee(s) {
  let i = 0;
  const no = () => { throw new No(); }, blanco = () => { while (/\s/.test(s[i] ?? "")) i++; };
  const orden = () => { const m = s.slice(i).match(/^\\([a-zA-Z]+|.)/); i += m[0].length; return m[1]; };
  const crudo = () => { let d = 0; const a = i; do { if (s[i] === "{") d++; if (s[i] === "}") d--; i++; } while (d && i < s.length); if (d) no(); return s.slice(a + 1, i - 1); };
  const arg = () => { blanco(); if (s[i] === "{") return lee(crudo()); if (s[i] === "\\") return atomo(); return i < s.length ? lee(s[i++]) : no(); };
  /** Una fracción simple se dice "a entre b"; con cuentas dentro, quien escucha no sabría dónde termina cada parte. */
  const simple = (t) => (/ (más|menos|entre|por) /.test(t) ? no() : t);
  function atomo() {
    const c = s[i];
    if (c === "{") return lee(crudo());
    if (c === "\\") {
      const o = orden();
      if (["frac", "tfrac", "dfrac"].includes(o)) return `${simple(arg())} entre ${simple(arg())}`;
      if (o === "sqrt") return `raíz de ${simple(arg())}`;
      if (o === "binom") return `combinaciones de ${arg()} en ${arg()}`;
      if (MARCAS[o]) return `${simple(arg())} ${MARCAS[o]}`;
      if (LETRAS.includes(o)) { blanco(); return s[i] === "{" ? crudo().replace(/\\([, ])/g, " ") : s[i++]; }
      if (NADA.includes(o) || ",;! ".includes(o)) return "";
      return GRIEGAS[o] ?? PALABRAS[o] ?? no();
    }
    i++;
    if (/[\d.]/.test(c)) { let t = c; while (/[\d.]/.test(s[i] ?? "")) t += s[i++]; return t; }
    if (/[A-Za-zÀ-ÿ]/.test(c)) return c;
    if (c === "(" ) return "(";
    if (c === ")") return ")";
    if (c === "!") return "factorial";
    return SIGNOS[c] ?? no();
  }
  const partes = [];
  let sobre = "";
  for (blanco(); i < s.length; blanco()) {
    let t = atomo();
    for (blanco(); s[i] === "_" || s[i] === "^"; blanco()) {
      const alto = s[i++] === "^", x = arg();
      if (t === "suma de") { if (!alto && /^\w$/.test(x)) sobre = ` ${x}`; continue; }
      t += alto ? ` ${POTENCIA[x] ?? (/^[a-z]$/.test(x) ? `a la ${x}` : no())}` : ` ${x}`;
    }
    if (t) partes.push(t);
  }
  // "P ( A )" se dice "P de A". Un paréntesis que agrupa una cuenta se queda sin decir, y la parte también.
  // "P ( 1 menos P )" es un producto y no una función: tampoco se dice.
  // Sola, una suma dice sobre qué se suma. Con algo detrás, basta con lo que se suma.
  let t = partes.join(" ") + (partes.length === 1 ? sobre : "");
  for (let antes = ""; antes !== t; ) { antes = t; t = t.replace(FUNCION, (_, a, f, d) => (/^[PfFLI]$/.test(f) && d.split(" ").includes(f) ? no() : `${a}${f} de ${d}`)); }
  if (/[()]/.test(t)) no();
  t = t.replace(/ ,/g, ",").replace(/ +/g, " ").replace(/(\d) (?=\d{3}\b)/g, "$1").trim();
  return t;
}

export function voz(tex) {
  try { const t = lee(tex).replace(/^suma de$/, "suma"); return / de$/.test(t) ? "" : t.length > 48 ? "" : t; } catch (e) { if (e instanceof No) return ""; throw e; }
}

/** Las partes marcadas de una fórmula, por número. */
export function partes(tex) {
  const r = {};
  for (const m of tex.matchAll(/\\n\{(\d)\}\{/g)) {
    let d = 1, j = m.index + m[0].length;
    const a = j;
    for (; j < tex.length && d; j++) d += (tex[j] === "{") - (tex[j] === "}");
    r[m[1]] ??= tex.slice(a, j - 1).replace(/\\n\{\d\}/g, "");
  }
  return r;
}
