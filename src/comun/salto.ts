/** Los saltos dentro de una página: a una sección, a un paso, y de vuelta al renglón que se leía. */
import { quieto } from "./piezas";
import { acabaPartes } from "./ritmo";

/** De dónde se saltó: el primer renglón a la vista y a qué altura estaba. */
export type Lugar = { e: HTMLElement; y: number };
export type Salto = { de: Lugar; a: string; lejos: boolean };

/** Debajo de las dos barras fijas. */
const TOPE = 130;
const RENGLON = "p,li,h1,h3,dt,tr,pre,.ec,.anota-ec,.escena";

function lugar(): Lugar | null {
  const e = [...document.querySelectorAll<HTMLElement>(RENGLON.split(",").map((x) => `main ${x}`).join())].find((x) => { const r = x.getBoundingClientRect(); return r.height > 0 && r.bottom > TOPE; });
  return e ? { e, y: e.getBoundingClientRect().top } : null;
}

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
  const de = lugar(), lejos = Math.abs(e.getBoundingClientRect().top) > innerHeight;
  if (de) dispatchEvent(new CustomEvent<Salto>("salto", { detail: { de, a: id, lejos } }));
  llega(e);
}

/** Vuelve al mismo renglón, a la misma altura. */
export function vuelve({ e, y }: Lugar) {
  if (!e.isConnected) return;
  scrollBy({ top: e.getBoundingClientRect().top - y, behavior: "instant" });
  sigueDesde(e);
}
