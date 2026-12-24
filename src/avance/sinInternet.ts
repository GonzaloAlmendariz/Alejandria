import { useSyncExternalStore } from "react";
import { enIpad } from "./almacen";

export type SinInternet = "no" | "bajando" | "listo" | "nueva" | "fallo";
/** Archivos guardados y los que son en total. Vacío mientras no se sabe. */
type Descarga = { van: number; de: number } | null;
let estado: SinInternet = "no", descarga: Descarga = null, registro: ServiceWorkerRegistration | undefined;
const oyentes = new Set<() => void>();
const pon = (e: SinInternet) => { estado = e; oyentes.forEach((f) => f()); };

function mira(r: ServiceWorkerRegistration) {
  if (r.waiting && r.active) return pon("nueva");
  if (r.active) return pon("listo");
  pon(r.installing || r.waiting ? "bajando" : "fallo");
}

/** Solo en el iPad: baja la app completa y le pide a Safari que no borre lo guardado. */
export async function preparaSinInternet() {
  if (!enIpad || !("serviceWorker" in navigator)) return;
  void navigator.storage?.persist?.().catch(() => false);
  pon("bajando");
  navigator.serviceWorker.addEventListener("message", ({ data }) => {
    if (typeof data?.van !== "number" || typeof data.de !== "number") return;
    descarga = { van: Math.max(data.van, descarga?.van ?? 0), de: data.de }; // los avisos pueden llegar en desorden
    oyentes.forEach((f) => f());
  });
  navigator.serviceWorker.startMessages();
  try {
    const r = registro = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
    const sigue = (w: ServiceWorker | null) => w?.addEventListener("statechange", () => mira(r));
    sigue(r.installing);
    r.addEventListener("updatefound", () => sigue(r.installing));
    mira(r);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) void r.update().catch(() => { /* la Mac no contesta */ }); });
  } catch {
    const r = registro = await navigator.serviceWorker.getRegistration();
    if (r?.active) mira(r); else pon("fallo");
  }
}

export function pasaALaNueva() {
  navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
  registro?.waiting?.postMessage("cambia");
}

const suscribe = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f); }; };
export const useSinInternet = () => useSyncExternalStore(suscribe, () => estado);
export const useDescarga = () => useSyncExternalStore(suscribe, () => descarga);
