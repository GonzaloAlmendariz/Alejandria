import { useSyncExternalStore } from "react";
import { une, vigentes, type Datos, type Evento } from "./eventos";

type Respuesta = { ok: boolean; mensaje?: string; carpeta?: string; eventos?: Evento[]; guardados?: string[]; danadas?: number; errores?: string[] };
type Puente = { leer(): Promise<Respuesta>; guardar(e: Evento[]): Promise<Respuesta>; elegir?(): Promise<Respuesta>; mostrar?(): Promise<Respuesta> };
declare global { interface Window { alejandriaEscritorio?: Puente & { escritorio: true } } }

/** La carpeta: por Electron en la app, por el servidor local en un navegador. */
function buscaPuente(): Puente | null {
  if (window.alejandriaEscritorio) return window.alejandriaEscritorio;
  if (!/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return null;
  const pide = async (cuerpo?: Evento[]): Promise<Respuesta> => {
    const r = await fetch("/api/avance", { method: cuerpo ? "POST" : "GET", headers: { "X-Alejandria": "1", "Content-Type": "application/json" }, body: cuerpo && JSON.stringify(cuerpo) });
    return r.json();
  };
  return { leer: () => pide(), guardar: (e) => pide(e) };
}

export type Guardado = { eventos: Evento[]; listo: boolean; carpeta: string; pendientes: number; problema: string; enCarpeta: boolean };
let estado: Guardado = { eventos: [], listo: false, carpeta: "", pendientes: 0, problema: "", enCarpeta: false };
let todos: Evento[] = [];
const oyentes = new Set<() => void>();
const publica = (cambio: Partial<Guardado>) => { estado = { ...estado, ...cambio }; oyentes.forEach((f) => f()); };
const puente = buscaPuente();
const enCarpeta = new Set<string>();

/* Copia al instante en el navegador. Si falla o se borra, manda la carpeta. */
const base = new Promise<IDBDatabase | null>((listo) => {
  try {
    const p = indexedDB.open("alejandria", 1);
    p.onupgradeneeded = () => p.result.createObjectStore("eventos", { keyPath: "id" });
    p.onsuccess = () => listo(p.result);
    p.onerror = () => listo(null);
  } catch { listo(null); }
});
const enNavegador = async (hacer: (t: IDBObjectStore) => IDBRequest | void, modo: IDBTransactionMode) => {
  const b = await base;
  if (!b) return undefined;
  return new Promise<unknown>((listo) => {
    const t = b.transaction("eventos", modo), r = hacer(t.objectStore("eventos"));
    t.oncomplete = () => listo(r?.result);
    t.onerror = t.onabort = () => listo(undefined);
  });
};
const alNavegador = (l: Evento[]) => enNavegador((t) => { l.forEach((e) => t.put(e)); }, "readwrite");

function aparato() {
  try {
    let a = localStorage.getItem("alejandria-aparato");
    if (!a) localStorage.setItem("alejandria-aparato", (a = `eq-${crypto.randomUUID().slice(0, 8)}`));
    return a;
  } catch { return "eq-temporal"; }
}

let enviando: Promise<void> = Promise.resolve();
let reintento: ReturnType<typeof setTimeout> | undefined;
const faltan = () => todos.filter((e) => !enCarpeta.has(e.id));

function envia() {
  if (!puente) return enviando;
  return (enviando = enviando.then(async () => {
    clearTimeout(reintento);
    while (faltan().length) {
      try {
        const r = await puente.guardar(faltan().slice(0, 2000));
        if (!r.ok) throw new Error(r.mensaje);
        r.guardados!.forEach((id) => enCarpeta.add(id));
        publica({ pendientes: faltan().length, enCarpeta: true, carpeta: r.carpeta ?? estado.carpeta, problema: r.errores?.[0] ?? "" });
      } catch (e) {
        publica({ pendientes: faltan().length, enCarpeta: false, problema: e instanceof Error && e.message ? e.message : "No se pudo escribir en la carpeta." });
        reintento = setTimeout(envia, 15_000);
        return;
      }
    }
  }));
}

function recibe(r: Respuesta) {
  if (!r.ok || !r.eventos) throw new Error(r.mensaje || "No se pudo leer la carpeta del avance.");
  enCarpeta.clear();
  r.eventos.forEach((e) => enCarpeta.add(e.id));
  todos = une(todos, r.eventos);
  publica({ eventos: vigentes(todos), carpeta: r.carpeta ?? "", enCarpeta: true, problema: r.errores?.[0] ?? "", pendientes: faltan().length });
}

export async function inicia() {
  todos = une(todos, ((await enNavegador((t) => t.getAll(), "readonly")) as Evento[] | undefined) ?? []);
  publica({ eventos: vigentes(todos) });
  if (puente) {
    try { recibe(await puente.leer()); await alNavegador(todos); } catch (e) { publica({ problema: e instanceof Error ? e.message : String(e) }); }
    void envia();
  }
  publica({ listo: true });
}

export function anota(d: Datos): Evento {
  const e = { v: 1, id: crypto.randomUUID(), t: Date.now(), aparato: aparato(), ...d } as Evento;
  todos = [...todos, e];
  publica({ eventos: vigentes(todos), pendientes: puente ? faltan().length : 0 });
  void alNavegador([e]);
  void envia();
  return e;
}

export async function elige() { if (puente?.elegir) { recibe(await puente.elegir()); void envia(); } }
export const muestra = () => puente?.mostrar?.();
export const puedeElegir = Boolean(puente?.elegir);
export const copia = () => todos.map((e) => JSON.stringify(e)).join("\n") + "\n";

export async function trae(texto: string) {
  const nuevos = texto.split("\n").flatMap((l) => {
    try { const e = JSON.parse(l) as Evento; return e.v === 1 && typeof e.id === "string" && typeof e.t === "number" && typeof e.tipo === "string" ? [e] : []; } catch { return []; }
  });
  const antes = todos.length;
  todos = une(todos, nuevos);
  await alNavegador(todos);
  publica({ eventos: vigentes(todos) });
  void envia();
  return todos.length - antes;
}

const suscribe = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f); }; };
export const useAvance = () => useSyncExternalStore(suscribe, () => estado);
export const avanceActual = () => estado;
