// Convierte los archivos de contenido/ en datos listos para la app.
// Las fórmulas se dibujan aquí, al construir: la app no carga KaTeX para funcionar.
import fs from "node:fs";
import path from "node:path";
import katex from "katex";
import MarkdownIt from "markdown-it";
import { load as yaml } from "js-yaml";
import { partes, voz } from "./voz.mjs";
import { BANCO } from "../src/ejercicios/banco.mjs";
import { GEMELOS } from "../src/ejercicios/gemelos.mjs";
import { FAMILIAS } from "../src/ejercicios/familias.mjs";
import { simbolos } from "./indice-simbolos.mjs";

const md = new MarkdownIt({ html: true, typographer: false });

export function formula(tex, bloque) {
  return katex.renderToString(tex.trim(), { displayMode: bloque, throwOnError: true, strict: (c) => (c === "htmlExtension" ? "ignore" : "error"), trust: ({ command }) => command === "\\htmlData", macros: { "\\n": "\\htmlData{n=#1}{#2}" }, output: "htmlAndMathml" });
}

const escapa = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

const LOHR = yaml(fs.readFileSync(path.join(import.meta.dirname, "../contenido/lohr.yml"), "utf8"));
export const lohr = LOHR;

function cita(clave) {
  const c = LOHR.secciones[clave];
  if (!c) throw new Error(`@lohr(${clave}) no está en contenido/lohr.yml`);
  return `Lohr, sección ${c.seccion} (página ${c.pagina})`;
}

const LUGARES = ["arriba", "abajo", "derecha"];
/** Fórmula o frase con notas y flechas. Cada parte marcada tiene su nota, y cada nota su parte. */
function anotada(dentro) {
  const lineas = dentro.trim().split("\n"), notas = [], cuerpo = [];
  let lee = "";
  for (const l of lineas) {
    const m = l.match(/^(\d) (\w+) \| (.+)$/), x = l.match(/^lee \| (.+)$/);
    if (m) { if (!LUGARES.includes(m[2])) throw new Error(`:::anota: "${m[2]}" no es un lugar`); notas.push({ n: m[1], lado: m[2], html: texto(m[3], true) }); } else if (x) lee = texto(x[1], true); else cuerpo.push(l);
  }
  const t = cuerpo.join("\n").trim(), ec = t.startsWith("$$") ? formula(t.replace(/^\$\$|\$\$$/g, ""), true) : `<p>${texto(t.replace(/\{(\d):([^}]+)\}/g, "@@@$1@$2@@@"), true).replace(/@@@(\d)@(.+?)@@@/g, '<span data-n="$1">$2</span>')}</p>`;
  const hay = [...new Set([...ec.matchAll(/data-n="(\d)"/g)].map((m) => m[1]))].sort().join(), piden = notas.map((n) => n.n).sort().join();
  if (hay !== piden || !hay) throw new Error(`:::anota: las partes marcadas son ${hay || "ninguna"} y las notas ${piden || "ninguna"}`);
  // Quien mira sigue la flecha. Quien escucha necesita saber de qué parte habla cada nota.
  const tramos = partes(t), dicha = (n) => { const v = tramos[n] && voz(tramos[n]); return v ? `<span class="oculto">${escapa(v)}: </span>` : ""; };
  return `<nota-formula><div class="anota-ec">${ec}</div><ol class="anota-notas">${notas.map((n) => `<li data-nota="${n.n}" data-lado="${n.lado}">${dicha(n.n)}${n.html}</li>`).join("")}</ol>${lee ? `<p class="anota-lee"><span>Se lee:</span> ${lee}</p>` : ""}</nota-formula>`;
}
/** Lo que devuelve R, tal cual, con las mismas notas a mano. La primera línea dice con qué versiones se obtuvo. */
function salida(dentro) {
  const [con, ...lineas] = dentro.replace(/\s+$/, "").split("\n"), notas = [], sale = [];
  for (const l of lineas) { const m = l.match(/^(\d) (arriba|abajo) \| (.+)$/); if (m) notas.push({ n: m[1], lado: m[2], html: texto(m[3], true) }); else sale.push(l); }
  const t = sale.join("\n"), dicho = {}, pre = escapa(t).replace(/\{(\d):([^}]+)\}/g, (_, n, x) => { dicho[n] = x; return `<span data-n="${n}">${x}</span>`; });
  const hay = Object.keys(dicho).sort().join(), piden = notas.map((n) => n.n).sort().join();
  if (!con.trim() || hay !== piden || !hay) throw new Error(`:::salida: las partes marcadas son ${hay || "ninguna"} y las notas ${piden || "ninguna"}`);
  return `<div class="salida-r"><p class="rotulo">Salida, con ${escapa(con.trim())}</p><nota-formula><div class="anota-ec"><pre>${pre}</pre></div><ol class="anota-notas">${notas.map((n) => `<li data-nota="${n.n}" data-lado="${n.lado}"><span class="oculto">${dicho[n.n]}: </span>${n.html}</li>`).join("")}</ol></nota-formula></div>`;
}
/** Las fórmulas anotadas y los bocetos viajan en una sola línea, para poder ir dentro de cualquier otro bloque. */
const recoge = (cuerpo) => cuerpo
  .replace(/^:::anota[ ]*\n([\s\S]*?)^:::[ ]*$/gm, (_, d) => `{{anota ${Buffer.from(d).toString("base64")}}}`)
  .replace(/^:::salida ([\s\S]*?)^:::[ ]*$/gm, (_, d) => `{{salida ${Buffer.from(d).toString("base64")}}}`)
  .replace(/^:::boceto (\S+) ?(.*)$/gm, (_, c, d) => `{{boceto ${Buffer.from(`${c}|${d.trim()}`).toString("base64")}}}`);

