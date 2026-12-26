import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BANCO } from "../src/ejercicios/banco.mjs";
import { GEMELOS } from "../src/ejercicios/gemelos.mjs";
import { seMuestra, variante } from "../src/ejercicios/variantes";
import { contextoDe } from "../src/avance/repaso";
import { CUENTAS } from "../src/comun/cuentas";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
// @ts-expect-error módulo de construcción sin tipos
import { partes, voz } from "../scripts/voz.mjs";
import parecidos from "../contenido/parecidos.json";
import casos from "../contenido/casos.json";
import { METODOS } from "../src/guias/programa";
import type { Capitulo, Ficha } from "../src/tipos";

const raiz = path.resolve(import.meta.dirname, "..");
const { temario, fichas, capitulos } = todo(raiz) as { temario: { id: string; cap: number; completa: boolean; necesita: string[]; mejor: string[] }[]; fichas: Ficha[]; capitulos: Capitulo[] };
const ids = new Set(temario.map((t) => t.id)), llano = (h: string) => h.replace(/<annotation[\s\S]*?<\/annotation>/g, "").replace(/<[^>]+>/g, " ");
const figuras = (cap: number) => { const r = path.join(raiz, `src/figuras/cap${String(cap).padStart(2, "0")}.ts`); return fs.existsSync(r) ? [...fs.readFileSync(r, "utf8").matchAll(/export const (\w+): Figura/g)].map((m) => m[1].replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)) : []; };

