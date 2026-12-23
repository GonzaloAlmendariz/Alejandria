import katex from "katex";
import { anima, boton, el, fila } from "../../../src/figuras/kit";

/** Un recorrido es una figura contada por pasos.
 *  El dibujo es una función del avance `t`: 0 es el estado inicial, 1 el primer paso terminado, y así.
 *  Por eso se puede parar, retroceder y volver a mirar, y cada paso queda quieto y completo. */
export type Paso = {
  titulo: string;
  /** Lo que pasa en este paso, con los números de ahora. Siempre a la vista. */
  dice: () => string;
  /** La parte de la fórmula que este paso dibuja: el nombre usado en \parte{nombre}{...}. */
  parte?: string;
  ms?: number;
};
export type Recorrido = { figura: HTMLElement; mandos: HTMLElement; t: () => number; ir: (t: number) => void; corre: (hasta: number) => void; refresca: () => void };

/** Cuánto lleva hecho el paso que va del estado k al k + 1. */
export const fase = (t: number, k: number) => Math.min(1, Math.max(0, t - k));
export const suave = (u: number) => u * u * (3 - 2 * u);
export const entre = (a: number, b: number, u: number) => a + (b - a) * u;
/** Reparte un paso entre varias piezas que salen una detrás de otra. */
export const turno = (u: number, i: number, n: number, solape = 0.6) => { const d = 1 / (1 + (n - 1) * (1 - solape)); return suave(Math.min(1, Math.max(0, (u - i * d * (1 - solape)) / d))); };

export function recorrido(raiz: HTMLElement, o: { donde: string; titulo: string; entrada: string; formula: string[]; lee: string; pasos: Paso[]; dibuja: (t: number) => void }): Recorrido {
  const s = el("section", "rec", "", raiz), fin = o.pasos.length - 1;
  const cab = el("header", "rec-cab", `<p class="menor">${o.donde}</p><h2>${o.titulo}</h2><p class="entrada">${o.entrada}</p>`, s);
  cab.id = o.titulo.toLowerCase().replace(/\W+/g, "-");
  const ec = el("div", "rec-ec", "", s), esc = el("div", "escena rec-esc", "", s), lista = el("ol", "rec-pasos", "", s);
  for (const f of o.formula) el("div", "ec", katex.renderToString(f, { displayMode: true, output: "html", strict: false, trust: true, macros: { "\\parte": "\\htmlData{parte=#1}{#2}" } }), ec);
  ec.setAttribute("role", "group");
  ec.setAttribute("aria-label", `La fórmula se lee: ${o.lee}`);
  el("p", "mano lee", o.lee, ec);

  const fijo = el("div", "rec-fijo", "", esc), figura = el("div", "figura", "", fijo), ahora = el("p", "dice ahora", "", fijo), guia = el("div", "avance", "", fijo), mandos = el("div", "figura", "", fijo);
  ahora.setAttribute("aria-live", "polite");
  let t = 0, para = () => {}, antes = -1;
  const f = fila(guia);
  const sig = boton(f, "", () => (t >= fin ? (ir(0), corre(1)) : corre(Math.floor(t + 1e-6) + 1)), true);
  const atras = boton(f, "Atrás", () => { para(); ir(Math.max(0, Math.ceil(t - 1e-6) - 1)); });
  const todo = boton(f, "Ver el final", () => { para(); ir(fin); });
  const reg = el("div", "avance-regla", "", guia), i = el("input", "", "", reg), marcas = el("div", "avance-marcas", o.pasos.map(() => "<i></i>").join(""), reg);
  i.type = "range"; i.min = "0"; i.max = String(fin); i.step = "0.01"; i.setAttribute("aria-label", `Avance de la figura: ${o.titulo}`);
  i.addEventListener("input", () => { para(); ir(Number(i.value)); });
  // Las flechas del teclado van de paso en paso; arrastrando se ve el movimiento entero.
  i.addEventListener("keydown", (e) => { const d = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[e.key]; if (!d) return; e.preventDefault(); para(); ir(Math.min(fin, Math.max(0, d > 0 ? Math.floor(t + 1e-6) + 1 : Math.ceil(t - 1e-6) - 1))); });

  const items = o.pasos.map((p, k) => { const li = el("li", "", "", lista), b = el("button", "", `<span class="oct" aria-hidden="true">${k + 1}</span><span><b>${p.titulo}</b><span class="que"></span></span>`, li); b.type = "button"; b.addEventListener("click", () => corre(k)); return { li, b, que: b.querySelector<HTMLElement>(".que")! }; });
  const partes = [...ec.querySelectorAll<HTMLElement>("[data-parte]")];
  partes.forEach((e) => { const k = o.pasos.findIndex((p) => p.parte?.split(" ").includes(e.dataset.parte!)); if (k >= 0) { e.classList.add("toca"); e.addEventListener("click", () => corre(k)); } });

  const escribe = () => items.forEach((x, k) => { x.que.innerHTML = o.pasos[k].dice(); });
  const pinta = () => {
    const k = Math.min(fin, Math.ceil(t - 0.02));
    o.dibuja(t);
    i.value = String(t); i.setAttribute("aria-valuetext", `Paso ${k + 1} de ${fin + 1}: ${o.pasos[k].titulo}`);
    if (k === antes) return;
    antes = k;
    items.forEach((x, j) => { if (j === k) x.b.setAttribute("aria-current", "step"); else x.b.removeAttribute("aria-current"); });
    ahora.innerHTML = `<b>${o.pasos[k].titulo}.</b> ${o.pasos[k].dice()}`;
    const viva = (o.pasos[k].parte ?? "").split(" ");
    partes.forEach((e) => e.classList.toggle("viva", viva.includes(e.dataset.parte!)));
    [...marcas.children].forEach((m, j) => m.classList.toggle("hecha", j <= k));
    sig.textContent = k >= fin ? "Volver a empezar" : "Siguiente paso";
    atras.disabled = k === 0; todo.disabled = k >= fin;
  };
  function ir(x: number) { t = x; pinta(); }
  function corre(hasta: number) {
    para();
    const de = t, a = Math.min(fin, hasta), ms = Math.min(4200, Math.abs(a - de) * (o.pasos[Math.max(1, a)].ms ?? 1300));
    if (a < de) return ir(a);
    para = anima(ms, (u) => ir(u === 1 ? a : de + (a - de) * u));
  }
  return { figura, mandos, t: () => t, ir, corre, refresca: () => { escribe(); antes = -1; pinta(); } };
}