/** Markdown con $…$, $$…$$ y [[ficha|texto]]. */
export function texto(fuente, enLinea = false) {
  const guardado = [];
  const guarda = (html) => `@@${guardado.push(html) - 1}@@`;
  let t = fuente
    .replace(/\{\{(anota|boceto|salida) (\S+?)\}\}/g, (_, k, b) => { const d = Buffer.from(b, "base64").toString("utf8"); if (k === "salida") return `\n\n${guarda(salida(d))}\n\n`; if (k === "anota") return `\n\n${guarda(anotada(d))}\n\n`; const [c, con] = d.split("|"); return `\n\n${guarda(`<nota-boceto data-cual="${c}" data-con="${con}"></nota-boceto>`)}\n\n`; })
    .replace(/@lohr\(([^)]+)\)/g, (_, c) => cita(c))
    .replace(/```(\w*)\n([\s\S]*?)```/g, (_, l, c) => `\n\n${guarda(`<pre class="codigo" data-lenguaje="${l}"><code>${escapa(c.trimEnd()).replace(/#(?![0-9]+;) .*$/gm, (x) => `<i>${x}</i>`)}</code></pre>`)}\n\n`)
    .replace(/`([^`]+)`/g, (_, c) => guarda(`<code>${escapa(c)}</code>`))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => `\n\n${guarda(`<div class="ec" tabindex="0" role="group" aria-label="Fórmula">${formula(x, true)}</div>`)}\n\n`)
    .replace(/\$([^$]+?)\$/g, (_, x) => guarda(formula(x, false)))
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id, n) => guarda(`<span role="button" tabindex="0" class="termino" data-termino="${id}">${escapa(n ?? id)}</span>`));
  t = enLinea ? md.renderInline(t.trim()) : md.render(t);
  // En una tabla los textos pueden ocupar dos renglones, pero una cifra no se parte: "80 000", "5 %".
  t = t.replace(/<t[dh][^>]*>.*?<\/t[dh]>/gs, (c) => c.replace(/(\d) (?=\d{3}\b|%)/g, "$1\u00a0"));
  t = t.replace(/<p>@@(\d+)@@<\/p>/g, (_, i) => (/^<(div|pre|nota)/.test(guardado[i]) ? guardado[i] : `<p>${guardado[i]}</p>`));
  // El porcentaje y el "− 1" no se separan de su número al partir la línea.
  t = t.replace(/(\d) %/g, "$1\u00a0%").replace(/ − (?=\d)/g, "\u00a0−\u00a0");
  while (/@@\d+@@/.test(t)) t = t.replace(/@@(\d+)@@/g, (_, i) => guardado[i]);
  return t;
}

function cabecera(archivo) {
  const crudo = fs.readFileSync(archivo, "utf8").replace(/\r/g, "");
  const m = crudo.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${archivo}: falta la cabecera`);
  try {
    return [yaml(m[1]) ?? {}, recoge(m[2])];
  } catch (e) {
    throw new Error(`${archivo}: ${e.message}`);
  }
}

const corta = (cuerpo, marca) => {
  const partes = cuerpo.split(new RegExp(`^${marca} `, "m"));
  return [partes[0].trim(), partes.slice(1).map((p) => {
    const i = p.indexOf("\n");
    return i < 0 ? [p.trim(), ""] : [p.slice(0, i).trim(), p.slice(i + 1).trim()];
  })];
};

/** Separa los bloques ":::tipo argumento … :::" del texto corrido. */
function bloques(cuerpo) {
  const fuera = [];
  const resto = cuerpo.replace(/^:::([\p{L}-]+)[ ]*(.*)\n([\s\S]*?)^:::[ ]*$/gmu, (_, tipo, arg, dentro) => {
    fuera.push({ tipo, arg: arg.trim(), dentro: dentro.trim() });
    return "";
  });
  if (/^:::/m.test(resto)) throw new Error(`bloque ::: sin cerrar cerca de "${resto.match(/^:::.*$/m)[0]}"`);
  return [resto.trim(), fuera];
}

const LADOS = { usa: "Usa", casas: "En las cuatro casas", nota: "Un detalle", cuenta: "La misma cuenta con números" };