describe("temario", () => {
  it("cada capítulo tiene su archivo y su dibujo, y ninguna ficha pide algo de más adelante", () => {
    const nums = [...new Set(temario.map((t) => t.cap))].sort((a, b) => a - b);
    expect(capitulos.map((c) => c.n).sort((a, b) => a - b)).toEqual(nums);
    expect(nums.slice(0, 20)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    for (const n of nums) expect(fs.existsSync(path.join(raiz, `src/figuras/portadas/${String(n).padStart(2, "0")}.svg`)), `dibujo del capítulo ${n}`).toBe(true);
    const orden = new Map(temario.map((t, i) => [t.id, i]));
    for (const t of temario) for (const n of t.necesita) { expect(ids.has(n), `${t.id} pide ${n}`).toBe(true); expect(orden.get(n)!, `${t.id} pide ${n}`).toBeLessThan(orden.get(t.id)!); }
    for (const t of temario) for (const n of t.mejor) expect(ids.has(n), `${t.id} menciona ${n}`).toBe(true);
  });
});

it("los capítulos abren con párrafos que presentan el tema", () => {
  const breves = capitulos.filter((c) => (c.texto?.match(/<p>/g) ?? []).length < 2).map((c) => c.n);
  expect(breves).toEqual([]);
});

it("no queda ninguna marca del formato a la vista", () => {
  for (const f of fichas) {
    expect(JSON.stringify(f).includes(":::"), f.id).toBe(false);
    for (const p of f.secciones.flatMap((s) => s.problemas ?? [])) expect(p.titulo, f.id).not.toMatch(/[$*[\]]/);
  }
  for (const c of capitulos) expect(JSON.stringify(c).includes(":::"), `capítulo ${c.n}`).toBe(false);
});

it("las soluciones nombran la opción correcta, no su lugar en el archivo", () => {
  for (const f of fichas) for (const p of f.secciones.flatMap((s) => s.problemas ?? [])) if (p.opciones) expect(llano(p.solucion).trim(), `${f.id}: ${p.titulo}`).not.toMatch(/^(El|La) (primer|segund|tercer|cuart|últim)[oa]\b|\b[Ee]n el (segundo|tercero)\b/);
});

it("ninguna solución, pista ni explicación empieza como lista numerada", () => {
  // "480." al comienzo se convierte en una lista y en pantalla se lee "1."
  for (const f of fichas) for (const p of f.secciones.flatMap((s) => s.problemas ?? [])) for (const t of [p.solucion, ...p.pistas, p.respuesta?.dice ?? "", ...p.errores.map((e) => e.dice), ...(p.opciones ?? []).map((o) => o.dice)]) expect(t.trim(), `${f.id}: ${p.titulo}`).not.toMatch(/^<ol/);
});

it("los símbolos ya explicados van aparte y ninguno se repite en la misma ficha", () => {
  const notas = fichas.flatMap((f) => f.secciones.filter((s) => s.tipo === "notacion").map((s) => ({ id: f.id, s })));
  expect(notas.filter(({ s }) => s.previas).length).toBeGreaterThan(20);
  for (const { id, s } of notas) {
    expect(s.html, id).not.toContain("fichas anteriores");
    const letras = [...s.filas!, ...(s.previas ?? [])].map((x) => x[0]);
    expect(letras.filter((x, i) => letras.indexOf(x) !== i), id).toEqual([]);
  }
});

it("lo que un problema da por sabido se puede mostrar fuera de su ficha", () => {
  const apoyo = /\b(del?|en el) (mismo )?ejemplo\b|^(con|en) (esos?|esa|ese) mism|^mismo caso|\bcon esos números\b|^con (la|los|las) mism[ao]s? |\bteorema \([a-e]\)|\b(con|usa|en) \([a-e]\)/i, faltan: string[] = [], dan: string[] = [];
  for (const f of fichas) for (const [k, p] of (f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? []).entries()) {
    if (apoyo.test(llano(p.html).replace(/\s+/g, " ").trim()) && !p.contexto && !p.datos) faltan.push(`${f.id} ${k + 1}`);
    if (p.datos && p.respuesta && llano(p.datos).split(/[^\d.\-]+/).map((x) => x.replace(/\.$/, "")).includes(String(p.respuesta.valor))) dan.push(`${f.id} ${k + 1}`);
    for (const c of contextoDe(f, p)) expect("p" in c ? c.p : c.s, `${f.id} ${k + 1}`).toBeTruthy();
  }
  expect(faltan, "van en contenido/contexto.yml").toEqual([]);
  expect(dan, "los datos traen la respuesta").toEqual(["dos-etapas 1", "proyeccion 1"]); // en estos dos el número coincide y es otro dato
});

it("los conceptos parecidos en un mismo caso están completos y ninguna ficha tiene dos", () => {
  const suyas = parecidos.flatMap((g) => g.fichas);
  expect(new Set(suyas).size).toBe(suyas.length);
  for (const g of parecidos) {
    expect(g.fichas.every((id) => fichas.some((f) => f.id === id)), g.id).toBe(true);
    expect(g.respuestas[g.bien], g.id).toBeTruthy();
    for (const f of g.filas) {
      expect([f.valores.length, f.de.length, f.a.length], f.nombre).toEqual(Array(3).fill(g.opciones.length));
      expect(Math.min(...f.de) >= g.escala.desde && Math.max(...f.a) <= g.escala.hasta, f.nombre).toBe(true);
    }
  }
});

it("los símbolos de la cabecera se escriben con letras, no con órdenes de LaTeX", () => {
  for (const f of fichas) expect(f.simbolos.filter((x) => /[\\{}$]/.test(x) && !x.includes("e^{")), f.id).toEqual([]);
});

it("cada caso para elegir el método tiene un dato que decide, tres métodos y una explicación por respuesta", () => {
  expect(new Set(casos.map((c) => c.id)).size).toBe(casos.length);
  for (const c of casos) {
    expect(c.caso.match(/\[[^\]]+\]/g), c.id).toHaveLength(1);
    expect(new Set([c.metodo, ...c.otros.map((o) => o.metodo)]).size, c.id).toBe(3);
    expect([c.porque, ...c.otros.map((o) => o.dice)].every(Boolean), c.id).toBe(true);
    const f = fichas.find((f) => f.id === c.ficha)!;
    // Un caso no se adelanta a la ficha que enseña su método, salvo la varianza de una diferencia, que se usa antes de demostrarse.
    if (c.ficha !== "var-combinacion") expect(Math.min(...c.caps), c.id).toBeGreaterThanOrEqual(f.cap);
  }
});

it("un método se llama igual en los casos y en la guía", () => {
  const nombres = Object.values(METODOS).map(([titulo]) => titulo);
  for (const ficha of ["rd", "did", "emparejar", "ofrecido"]) expect(nombres).toContain(casos.find((c) => c.ficha === ficha)!.metodo);
});

