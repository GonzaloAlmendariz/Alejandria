import katex from "katex";
import { anima, boton, C, el, fila, FIGURA, filete, pol, tocable, type P2 } from "./kit";

/** Un recorrido es una figura contada por pasos.
 *  El dibujo es una función del avance `t`: 0 es el estado inicial, 1 el primer paso terminado, y así.
 *  Por eso se puede parar, retroceder y volver a mirar, y cada paso queda quieto y completo. */
export type Paso = {
  titulo: string;
  /** Lo que pasa en este paso, con los números de ahora. Siempre a la vista. */
  dice: () => string;
  /** La parte de la fórmula que este paso dibuja: el nombre usado en \parte{nombre}{...}. */
  parte?: string;
  /** Cuántas cosas pasan, una después de otra. Cada una dura el tiempo FIGURA. */
  acciones?: number;
};
export type Recorrido = { figura: HTMLElement; mandos: HTMLElement; t: () => number; ir: (t: number) => void; corre: (hasta: number) => void; refresca: () => void };

/** Cuánto lleva hecho el paso que va del estado k al k + 1. */
export const fase = (t: number, k: number) => Math.min(1, Math.max(0, t - k));
export const suave = (u: number) => u * u * (3 - 2 * u);
export const entre = (a: number, b: number, u: number) => a + (b - a) * u;
/** Reparte un paso entre varias piezas que salen una detrás de otra. */
export const turno = (u: number, i: number, n: number, solape = 0.6) => { const d = 1 / (1 + (n - 1) * (1 - solape)); return suave(Math.min(1, Math.max(0, (u - i * d * (1 - solape)) / d))); };

/** Una casa es siempre un hogar; un octágono, siempre un promedio. No comparten forma. */
export const casita = (x: number, y: number, a: number, f: string, e: string = filete) => pol([[x - a, y + a], [x - a, y - a * 0.2], [x, y - a * 1.1], [x + a, y - a * 0.2], [x + a, y + a]], f, e);
export const octagono = (x: number, y: number, r: number, f: string, e = "") => { const R = r / Math.cos(Math.PI / 8); return pol([...Array(8).keys()].map((k): P2 => { const g = Math.PI / 8 + (k * Math.PI) / 4; return [x + R * Math.cos(g), y + R * Math.sin(g)]; }), f, e); };
/** El contorno punteado de lo que estuvo ahí. */
export const huella = `stroke="${C.tinta}" stroke-width="1.2" stroke-dasharray="3 4"`;

type Texto = string | (() => string);
const deja = (x: Texto) => (typeof x === "string" ? x : x());

/** `nombre` se lee en voz alta. La fórmula y su lectura pueden ser funciones si cambian con los mandos. */
export function recorrido(raiz: HTMLElement, o: { nombre: string; formula: Texto[]; lee: Texto; pasos: Paso[]; dibuja: (t: number) => void }): Recorrido {
  const s = el("div", "rec", "", raiz), fin = o.pasos.length - 1;
  const ec = el("div", "rec-ec", "", s), esc = el("div", "escena rec-esc", "", s), lista = el("ol", "rec-pasos", "", s);
  ec.setAttribute("role", "group");
  let partes: HTMLElement[] = [], escrita = "";
  const formula = () => {
    const f = o.formula.map(deja), lee = deja(o.lee), toda = f.join() + lee;
    if (toda === escrita) return;
    escrita = toda;
    ec.innerHTML = f.map((x) => `<div class="ec">${katex.renderToString(x, { displayMode: true, output: "html", strict: false, trust: true, macros: { "\\parte": "\\htmlData{parte=#1}{#2}" } })}</div>`).join("") + `<p class="mano lee">${lee}</p>`;
    ec.setAttribute("aria-label", `La fórmula se lee: ${lee}`);
    partes = [...ec.querySelectorAll<HTMLElement>("[data-parte]")];
    // Tocar una parte lleva al paso que la dibuja. Con teclado se llega por la lista de pasos.
    partes.forEach((e) => { const k = o.pasos.findIndex((p) => p.parte?.split(" ").includes(e.dataset.parte!)); if (k >= 0) { e.classList.add("toca"); e.addEventListener("click", (v) => { v.stopPropagation(); corre(k); }); } });
  };

  const fijo = el("div", "rec-fijo", "", esc), figura = el("div", "figura", "", fijo), ahora = el("p", "dice ahora", "", fijo), guia = el("div", "avance", "", fijo), mandos = el("div", "figura", "", fijo);
  ahora.setAttribute("aria-live", "polite");
  let t = 0, para = () => {}, antes = -1;
  const f = fila(guia);
  const sig = boton(f, "", () => (t >= fin ? (ir(0), corre(1)) : corre(Math.floor(t + 1e-6) + 1)), true);
  const atras = boton(f, "Atrás", () => { para(); ir(Math.max(0, Math.ceil(t - 1e-6) - 1)); });
  const todo = boton(f, "Ver el final", () => { para(); ir(fin); });
  const reg = el("div", "avance-regla", "", guia), i = el("input", "", "", reg), marcas = el("div", "avance-marcas", o.pasos.map(() => "<i></i>").join(""), reg);
  i.type = "range"; i.min = "0"; i.max = String(fin); i.step = "0.01"; i.setAttribute("aria-label", `Avance de la figura: ${o.nombre}`);
  i.addEventListener("input", () => { para(); ir(Number(i.value)); });
  tocable(i);
  // Las flechas del teclado van de paso en paso; arrastrando se ve el movimiento entero.
  i.addEventListener("keydown", (e) => { const d = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[e.key]; if (!d) return; e.preventDefault(); para(); ir(Math.min(fin, Math.max(0, d > 0 ? Math.floor(t + 1e-6) + 1 : Math.ceil(t - 1e-6) - 1))); });

  const items = o.pasos.map((p, k) => { const li = el("li", "", "", lista), b = el("button", "", `<span class="oct" aria-hidden="true">${k + 1}</span><span><b>${p.titulo}</b><span class="que"></span></span>`, li); b.type = "button"; b.addEventListener("click", () => corre(k)); return { li, b, que: b.querySelector<HTMLElement>(".que")! }; });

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
    const de = t, a = Math.min(fin, hasta), ms = Math.min(4, Math.abs(a - de) * (o.pasos[Math.max(1, a)].acciones ?? 1)) * FIGURA;
    if (a < de) return ir(a);
    para = anima(ms, (u) => ir(u === 1 ? a : de + (a - de) * u));
  }
  return { figura, mandos, t: () => t, ir: (x) => { para(); ir(x); }, corre, refresca: () => { formula(); escribe(); antes = -1; pinta(); } };
}