function lados(lista, donde) {
  return lista.map(({ tipo, arg, dentro }) => {
    if (!(tipo in LADOS)) throw new Error(`${donde}: bloque desconocido ":::${tipo}"`);
    const [ficha, que] = tipo === "usa" ? arg.split(" ") : [];
    if (que && !/^(?:[a-e]|ficha)$/.test(que)) throw new Error(`${donde}: ":::usa ${arg}" lleva la letra de un resultado o la palabra ficha`);
    // Con una letra se muestra ese resultado; sin ella, todo el teorema; con "ficha" se abre la ficha, porque ahí la regla no está enunciada.
    return tipo === "usa"
      ? { tipo, titulo: LADOS.usa, html: texto(dentro), ficha: ficha || undefined, ...(que && { que }) }
      : { tipo, titulo: texto(arg || LADOS[tipo], true), html: texto(dentro) };
  });
}

/** En el archivo la opción correcta va primero, y en pantalla se mezclan: "La primera." se cambia por la opción. */
const nombraLaCorrecta = (solucion, opciones) => {
  if (!opciones) return solucion;
  const [bien, dice = ""] = opciones.split("\n").find(Boolean).replace(/^- /, "").split(" :: ").map((x) => x.trim());
  const porque = solucion.trim() === "La primera." ? ` ${dice.replace(/^Correcto\.\s*/, "")}`.trimEnd() : ""; // si no hay más explicación, la de la propia opción
  return solucion.replace(/^La primera\.(?=\s|$)/, () => `La opción correcta es: ${bien}${/[.?!]"?$/.test(bien) ? "" : "."}${porque}`);
};

/** Un cálculo ajeno con un error: cada línea es una opción, en su orden. Las de antes están bien y las de después lo arrastran. */
function calculo(arg, dentro) {
  const malo = Number(arg) - 1, filas = dentro.split("\n"), lineas = filas.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).split(" | ")), corrige = filas.find((l) => l.startsWith("corrige | "))?.split(" | ");
  if (!lineas[malo] || corrige?.length !== 3 || lineas.some((l) => l.length !== 2)) throw new Error(`:::calculo ${arg} necesita líneas "- paso | cuenta" y "corrige | cuenta | por qué"`);
  const dice = (i) => (i === malo ? `${texto(corrige[2])}${texto(`Línea corregida: ${corrige[1]}.`)}` : texto(i < malo ? "Esta línea está bien. El error empieza después." : "La operación está bien hecha con el número que recibió. El error empieza antes."));
  const opciones = lineas.map(([paso, cuenta], i) => ({ html: `<span class="linea"><span class="cual">${i + 1}</span><span>${texto(paso, true)}</span><span>${texto(cuenta, true)}</span></span>`, dice: dice(i) }));
  // La correcta va primera, como en toda elección; "orden" dice cómo se muestran.
  return { opciones: [opciones[malo], ...opciones.filter((_, i) => i !== malo)], orden: opciones.map((_, i) => (i === malo ? 0 : i < malo ? i + 1 : i)) };
}

function problema([titulo, cuerpo], donde) {
  const [enunciado, extra] = bloques(cuerpo);
  const p = { titulo, html: texto(enunciado), errores: [], pistas: [], solucion: "" };
  for (const { tipo, arg, dentro } of extra) {
    if (tipo === "respuesta") {
      // ":::respuesta 70.5 0.7 %": el número, la tolerancia si no es la común y la unidad si hace falta.
      const [, de, unidad] = arg.match(/^([-\d.\s]*)(.*)$/), [valor, tol] = de.trim().split(/\s+/).map(Number);
      if (!de.trim() || !Number.isFinite(valor)) throw new Error(`${donde}: respuesta sin número en "${titulo}"`);
      p.respuesta = { valor, tol: Number.isFinite(tol) ? tol : Math.max(0.0006, Math.abs(valor) * 0.004), dice: texto(dentro), ...(unidad && { unidad }) };
    } else if (tipo === "si") {
      const [valor, familia] = arg.split(/\s+/);
      if (!Number.isFinite(Number(valor)) || (familia && !(familia in FAMILIAS))) throw new Error(`${donde}: error previsto "${arg}" en "${titulo}"`);
      p.errores.push({ valor: Number(valor), dice: texto(dentro), ...(familia && { familia }) });
    }
    else if (tipo === "opciones") {
      // La primera opción es la correcta; la app las mezcla. Después de " :: " va lo que se contesta.
      p.opciones = dentro.split("\n").filter(Boolean).map((l) => {
        const [o, r = ""] = l.replace(/^- /, "").split(" :: ");
        return { html: texto(o, true), dice: texto(r, true) };
      });
    } else if (tipo === "calculo") Object.assign(p, calculo(arg, dentro));
    else if (tipo === "gemelo") {
      if (!GEMELOS.some((g) => g.id === arg)) throw new Error(`${donde}: no existe el problema gemelo "${arg}"`);
      p.gemelo = arg;
    } else if (tipo === "pista") p.pistas.push(texto(dentro));
    else if (tipo === "solución") p.solucion = texto(nombraLaCorrecta(dentro, extra.find((x) => x.tipo === "opciones")?.dentro));
    else throw new Error(`${donde}: bloque desconocido ":::${tipo}" en un problema`);
  }
  if (!p.solucion) throw new Error(`${donde}: el problema "${titulo}" no tiene solución`);
  return p;
}

