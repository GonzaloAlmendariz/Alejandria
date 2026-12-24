/** Los saltos dentro de una página: a una sección, a un paso, y de vuelta al renglón que se leía. */
import { quieto } from "./piezas";
import { acabaPartes, ponRenglon, renglon, type Lugar } from "./ritmo";

export type Salto = { /** El renglón que se leía. */ de: Lugar; a: string; lejos: boolean };

/** El teclado sigue desde donde se llegó y no desde el botón. */
function sigueDesde(e: HTMLElement) {
  if (!e.matches("button,a,input,summary,[tabindex]")) e.tabIndex = -1;
  e.focus({ preventScroll: true });
}

/** Hasta dos pantallas se desplaza. Más lejos cambia de una vez y el título de llegada se marca. */
export function llega(e: HTMLElement) {
  acabaPartes();
  const lejos = Math.abs(e.getBoundingClientRect().top) > 2 * innerHeight;
  e.scrollIntoView({ block: "start", behavior: lejos || quieto() ? "instant" : "smooth" });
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
  ponRenglon(l);
  if (l.e.isConnected) sigueDesde(l.e);
}
