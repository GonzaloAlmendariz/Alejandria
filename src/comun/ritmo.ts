import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { dia } from "../avance/eventos";
import { sigueCamino, type Parada } from "./camino";
import { reabre } from "./reapertura";

/* Lo que hace que leer no se corte: volver a donde ibas y no acomodar una ficha larga de un solo golpe. */

/** Cuando el navegador tenga un rato libre. Safari no tiene requestIdleCallback. */
export const enUnRato = (f: (queda: () => number) => void): (() => void) => {
  if (typeof requestIdleCallback === "function") { const n = requestIdleCallback((d) => f(() => d.timeRemaining()), { timeout: 500 }); return () => cancelIdleCallback(n); }
  const n = setTimeout(() => f(() => 0), 30);
  return () => clearTimeout(n);
};

/* ---- Volver a donde ibas ---- */
type Recuerdo = { y?: number } & Record<string, unknown>;
const LUGAR = "alejandria-lugares";
/** La consulta desde otra app y una ficha en otra ventana no cambian dónde se reabre la app. */
const aparte = ["?consulta", "?otra"].includes(location.search);
const ULTIMO = "alejandria-ultimo";
let recuerdos: Record<string, Recuerdo> = {}, vuelta: ReturnType<typeof reabre> = null;
try {
  const deAntes = sessionStorage.getItem(LUGAR);
  recuerdos = JSON.parse(deAntes ?? "{}") as typeof recuerdos;
  // Sin nada de esta visita y sin una dirección pedida, la app se acaba de abrir.
  if (deAntes === null && !aparte && /^#?\/?$/.test(location.hash)) vuelta = reabre(localStorage.getItem(ULTIMO), Date.now(), VERSION_APP);
  if (vuelta) history.replaceState(null, "", vuelta.ruta);
} catch { /* sin almacenamiento */ }

/** Cada parada del historial tiene su clave: la misma ficha abierta dos veces recuerda dos lugares. */
function clave() {
  const k = (history.state as { k?: string } | null)?.k;
  if (k) return k;
  const nueva = crypto.randomUUID?.() ?? String(Math.random());
  history.replaceState({ k: nueva }, "");
  return nueva;
}
let aqui = clave(), hash = location.hash;
// Pedir la pantalla en la que ya se está, por ejemplo "Índice" en el Índice, borra la clave de la parada: se vuelve a poner para no perder el lugar.
addEventListener("popstate", () => { if (location.hash === hash && !(history.state as { k?: string } | null)?.k) history.replaceState({ k: aqui }, ""); });
if (vuelta) recuerdos[aqui] = vuelta.recuerdo;
let meta = recuerdos[aqui]?.y ?? 0;
const de = (k: string) => (recuerdos[k] ??= {});
const guarda = () => { if (!meta) de(aqui).y = scrollY; try { sessionStorage.setItem(LUGAR, JSON.stringify(recuerdos)); if (!aparte) localStorage.setItem(ULTIMO, JSON.stringify({ ruta: location.hash, t: Date.now(), version: VERSION_APP, recuerdo: de(aqui) })); } catch { /* sin almacenamiento */ } };
history.scrollRestoration = "manual";
addEventListener("pagehide", guarda);
document.addEventListener("visibilitychange", () => { if (document.hidden) guarda(); });

/** Se llama justo antes de cambiar de pantalla. */
export function cambia(antes: number) { const de0 = aqui, eraFicha = esFicha(hash); de(aqui).y = antes; aqui = clave(); hash = location.hash; meta = de(aqui).y ?? 0; anda(de0, Boolean(eraFicha) && !deCero); deCero = false; }

/* ---- El camino de la consulta ---- */
let deCero = false;
/** La próxima ficha empieza un camino nuevo: se llega a ella desde el buscador o el menú de la Mac. */
export const nuevoCamino = (r: string) => { deCero = !location.hash.endsWith(r); };
const esFicha = (h: string) => /^#\/ficha\/([^/]+)/.exec(h)?.[1];
const suyo = () => (de("camino").l ?? []) as Parada[], lugarEn = (k: string) => (de(k).n ?? 0) as number;
function anda(antes: string, sigue: boolean) {
  if (de(aqui).n === undefined) {
    de(aqui).n = antes === aqui ? 0 : lugarEn(antes) + 1;
    // Una parada nueva borra del historial las que estaban adelante: ya no se puede volver a ellas.
    de("camino").l = suyo().filter((p) => p.n < lugarEn(aqui));
  }
  const id = esFicha(hash);
  if (id) de("camino").l = sigueCamino(suyo(), { id, k: aqui, n: lugarEn(aqui) }, sigue ? antes : null);
}
anda(aqui, false);
/** Las fichas recorridas y el lugar de la actual en el historial. */
export const camino = () => ({ l: suyo(), n: lugarEn(aqui) });

/** Pone la página donde estaba y la sostiene mientras llegan las figuras, que le cambian el alto. */
export function ponLugar() {
  const y = meta;
  scrollTo({ top: y, behavior: "instant" });
  return y ? sostiene(() => scrollTo({ top: y, behavior: "instant" })) : () => {};
}
/** Abre la página en una de sus partes, salvo que se vuelva con Atrás: ahí manda el lugar donde se dejó. */
export function ponParte(id: string) {
  const pone = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
  if (meta || !document.getElementById(id)) return () => {};
  pone(); return sostiene(pone);
}
function sostiene(pone: () => void) {
  const mira = new ResizeObserver(pone), GESTOS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const quita = () => { mira.disconnect(); clearTimeout(n); GESTOS.forEach((g) => removeEventListener(g, suelta)); }, suelta = () => { meta = 0; quita(); };
  const n = setTimeout(suelta, 1500);
  mira.observe(document.body);
  GESTOS.forEach((g) => addEventListener(g, suelta, { passive: true }));
  return quita;
}

/** Como useState, pero al volver atrás a esta pantalla sigue como la dejaste. Con `siempre`, también al llegar por otro camino, mientras la app no se cierre. */
export function useRecuerdo<T>(nombre: string, inicial: T, siempre = false) {
  const [k] = useState(siempre ? "siempre" : aqui), [v, pon] = useState(() => (nombre in de(k) ? (de(k)[nombre] as T) : inicial));
  return [v, (x: T) => { de(k)[nombre] = x; pon(x); }] as const;
}

/** El día de hoy. Cambia solo si la app queda abierta de un día para otro. */
export function useHoy() {
  const [hoy, pon] = useState(() => dia(Date.now()));
  useEffect(() => {
    const f = () => pon(dia(Date.now())), r = setInterval(f, 60_000);
    addEventListener("focus", f); document.addEventListener("visibilitychange", f);
    return () => { clearInterval(r); removeEventListener("focus", f); document.removeEventListener("visibilitychange", f); };
  }, []);
  return hoy;
}

/** Lleva el foco a la pieza cuando cambia `paso`, para que el teclado y el lector de pantalla sigan ahí. Al abrir la pantalla no lo mueve. */
export function useFoco<T extends HTMLElement>(paso: unknown) {
  const ref = useRef<T>(null), antes = useRef(paso);
  useEffect(() => {
    if (antes.current === paso) return;
    antes.current = paso;
    const n = ref.current;
    if (!n) return;
    if (!n.matches("button,a,input")) n.tabIndex = -1;
    n.focus({ preventScroll: true });
    const r = n.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.7) n.scrollIntoView({ block: "start" });
  }, [paso]);
  return ref;
}