/** Lo que se completa antes del último paso de una demostración: la pregunta y sus opciones, la primera correcta. */
function compilaCompleta(dentro) {
  const lineas = dentro.split("\n"), opciones = lineas.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).split(" :: "));
  if (opciones.length < 2 || opciones.some((o) => o.length !== 2)) throw new Error(':::completa necesita la pregunta y opciones "- texto :: explicación"');
  return { html: texto(lineas.filter((l) => !l.startsWith("- ")).join("\n")), opciones: opciones.map(([o, d]) => ({ html: texto(o, true), dice: texto(d, true) })) };
}

/** Una respuesta modelo: la pregunta, el texto, las ideas que lleva y la que más se suele omitir. */
function compilaModelo({ arg, dentro }) {
  const lineas = dentro.split("\n"), ideas = lineas.filter((l) => l.startsWith("- ")).map((l) => texto(l.slice(2), true)), falta = lineas.find((l) => l.startsWith("falta | "));
  if (!arg || !ideas.length || !falta) throw new Error(`:::modelo necesita la pregunta, sus ideas y "falta |"`);
  return { pregunta: texto(arg, true), html: texto(lineas.filter((l) => !/^(- |falta \| )/.test(l)).join("\n")), ideas, falta: texto(falta.slice(8), true) };
}

/** El mismo cálculo del ejemplo con otros datos. En cada caso se piden más pasos: los que van entre corchetes. */
function compilaRepite({ dentro }) {
  const lineas = dentro.split("\n"), de = (marca) => lineas.filter((l) => l.startsWith(marca)).map((l) => l.slice(marca.length).split(" | ").map((x) => x.trim())), n = (t) => Number(t.replace("−", "-"));
  const errores = de("si "), tol = new Map(de("tol ").map(([f, t]) => [f, Number(t)])), filas = de("- ").map(([titulo, ...celdas]) => {
    const [nombre, como] = titulo.split(" :: "), suyos = errores.filter(([f]) => f === nombre);
    return { nombre: texto(nombre, true), llano: nombre.replaceAll("$", ""), ...(como && { como: texto(como, true) }), celdas: celdas.map((c, i) => {
      const pide = /^\[(.+)\]$/.exec(c)?.[1];
      if (!pide) return { ve: c };
      const e = suyos.map((x) => ({ valor: n(x[i + 1]), dice: texto(x.at(-1)) }));
      if (![n(pide), ...e.map((x) => x.valor)].every(Number.isFinite)) throw new Error(`:::repite: número ilegible en "${nombre}"`);
      return { ve: pide, valor: n(pide), tol: tol.get(nombre) ?? 0.6 * 10 ** -(pide.split(".")[1]?.length ?? 0), errores: e };
    }) };
  });
  const casos = filas[0]?.celdas.length, sueltas = [...errores.map(([f]) => f), ...tol.keys()].filter((x) => !de("- ").some(([t]) => t.split(" :: ")[0] === x));
  if (!casos || filas.some((f) => f.celdas.length !== casos)) throw new Error(":::repite: todas las filas llevan los mismos casos");
  if (sueltas.length) throw new Error(`:::repite: "${sueltas[0]}" no es una fila`);
  return { filas };
}

export function leeTemario(raiz) {
  return fs.readFileSync(path.join(raiz, "contenido/temario.txt"), "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => {
    const [id, cap, clase, titulo, necesita, mejor] = l.split("|");
    const lista = (x) => (x ? x.split(",").map((s) => s.trim()) : []);
    return { id, cap: Number(cap), completa: clase === "C", titulo, necesita: lista(necesita), mejor: lista(mejor) };
  });
}

const SECCIONES = {
  "La idea": "idea", "Notación": "notacion", "Definición y supuestos": "supuestos", Teorema: "teorema", "Demostración": "demostracion",
  "Comprobarlo a mano": "amano", "Un ejemplo resuelto": "ejemplo", Problemas: "problemas", "Cuándo no vale": "novale",
  "En R": "r", "Para el informe": "informe", "De vuelta a Lohr": "lecturas", "Dónde leerlo": "lecturas", "Explícalo sin mirar": "explica",
};
/** En pantalla, una sección se llama por su nombre. En los archivos sigue el título con el que se escribieron. */
const EN_PANTALLA = { "Cuándo no vale": "Límites", "En R": "Código en R", "Para el informe": "Texto para el informe", "De vuelta a Lohr": "Relación con Lohr", "Dónde leerlo": "Lecturas", "Explícalo sin mirar": "Puntos para explicar" };