describe.each(fichas.map((f) => [f.id, f] as const))("%s", (_, f) => {
  const tipos = f.secciones.map((s) => s.tipo), ps = f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [];
  it("dice en qué consiste, en pocas palabras", () => {
    expect(f.respuestaLlana.split(/\s+/).length, f.respuestaLlana).toBeLessThanOrEqual(30);
    expect(f.en && f.preguntas.length).toBeTruthy();
  });
  it("tiene todas sus partes, o se declara borrador", () => {
    if (f.borrador) return expect(f.falta).toBeTruthy();
    const pide = f.completa ? ["notacion", "supuestos", "teorema", "demostracion", "ejemplo", "problemas", "novale", "lecturas", "explica"] : ["idea", "problemas", "novale", "lecturas"];
    for (const p of pide) expect(tipos, `falta ${p}`).toContain(p);
    expect(ps.length).toBeGreaterThanOrEqual(f.completa ? 4 : 2);
    if (f.completa) { expect(f.figura).toBeTruthy(); expect(f.apuesta).toBeTruthy(); expect(f.secciones.find((s) => s.tipo === "demostracion")!.partes!.length).toBeGreaterThan(1); }
  });
  it("sus figuras, calculadora, términos y ejercicios existen", () => {
    for (const x of [f.figura, ...f.secciones.map((s) => s.figura)].filter((v) => v !== undefined && v !== "")) { if (x.startsWith("recorrido-")) expect(fs.existsSync(path.join(raiz, `src/figuras/recorridos/${x.slice(10)}.ts`)), x).toBe(true); else expect(figuras(f.cap)).toContain(x); }
    if (f.calculadora) expect(CUENTAS).toHaveProperty(f.calculadora);
    for (const [, t] of JSON.stringify(f).matchAll(/data-termino=\\"([^"\\]+)/g)) expect(ids.has(t), `término ${t}`).toBe(true);
    for (const l of f.secciones.flatMap((s) => [...(s.lados ?? []), ...(s.partes ?? []).flatMap((p) => p.lados)])) if (l.ficha) expect(ids.has(l.ficha), `usa ${l.ficha}`).toBe(true);
    for (const c of f.confunde) expect(ids.has(c.con)).toBe(true);
    for (const e of f.ejercicios) expect(BANCO.some((b) => b.id === e), e).toBe(true);
  });
  it("cada problema se puede responder y sus errores no chocan con la respuesta", () => {
    for (const p of ps) {
      expect(p.solucion).toBeTruthy();
      if (p.opciones) { expect(p.opciones.length).toBeGreaterThan(1); for (const o of p.opciones) expect(o.dice, `${p.titulo}: opción sin explicación`).toBeTruthy(); }
      if (p.respuesta) for (const e of p.errores) expect(Math.abs(e.valor - p.respuesta.valor), `${p.titulo}: ${e.valor}`).toBeGreaterThan(p.respuesta.tol);
    }
  });
});

describe("capítulos", () => {
  it.each(capitulos.map((c) => [c.n, c] as const))("el %i tiene pregunta, prueba de entrada y figuras que existen", (n, c) => {
    expect(c.pregunta).toBeTruthy();
    expect(c.entrada.length).toBeGreaterThanOrEqual(4);
    for (const q of c.entrada) { expect(ids.has(q.ficha), q.ficha).toBe(true); expect(q.o.length).toBeGreaterThanOrEqual(3); expect(q.x).toBeTruthy(); }
    for (const s of c.secciones) if (s.tipo === "figura") expect(figuras(n)).toContain(s.figura);
  });
});