/* ---- Lo escrito y sin guardar ---- */
const borradores = new Map<string, string>();
/** Un texto a medio escribir. Sigue ahí al cambiar de paso, de ficha o al cerrar la app, hasta que se guarda o se borra. */
export function useBorrador(nombre: string) {
  const k = `alejandria-borrador:${nombre}`;
  const [t, pon] = useState(() => { try { return borradores.get(k) ?? localStorage.getItem(k) ?? ""; } catch { return ""; } });
  return [t, (x: string) => { borradores.set(k, x); try { if (x) localStorage.setItem(k, x); else localStorage.removeItem(k); } catch { /* sin almacenamiento: queda mientras la app siga abierta */ } pon(x); }] as const;
}

/* ---- El renglón que se lee ---- */
/** Debajo de las barras fijas. */
const tope = () => (innerHeight < 500 ? 60 : 130);
const RENGLON = ["p", "li", "h1", "h3", "h4", "dt", "tr", "pre", ".ec", ".anota-ec", ".lienzo"].map((x) => `main ${x}`).join();
export type Lugar = { e: HTMLElement; y: number };
/** El primer renglón que empieza a la vista y a qué altura está. Si ninguno empieza ahí, el que la ocupa. */
export function renglon(): Lugar | null {
  let cruza: Lugar | null = null;
  for (const e of document.querySelectorAll<HTMLElement>(RENGLON)) {
    const r = e.getBoundingClientRect();
    if (!r.height || r.bottom <= tope() || r.top > innerHeight || e.closest(".al-margen")) continue;
    if (r.top >= tope()) return { e, y: r.top };
    cruza ??= { e, y: r.top };
  }
  return cruza;
}
export function ponRenglon({ e, y }: Lugar) { if (e.isConnected && e.getClientRects().length) scrollBy({ top: e.getBoundingClientRect().top - y, behavior: "instant" }); }