/** Palabras de todos los días que llevan a cada ficha. Solo las usa el buscador. */
export const COTIDIANAS = yaml(fs.readFileSync(path.join(import.meta.dirname, "../contenido/cotidianas.yml"), "utf8"));
/** Cómo se suele escribir la fórmula de cada ficha, y las palabras que nombran varias cosas. También son del buscador. */
export const FORMAS = yaml(fs.readFileSync(path.join(import.meta.dirname, "../contenido/formas.yml"), "utf8"));
export const SENTIDOS = yaml(fs.readFileSync(path.join(import.meta.dirname, "../contenido/sentidos.yml"), "utf8")).map(({ palabras, sentidos }) => ({ palabras: palabras.map(String), sentidos: sentidos.map(([ficha, dice]) => ({ ficha, dice })) }));
const CONTEXTO = yaml(fs.readFileSync(path.join(import.meta.dirname, "../contenido/contexto.yml"), "utf8"));
/** Los problemas que no se entienden solos dicen de dónde salen sus datos. */
function ponContexto(f) {
  const ps = f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [];
  for (const [k, de] of Object.entries(CONTEXTO[f.id] ?? {})) {
    const p = ps[k - 1], van = [de].flat();
    if (!p) throw new Error(`contexto.yml: no hay problema ${k}`);
    if (/\s/.test(van[0])) { p.datos = texto(van[0]); continue; } // un texto propio, y no el nombre de un lugar
    for (const x of van) if (!(/^p\d+$/.test(x) ? ps[x.slice(1) - 1] : f.secciones.some((s) => s.tipo === x))) throw new Error(`contexto.yml: "${x}" no existe`);
    p.contexto = van;
  }
}

