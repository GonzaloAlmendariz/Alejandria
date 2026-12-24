import { flushSync } from "react-dom";

/* El título de una ficha viaja desde el renglón que se tocó hasta su lugar, y al volver regresa a su renglón.
   Sirve para cualquier enlace a una ficha dentro de main. La parte que viaja lleva data-titulo; si no, viaja el <b> del enlace o el enlace entero cuando es solo texto.
   Sin las dos puntas a la vista, con "reducir movimiento" o en un navegador que no lo admite, la pantalla cambia de una vez. */

type Transicion = { ready: Promise<unknown>; finished: Promise<unknown>; updateCallbackDone: Promise<unknown>; skipTransition(): void };
const doc = document as Document & { startViewTransition?: (f: () => void) => Transicion };
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
let tocado: HTMLAnchorElement | null = null, gesto = false, vez = 0, activa: Transicion | null = null;

const suelta = () => { delete tocado?.dataset.tocado; tocado = null; };
/** El renglón se marca al tocarlo, porque la ficha puede tardar en llegar. */
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest<HTMLAnchorElement>('main a[href^="#/ficha/"]');
  suelta();
  if (a && a.hash !== location.hash) { tocado = a; a.dataset.tocado = ""; }
});
// Safari ya mueve la página cuando se vuelve con el dedo: ahí no se suma otro movimiento.
addEventListener("popstate", (e) => { gesto = Boolean((e as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition); });

const aLaVista = (e?: Element | null) => { const r = e?.getBoundingClientRect(); return r && r.width > 0 && r.bottom > 0 && r.top < innerHeight ? (e as HTMLElement) : null; };
const tituloDe = (a: Element) => a.querySelector("[data-titulo]") ?? [...a.querySelectorAll("b")].find((b) => !b.childElementCount) ?? (a.childElementCount ? null : a);
const renglon = (id: string) => { for (const a of document.querySelectorAll(`main a[href="#/ficha/${CSS.escape(id)}"]`)) { const t = aLaVista(tituloDe(a)); if (t) return t; } return null; };
const limpia = () => { nombra(null); delete document.documentElement.dataset.paso; activa = null; };
const nombra = (e: HTMLElement | null) => { document.querySelectorAll<HTMLElement>("[data-viaja]").forEach((x) => delete x.dataset.viaja); if (e) e.dataset.viaja = ""; };

/** Cambia de pantalla con `pone`. `de` y `a` son las direcciones, partidas como en main.tsx. */
export function pasa(de: string[], a: string[], pone: () => void) {
  const entra = a[0] === "ficha", id = entra ? a[1] : de[0] === "ficha" ? de[1] : undefined, mio = ++vez, conGesto = gesto;
  gesto = false;
  const sale = !id || conGesto || quieto.matches || !doc.startViewTransition ? null : entra ? (tocado?.isConnected && tocado.hash === `#/ficha/${id}` ? aLaVista(tituloDe(tocado)) : null) : aLaVista(document.querySelector("main h1"));
  if (!sale) { activa?.skipTransition(); limpia(); suelta(); return pone(); }
  const raiz = document.documentElement;
  nombra(sale); raiz.dataset.paso = "";
  let llega = false;
  const t = doc.startViewTransition!(() => {
    flushSync(pone);
    if (mio !== vez) return; // Otro cambio llegó antes que este.
    suelta();
    const e = entra ? aLaVista(document.querySelector("main h1")) : renglon(id!);
    llega = Boolean(e); nombra(e);
  });
  activa = t;
  // Un segundo cambio cancela el primero y el navegador lo avisa como error. La pantalla ya es la correcta.
  const nada = () => {};
  t.ready.catch(nada);
  t.updateCallbackDone.then(() => { if (!llega) t.skipTransition(); }, nada);
  t.finished.catch(nada).then(() => { if (mio === vez) limpia(); });
}
