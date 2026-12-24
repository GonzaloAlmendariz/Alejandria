/** Los saltos dentro de una página: a una sección, a un paso, y de vuelta al renglón que se leía. */
import { quieto } from "./piezas";
import { acabaPartes, ponRenglon, renglon, type Lugar } from "./ritmo";

export type Salto = { /** El renglón que se leía. */ de: Lugar; a: string; lejos: boolean };

/** El teclado sigue desde donde se llegó y no desde el botón. */
function sigueDesde(e: HTMLElement) {
  if (!e.matches("button,a,input,summary,[tabindex]")) e.tabIndex = -1;
  e.focus({ preventScroll: true });
}

let suelta = () => {};
/** Mantiene la llegada en su sitio mientras lo de arriba termina de acomodarse. Se suelta con el primer gesto. */
function sostiene(e: HTMLElement, instantaneo: boolean) {
  suelta();
  let quieta = instantaneo;
  const pon = () => { if (quieta && e.isConnected) e.scrollIntoView({ block: "start", behavior: "instant" }); };
  const mira = new ResizeObserver(pon), GESTOS = ["wheel", "touchstart", "pointerdown", "keydown"] as const, llego = () => { quieta = true; pon(); };
  const n = setTimeout(() => { if (!quieta) llego(); quita(); }, 1500);
  const quita = () => { mira.disconnect(); clearTimeout(n); removeEventListener("scrollend", llego); GESTOS.forEach((g) => removeEventListener(g, quita)); suelta = () => {}; };
  suelta = quita;
  if (!instantaneo) addEventListener("scrollend", llego, { once: true });
  mira.observe(document.body);
  GESTOS.forEach((g) => addEventListener(g, quita, { passive: true }));
}

/** Hasta dos pantallas se desplaza. Más lejos cambia de una vez y el título de llegada se marca. */
export function llega(e: HTMLElement) {
  acabaPartes();
  const lejos = Math.abs(e.getBoundingClientRect().top) > 2 * innerHeight, deUnaVez = lejos || quieto();
  e.scrollIntoView({ block: "start", behavior: deUnaVez ? "instant" : "smooth" });
  sostiene(e, deUnaVez);
  if (lejos) { e.classList.remove("llegada"); void e.offsetWidth; e.classList.add("llegada"); setTimeout(() => e.classList.remove("llegada"), 1000); }
  sigueDesde(e.querySelector<HTMLElement>("h2,h3") ?? e);
}

export function baja(id: string) {
  const e = document.getElementById(id);
  if (!e) return;
  acabaPartes();
  const de = renglon(), lejos = Math.abs(e.getBoundingClientRect().top) > innerHeight;
  if (de) dispatchEvent(new CustomEvent<Salto>("salto", { detail: { de, a: id, lejos } }));
  llega(e);
}

/** Vuelve al mismo renglón, a la misma altura. */
export function vuelve(l: Lugar) {
  suelta();
  ponRenglon(l);
  if (l.e.isConnected) sigueDesde(l.e);
}