/** Las funciones que usa el código de R de una ficha, de la más repetida a la menos. Las de todos los días no ayudan a buscar. */
const DE_SIEMPRE = new Set("c cat print library data function mean sum length round paste list names head nrow ncol table factor ifelse rep seq sqrt cbind rbind matrix apply sapply for if while return set.seed summary plot replicate abs max min range cumsum exp log outer diag t".split(" "));
export function deR(html) {
  const codigo = html.replace(/<[^>]+>/g, "").replace(/&#60;/g, "<"), n = new Map(), propias = new Set([...codigo.matchAll(/([\w.]+)\s*<-\s*(?:function|\\\()/g)].map((m) => m[1]));
  for (const [, a, b] of codigo.matchAll(/library\(([\w.]+)\)|([A-Za-z][\w.]*)\(/g)) { const x = a ?? b; if (x.length > 1 && !DE_SIEMPRE.has(x) && !propias.has(x)) n.set(x, (n.get(x) ?? 0) + 1); }
  return [...n].sort((x, y) => y[1] - x[1]).map(([x]) => x);
}

/** Cuántas clases de pregunta tiene la ficha: calcular, elegir y demostrar. */
const clases = (f) => new Set([...f.secciones.flatMap((s) => (s.problemas ?? []).map((p) => (p.respuesta ? "calcular" : p.opciones ? "elegir" : "demostrar"))), ...f.ejercicios.filter((e) => ["numero", "linea"].includes(BANCO.find((b) => b.id === e)?.forma)).map(() => "calcular")]).size;

/** Vuelve botones las citas "(b)" y "paso 4" cuando la ficha tiene ese resultado o ese paso. No toca las fórmulas, los enlaces ni lo que cita otra ficha, como los cuadros "Usa". */
function ponCitas(f) {
  const de = (t) => f.secciones.find((s) => s.tipo === t)?.partes ?? [], hay = new Set([...de("teorema").map((p) => p.titulo.match(/^([a-e])\. /)?.[1]), ...de("demostracion").map((p) => p.titulo.match(/^(\d+)\. /)?.[1])].filter(Boolean));
  const boton = (x, dice) => (hay.has(x) ? `<span role="button" tabindex="0" class="cita" data-cita="${x}">${dice}</span>` : dice);
  const AFUERA = /^\s*(?:de (?:esa|la|otra) ficha|de allá|de la otra)/, SUELTAS = /^(?:br|img|hr|input|path|line|rect|circle|use)$/;
  const marca = (html) => {
    const trozos = html.split(/(<[^>]+>)/), pila = [];
    return trozos.map((t, i) => {
      const e = t.match(/^<(\/?)([a-z0-9-]+)/i);
      if (e) { if (e[1]) pila.pop(); else if (!SUELTAS.test(e[2]) && !t.endsWith("/>")) pila.push(/class="(?:[^"]* )?(?:katex|codigo|termino|cita|ec|anota-ec)[ "]|^<(?:code|a|button|h[1-6])\b/.test(t)); return t; }
      if (pila.some(Boolean)) return t;
      const sigue = (k) => t.slice(k) || (trozos.slice(i + 2).find((x) => x && !x.startsWith("<")) ?? "");
      return t.replace(/\(([a-e])\)/g, (m, x, k) => (/[Pp]robado(?:s)?(?: \([a-e]\),?(?: y)?)* $/.test(t.slice(0, k)) || AFUERA.test(sigue(k + m.length)) ? m : boton(x, m)))
        .replace(/\b([Pp]asos? )(\d+)(?:( y | a )(\d+))?/g, (m, p, a, y, b, k) => (AFUERA.test(t.slice(k + m.length)) ? m : boton(a, p + a) + (b ? y + boton(b, b) : "")));
    }).join("");
  };
  for (const s of f.secciones) {
    if (["problemas", "notacion", "r"].includes(s.tipo)) continue;
    for (const x of [s, ...(s.partes ?? []), ...(s.lados ?? []), ...(s.partes ?? []).flatMap((p) => p.lados)]) if (x.html && !x.ficha) x.html = marca(x.html);
  }
}

export function compilaFicha(archivo, temario) {
  const id = path.basename(archivo, ".md");
  const base = temario.find((f) => f.id === id);
  if (!base) throw new Error(`${id}: no está en temario.txt`);
  const [c, cuerpo] = cabecera(archivo);
  const f = {
    ...base, en: c.en ?? "", simbolos: (c.simbolos ?? []).map(String), alias: (c.alias ?? []).map(String), preguntas: c.preguntas ?? [],
    borrador: Boolean(c.borrador), falta: c.falta ?? "", respuesta: texto(c.respuesta ?? "", true), respuestaLlana: c.respuesta ?? "",
    formula: c.formula ? (c.formula.includes("$$") ? anotada(c.formula) : formula(c.formula, true)) : "", figura: c.figura ?? "", calculadora: c.calculadora ?? "",
    apuesta: c.apuesta ? { p: texto(c.apuesta.p, true), o: c.apuesta.o.map((o) => texto(o, true)), x: texto(c.apuesta.x, true) } : null,
    confunde: (c.confunde ?? []).map(([con, dice]) => ({ con, dice: texto(dice, true) })), ejercicios: c.ejercicios ?? [], lohr: [...new Set([...cuerpo.matchAll(/@lohr\(([^)]+)\)/g)].map((m) => m[1]))], secciones: [],
  };
  try {
    const [suelto, partes] = corta(cuerpo, "##");
    if (suelto) throw new Error("hay texto antes de la primera sección");
    for (const [titulo, dentro] of partes) {
      const fig = titulo.match(/^Figura ([a-z0-9-]+) \| (.+)$/);
      if (fig) { f.secciones.push({ tipo: "figura", titulo: fig[2], figura: fig[1], html: texto(dentro) }); continue; }
      const tipo = SECCIONES[titulo];
      if (!tipo) throw new Error(`sección desconocida "${titulo}"`);
      const s = { tipo, titulo: EN_PANTALLA[titulo] ?? titulo };
      if (tipo === "notacion") {
        const [propios, previos = ""] = dentro.split("### Símbolos de fichas anteriores\n");
        s.html = texto(propios.split("\n").filter((l) => !l.startsWith("- ")).join("\n"));
        [s.filas, s.previas] = [propios, previos].map((x) => x.split("\n").filter((l) => l.startsWith("- ")).map((l) => {
          const x = l.slice(2).replace(/ \|$/, " | ").split(" | ");
          if (x.length !== 3) throw new Error(`notación: esperaba tres columnas en "${l}"`);
          return x.map((y) => (y.trim() ? texto(y, false) : "").replace(/^<p>([\s\S]*)<\/p>\n?$/, (t, u) => (u.includes("<p>") ? t : u)));
        }));
        if (!s.previas.length) delete s.previas;
      } else if (tipo === "problemas") {
        const [intro, ps] = corta(dentro, "###");
        s.html = texto(intro); s.problemas = ps.map((p) => problema(p, id));
      } else {
        const [intro, ps] = corta(dentro, "###");
        const [t, todos] = bloques(intro), l = todos.filter((x) => !["modelo", "completa", "repite"].includes(x.tipo)), repite = todos.find((x) => x.tipo === "repite"), completa = todos.find((x) => x.tipo === "completa"), modelo = todos.find((x) => x.tipo === "modelo");
        s.html = texto(t); s.lados = lados(l, id);
        if (completa) s.completa = compilaCompleta(completa.dentro);
        if (modelo) s.modelo = compilaModelo(modelo);
        if (repite) s.repite = compilaRepite(repite);
        s.partes = ps.map(([pt, pc]) => { const [a, b] = bloques(pc); return { titulo: texto(pt, true), html: texto(a), lados: lados(b, id) }; });
      }
      f.secciones.push(s);
    }
    ponContexto(f);
    ponCitas(f);
  } catch (e) {
    throw new Error(`${id}: ${e.message}`);
  }
  return f;
}

/** Lo que necesitan el índice, el buscador y las vistas breves. La teoría y la fórmula viajan con cada ficha. */
export function resumen(f) {
  const { secciones, apuesta, confunde, formula: _, ...r } = f;
  const cita = [...new Set(secciones.flatMap((s) => [...(s.lados ?? []), ...(s.partes ?? []).flatMap((p) => p.lados ?? [])]).filter((l) => l.tipo === "usa" && l.ficha && l.ficha !== f.id).map((l) => l.ficha))];
  const familias = Object.fromEntries(secciones.flatMap((s) => (s.problemas ?? []).flatMap((p, k) => p.errores.filter((e) => e.familia).map((e) => [`${f.id}-p${k + 1}:${e.valor}`, e.familia]))));
  return { ...r, cita, ...(Object.keys(familias).length && { familias }), cotidianas: COTIDIANAS[f.id] ?? [], formas: FORMAS[f.id] ?? [], funciones: deR(secciones.find((s) => s.tipo === "r")?.html ?? ""), escrita: true, clases: clases(f), partes: secciones.map((s) => s.tipo), problemas: secciones.flatMap((s) => (s.problemas ?? []).map((p) => p.titulo)) };
}

export function compilaCapitulo(archivo) {
  const [c, cuerpo] = cabecera(archivo);
  const [, partes] = corta(cuerpo, "##");
  if (!c.titulo || !["estadistica", "muestreo", "impacto", "matematica"].includes(c.parte)) throw new Error(`${archivo}: la cabecera necesita "titulo" y "parte" (estadistica, muestreo, impacto o matematica)`);
  return {
    n: Number(path.basename(archivo, ".md")), titulo: c.titulo, parte: c.parte, pregunta: c.pregunta, texto: c.texto ? texto(c.texto) : "",
    entrada: (c.entrada ?? []).map((q) => ({ ficha: q.ficha, p: texto(q.p, true), o: q.o.map((o) => texto(o, true)), x: texto(q.x, true) })),
    secciones: partes.map(([titulo, dentro]) => {
      const fig = titulo.match(/^Figura ([a-z0-9-]+) \| (.+)$/);
      if (fig) return { tipo: "figura", titulo: fig[2], figura: fig[1], html: texto(dentro), margen: [] };
      const [t, b] = bloques(dentro);
      return { tipo: "texto", titulo, html: texto(t), margen: b.map((x) => ({ titulo: x.arg, html: texto(x.dentro) })) };
    }),
  };
}

/** "deff n=600 b=20": la calculadora que se abre y los números con los que empieza. */
const conDatos = (arg) => { if (!arg) return undefined; const [cual, ...d] = arg.split(/\s+/); return { cual, datos: Object.fromEntries(d.map((x) => x.split("="))) }; };

export function compilaGuia(archivo) {
  const [c, cuerpo] = cabecera(archivo);
  const [intro, partes] = corta(cuerpo, "##"), r = partes.find(([t]) => t === "En R"), pasos = partes.filter((x) => x !== r);
  return {
    codigo: r && texto(r[1]),
    id: path.basename(archivo, ".md"), orden: c.orden, titulo: c.titulo, preguntas: c.preguntas ?? [], html: texto(intro),
    pasos: pasos.map(([titulo, d]) => {
      const [t, l] = bloques(d), extra = l.find((x) => !["calculadora", "copia", "campos"].includes(x.tipo));
      if (extra) throw new Error(`${archivo}: bloque desconocido ":::${extra.tipo}" en una guía`);
      return { titulo, html: texto(t), calculadora: conDatos(l.find((x) => x.tipo === "calculadora")?.arg), copia: l.find((x) => x.tipo === "copia")?.dentro, campos: l.find((x) => x.tipo === "campos")?.arg?.split(/\s+/) };
    }),
  };
}

/** Una historia: media página, resultado (si una figura pide estimarlo antes), idea principal, información sin confirmar y fuentes. */
export function compilaHistoria(archivo) {
  const [c, crudo] = cabecera(archivo), cuerpo = crudo.replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0"); // 2 037 615 no se parte en dos líneas
  const [relato, partes] = corta(cuerpo, "##");
  const p = Object.fromEntries(partes), duda = ["Información sin confirmar", "Puntos en disputa"].find((x) => p[x]);
  for (const x of ["Idea principal", "Fuentes"]) if (!p[x]) throw new Error(`${archivo}: falta "${x}"`);
  if (c.figura && !["tazas", "snow"].includes(c.figura)) throw new Error(`${archivo}: no existe la figura "${c.figura}"`);
  if (!duda) throw new Error(`${archivo}: falta "Información sin confirmar" o "Puntos en disputa"`);
  return {
    id: path.basename(archivo, ".md"), titulo: c.titulo, anio: c.anio, cuando: String(c.cuando ?? c.anio), lugar: c.lugar, capitulos: c.capitulos ?? [], fichas: c.fichas ?? [], linea: c.linea,
    html: texto(relato), figura: c.figura, resultado: p.Resultado && texto(p.Resultado), queda: texto(p["Idea principal"]), duda: { titulo: duda, html: texto(p[duda]) }, fuentes: texto(p.Fuentes),
  };
}

/** Una dinámica del laboratorio: el encargo, la apuesta, la explicación y un problema gemelo sin figura. */
export function compilaDinamica(archivo) {
  const [c, cuerpo] = cabecera(archivo), id = path.basename(archivo, ".md"), [encargo, partes] = corta(cuerpo, "##"), p = Object.fromEntries(partes);
  for (const x of ["Después", "Señal de aprendizaje", "Gemelo"]) if (!p[x]) throw new Error(`${id}: falta "${x}"`);
  const { p: pregunta, unidad = "", o, min = 0, max, rangos = [] } = c.apuesta;
  return {
    id, orden: c.orden, titulo: c.titulo, capitulo: c.capitulo, fichas: c.fichas, antes: c.antes, linea: c.linea, html: texto(encargo), despues: texto(p["Después"]), senal: texto(p["Señal de aprendizaje"]),
    apuesta: { p: texto(pregunta, true), unidad, o, min, max, rangos: rangos.map(([de, a, dice, solo]) => ({ de, a, dice: texto(dice, true), solo: solo && [solo].flat() })) }, segunda: (c.segunda ?? []).map(([mandos, dice]) => ({ mandos, dice: texto(dice, true) })), gemelo: problema(corta(p.Gemelo, "###")[1][0], id),
  };
}

/** La guía de diseño: el mismo archivo sirve de documento y de pantalla. */
export function compilaDiseno(archivo) {
  const [c, cuerpo] = cabecera(archivo);
  return { titulo: c.titulo, entrada: c.entrada, partes: corta(cuerpo, "##")[1].map(([titulo, d]) => ({ titulo, html: texto(d) })) };
}

const lista = (raiz, carpeta) => {
  const d = path.join(raiz, "contenido", carpeta);
  return fs.existsSync(d) ? fs.readdirSync(d).filter((a) => a.endsWith(".md")).sort().map((a) => path.join(d, a)) : [];
};

export function todo(raiz) {
  const temario = leeTemario(raiz);
  const fichas = lista(raiz, "fichas").map((a) => compilaFicha(a, temario));
  return { temario, fichas, capitulos: lista(raiz, "capitulos").map(compilaCapitulo), guias: lista(raiz, "guias").map(compilaGuia).sort((a, b) => a.orden - b.orden), historias: lista(raiz, "historias").map(compilaHistoria).sort((a, b) => a.anio - b.anio), dinamicas: lista(raiz, "laboratorio").map(compilaDinamica).sort((a, b) => a.orden - b.orden), diseno: compilaDiseno(path.join(raiz, "contenido/diseno.md")) };
}

/** Las comparaciones que otras fichas hacen con cada una y que ella no hace. Las frases que nombran "la otra ficha" o "aquí" van al final, porque fuera de su lugar cuestan más. */
const DE_SU_LUGAR = /\b(?:esta|la otra|esa) ficha\b|(?:^|[^\p{L}])(?:aquí|allí|ahí|esto|eso)(?![\p{L}])/iu;
export function comparadas(raiz) {
  const van = new Map(), suyas = new Map(leeTemario(raiz).map((b) => [b.id, []]));
  for (const a of lista(raiz, "fichas")) suyas.set(path.basename(a, ".md"), cabecera(a)[0].confunde ?? []);
  for (const [de, l] of suyas) for (const [con, dice] of l) if (!suyas.get(con)?.some(([x]) => x === de)) van.set(con, [...(van.get(con) ?? []), { de, dice }]);
  for (const [k, l] of van) van.set(k, l.sort((a, b) => DE_SU_LUGAR.test(a.dice) - DE_SU_LUGAR.test(b.dice)).map(({ de, dice }) => ({ de, dice: texto(dice, true) })));
  return van;
}

/** Complemento de Vite: "virtual:catalogo", los símbolos del Índice y cada ficha por separado, para que la app abra rápido. */
export function complementoContenido(raiz) {
  const CAT = "\0virtual:catalogo", FI = "\0virtual:ficha/", SIM = "\0virtual:simbolos";
  let otras = null;
  return {
    name: "alejandria-contenido",
    resolveId(id) {
      if (id === "virtual:catalogo") return CAT;
      if (id === "virtual:simbolos") return SIM;
      if (id.startsWith("virtual:ficha/")) return "\0" + id;
    },
    load(id) {
      if (id === CAT) {
        const t = todo(raiz), hechas = new Map(t.fichas.map((f) => [f.id, f]));
        const fichas = t.temario.map((b) => (hechas.has(b.id) ? resumen(hechas.get(b.id)) : { ...b, escrita: false, cita: [], en: "", simbolos: [], alias: [], cotidianas: [], formas: [], funciones: [], preguntas: [], respuesta: "", respuestaLlana: "", clases: 0, partes: [], problemas: [], ejercicios: [] }));
        const cargas = t.fichas.map((f) => `${JSON.stringify(f.id)}:()=>import(${JSON.stringify("virtual:ficha/" + f.id)})`).join(",");
        return `export const fichas=${JSON.stringify(fichas)};export const capitulos=${JSON.stringify(t.capitulos)};export const guias=${JSON.stringify(t.guias)};export const historias=${JSON.stringify(t.historias)};export const dinamicas=${JSON.stringify(t.dinamicas)};export const diseno=${JSON.stringify(t.diseno)};export const sentidos=${JSON.stringify(SENTIDOS)};export const edicionLohr=${LOHR.edicion};export const lohr=${JSON.stringify(Object.keys(LOHR.temas).map((k) => ({ clave: k, tema: LOHR.temas[k], ...LOHR.secciones[k] })))};export const cargas={${cargas}};`;
      }
      if (id === SIM) return `export default ${JSON.stringify(simbolos(todo(raiz).fichas))}`;
      if (id.startsWith(FI)) { const x = id.slice(FI.length); otras ??= comparadas(raiz); return `export default ${JSON.stringify({ ...compilaFicha(path.join(raiz, "contenido/fichas", x + ".md"), leeTemario(raiz)), comparada: otras.get(x) ?? [] })}`; }
    },
    configureServer(s) { s.watcher.add(path.join(raiz, "contenido")); },
    handleHotUpdate({ file, server }) {
      if (!file.includes(`${path.sep}contenido${path.sep}`)) return;
      otras = null;
      server.moduleGraph.invalidateAll();
      server.ws.send({ type: "full-reload" });
      return [];
    },
  };
}