/* Al girar el iPad o cambiar el ancho de la ventana, el renglón que se leía sigue en su sitio. El giro llega en varios avisos: manda el renglón anotado antes del primero. */
let leido: Lugar | null = null, ancho = innerWidth, espera = 0, puesto = -9;
const apunta = () => { if (innerWidth === ancho && Math.abs(scrollY - puesto) > 3) { leido = scrollY > innerHeight / 3 ? renglon() : null; puesto = -9; } };
addEventListener("scroll", () => { clearTimeout(espera); espera = window.setTimeout(apunta, 150); }, { passive: true });
let cuadro = 0, sueltaRenglon = () => {};
addEventListener("resize", () => {
  if (innerWidth === ancho || !leido) { ancho = innerWidth; return; }
  const l = leido, w = innerWidth, pone = () => { ponRenglon(l); if (innerWidth === w && ancho === w) puesto = scrollY; };
  sueltaRenglon(); acabaPartes(); pone();
  cancelAnimationFrame(cuadro);
  // Las fórmulas con notas se acomodan en los dos cuadros que siguen. En un aparato lento tardan más: se sostiene hasta el primer gesto o un segundo y medio.
  sueltaRenglon = sostiene(pone);
  let n = 3;
  const otra = () => { pone(); if (n--) cuadro = requestAnimationFrame(otra); else if (innerWidth === w) { ancho = w; puesto = scrollY; } };
  cuadro = requestAnimationFrame(otra);
});

/* ---- Acomodar por partes ---- */
const PARTES = "[data-ficha]>section:not(.escena),#s-uso,.paso,.pro>li";
let acaba: (() => void) | null = null;
/** Acomoda ya lo que falte, con sus notas a mano. Hace falta antes de saltar a una sección, para caer en el sitio exacto, y antes de imprimir. */
export function acabaPartes() {
  if (!acaba) return;
  acaba();
  document.querySelectorAll<HTMLElement & { coloca(): void }>("nota-formula:not(.flechas,.numerada)").forEach((n) => n.coloca());
}
addEventListener("beforeprint", acabaPartes);

/** Quien lo usa ya trae data-por-partes puesto: las figuras miden su sitio antes de que esto corra, y sin él acomodarían toda la ficha.
 *  Lo que está fuera de la pantalla se acomoda después, de arriba abajo y en los ratos libres. */
export function usePorPartes(ref: RefObject<HTMLElement | null>, cuando: unknown) {
  useLayoutEffect(() => {
    const a = ref.current;
    if (!a) return;
    if (meta) { delete a.dataset.porPartes; return; } // Al volver a media ficha hace falta el alto real desde el principio.
    const faltan = [...a.querySelectorAll<HTMLElement>(PARTES)];
    let para = () => {};
    const fin = () => { para(); delete a.dataset.porPartes; if (acaba === fin) acaba = null; };
    const sigue = (queda: () => number) => {
      do { const e = faltan.shift(); if (!e) { para = enUnRato(fin); return; } e.dataset.ya = ""; void e.offsetHeight; } while (queda() > 8);
      para = enUnRato(sigue);
    };
    para = enUnRato(sigue);
    acaba = fin;
    return fin;
  }, [ref, cuando]);
}

/** Hace algo por pasos cuando ya pasó la prisa de abrir, y otra vez si cambia `cuando`. `paso` dice si terminó. */
export function useDespues(paso: () => boolean, cuando: unknown) {
  useEffect(() => {
    let para = () => {};
    const sigue = (queda: () => number) => { do { if (paso()) return; } while (queda() > 8); para = enUnRato(sigue); };
    const n = setTimeout(() => { para = enUnRato(sigue); }, 1500);
    return () => { clearTimeout(n); para(); };
  }, [cuando]);
}