describe("escritura", () => {
  const archivos = ["contenido/fichas", "contenido/capitulos", "contenido/guias", "contenido/historias", "contenido/laboratorio"].flatMap((d) => { const r = path.join(raiz, d); return fs.existsSync(r) ? fs.readdirSync(r).map((a) => path.join(r, a)) : []; });
  it.each(archivos.map((a) => [path.basename(a), a] as const))("%s respeta el estilo", (_, a) => {
    const t = fs.readFileSync(a, "utf8").replace(/```[\s\S]*?```/g, "").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, "");
    expect(t.match(/\p{Extended_Pictographic}/u)?.[0]).toBeUndefined();
    expect(t.match(/.{0,30}[·—«»“”].{0,30}/)?.[0]).toBeUndefined();
    expect(t.match(/\b\d+,\d{1,2}\b(?!\d)/)?.[0], "decimales con punto").toBeUndefined();
  });
  it("ningún texto dibujado deja marcas sin convertir", () => { for (const f of fichas) expect(llano(JSON.stringify(f)).match(/@@\d|@lohr|\[\[[a-z]/)?.[0], f.id).toBeUndefined(); });
});

describe("banco de ejercicios", () => {
  it.each([...BANCO.filter((b) => seMuestra(b.id)), ...GEMELOS].map((b) => b.id))("%s da variantes completas", (id) => {
    for (let s = 1; s < 30; s++) { const v = variante(id, s); expect(Number.isFinite(v.valor)).toBe(true); expect(v.enunciado + v.plantilla.solucion(v.p, v.c).join(" ")).not.toMatch(/undefined|NaN|\[object/); }
  });
});

it("las notas a mano son pocas y cortas", () => {
  const raizContenido = path.resolve(import.meta.dirname, "../contenido"), malas: string[] = [];
  for (const a of fs.readdirSync(raizContenido, { recursive: true }) as string[]) {
    if (!a.endsWith(".md")) continue;
    const t = fs.readFileSync(path.join(raizContenido, a), "utf8");
    for (const [, b] of t.matchAll(/^(?::::anota|formula: \|)\n([\s\S]*?)^(?::::|\w+:)/gm)) {
      const notas = [...b.matchAll(/^\s*\d (?:arriba|abajo|derecha) \| (.+)$/gm)].map((m) => m[1]);
      if (notas.length > 5) malas.push(`${a}: ${notas.length} notas juntas`);
      for (const n of notas) if (n.replace(/\$[^$]+\$/g, "x").split(/\s+/).length > 12 || /[.]$/.test(n)) malas.push(`${a}: "${n}"`);
    }
  }
  expect(malas).toEqual([]);
});

it("cada cuadro Usa con letra encuentra ese resultado en la otra ficha", () => {
  const porId = new Map(fichas.map((f) => [f.id, f]));
  for (const f of fichas) for (const s of f.secciones) for (const l of [...(s.lados ?? []), ...(s.partes ?? []).flatMap((p) => p.lados)]) {
    if (!l.que || l.que === "ficha") continue;
    expect(porId.get(l.ficha!)?.secciones.find((x) => x.tipo === "teorema")?.partes?.some((p) => p.titulo.startsWith(`${l.que}. `)), `${f.id} usa ${l.ficha} ${l.que}`).toBe(true);
  }
});

it("toda fórmula principal dice cómo se lee", () => {
  expect(fichas.filter((f) => f.formula && !f.formula.includes("anota-lee")).map((f) => f.id)).toEqual([]);
});

it("una nota empieza por su parte para quien la escucha, y calla si no sabe decirla", () => {
  expect([["V(X)"], ["1-\\frac nN"], ["\\hat\\theta"], ["P(A\\mid B)"], ["(b-1)"], ["N(N-1)"], ["\\sum_h"], ["\\ln"], ["P(1-P)"]].map(([t]) => voz(t))).toEqual(["V de X", "1 menos n entre N", "theta estimado", "P de A dado B", "", "", "suma de h", "", ""]);
  expect(partes("\\n{1}{\\frac1{N-1}}\\n{2}{y_i}")).toEqual({ 1: "\\frac1{N-1}", 2: "y_i" });
  expect(fichas.find((f) => f.id === "varianzas")!.formula).toContain('<span class="oculto">V de X: </span>');
});

it("un enlace a otra ficha usa [[id|texto]] y no una dirección suelta, que saca de la app", () => {
  const mal = fs.readdirSync(path.join(raiz, "contenido"), { recursive: true, encoding: "utf8" }).filter((r) => r.endsWith(".md"))
    .flatMap((r) => [...fs.readFileSync(path.join(raiz, "contenido", r), "utf8").matchAll(/\]\(([\w-]+)\)/g)].filter((m) => ids.has(m[1])).map((m) => `${r}: ${m[1]}`));
  expect(mal).toEqual([]);
});
