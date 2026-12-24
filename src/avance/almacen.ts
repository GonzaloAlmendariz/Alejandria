import { useSyncExternalStore } from "react";
import { deOtroDia, reconoce, une, vigentes, type Datos, type Evento } from "./eventos";

type Respuesta = { ok: boolean; mensaje?: string; carpeta?: string; eventos?: Evento[]; guardados?: string[]; danadas?: number; errores?: string[]; /** La carpeta elegida está al día. Puede fallar ella y no la copia local. */ enCarpeta?: boolean };
export type EstadoIpad = Respuesta & { hay?: boolean; activo?: boolean; activando?: "" | "conectando" | "permiso"; direccion?: string; /** La que tenía antes, si cambió. */ anterior?: string; dueno?: string; problema?: string; /** Se abre al iniciar sesión en la Mac. null si no se puede. */ inicio?: boolean | null; /** Lo que contesta Tailscale en la Mac. */ conectado?: boolean; motivo?: string; ipadEnRed?: boolean; /** La última vez que el iPad pidió o mandó el avance. */ visto?: { t: number; version: string; icono: boolean } | null };
type Puente = { leer(): Promise<Respuesta>; guardar(e: Evento[]): Promise<Respuesta>; elegir?(): Promise<Respuesta>; mostrar?(): Promise<Respuesta>; alCambiar?(avisa: () => void): void; alMenu?(hace: (accion: string) => void): void; ipad?: { estado(): Promise<EstadoIpad>; activar(): Promise<EstadoIpad>; tailscale(): Promise<Respuesta>; inicio(si: boolean): Promise<EstadoIpad>; apagar(): Promise<EstadoIpad> } };
declare global { interface Window { alejandriaEscritorio?: Puente & { escritorio: true } } }

/** La app abierta desde el iPad, por la red privada. La carpeta está en la Mac y a ratos no contesta. */
export const enIpad = !window.alejandriaEscritorio && location.protocol === "https:" && location.hostname.endsWith(".ts.net");
/** Abierta desde el ícono de la pantalla de inicio. Safari y el ícono guardan sus datos por separado. */
export const instalada = matchMedia("(display-mode: standalone)").matches;
/** Qué falta para llegar a la carpeta desde el iPad. Si puede ser más de una cosa, las nombra todas. */
const SIN = {
  red: "Este iPad no tiene conexión.",
  mac: "La Mac no responde. Revisa que esté encendida y que Tailscale esté conectado en los dos equipos.",
  lenta: "La Mac tarda en responder.",
  cerrada: "Alejandría está cerrada en la Mac. Ábrela allí.",
};

/** La carpeta: por Electron en la app, por el servidor local en un navegador, por la red privada en el iPad. */
function buscaPuente(): Puente | null {
  if (window.alejandriaEscritorio) return window.alejandriaEscritorio;
  if (!enIpad && !/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return null;
  const pide = async (cuerpo?: Evento[]): Promise<Respuesta> => {
    let r: Response;
    try { r = await fetch("/api/avance", { method: cuerpo ? "POST" : "GET", headers: { "X-Alejandria": "1", "X-Alejandria-Version": VERSION_APP, "X-Alejandria-Modo": instalada ? "icono" : "navegador", "Content-Type": "application/json" }, body: cuerpo && JSON.stringify(cuerpo), signal: enIpad ? AbortSignal.timeout(20_000) : undefined }); } catch (e) { if (!enIpad) throw e; throw new Error(!navigator.onLine ? SIN.red : e instanceof DOMException && e.name === "TimeoutError" ? SIN.lenta : SIN.mac); }
    // Con la Mac encendida y Alejandría cerrada contesta Tailscale, y no con nuestros datos.
    if (enIpad && !r.headers.get("content-type")?.includes("json")) throw new Error(SIN.cerrada);
    return r.json();
  };
  return { leer: () => pide(), guardar: (e) => pide(e) };
}

export type Guardado = { eventos: Evento[]; listo: boolean; carpeta: string; pendientes: number; problema: string; enCarpeta: boolean; /** Registros que no están ni en este navegador ni en la carpeta: se pierden al cerrar. */ enRiesgo: number; /** No se pudo leer lo guardado, así que no se sabe si hay avance. */ sinLeer: boolean; futuros: number; danadas: number };
let estado: Guardado = { enRiesgo: 0, sinLeer: false, futuros: 0, danadas: 0, eventos: [], listo: false, carpeta: "", pendientes: 0, problema: "", enCarpeta: false };
let todos: Evento[] = [];
const oyentes = new Set<() => void>();
const publica = (cambio: Partial<Guardado>) => { estado = { ...estado, ...cambio }; oyentes.forEach((f) => f()); };
const puente = buscaPuente();
const enCarpeta = new Set<string>();

/* Copia al instante en el navegador. Si falla o se borra, manda la carpeta. */
let base: Promise<IDBDatabase | null> | undefined;
const abre = () => base ??= new Promise((listo) => {
  const nada = () => { base = undefined; listo(null); };
  try {
    const p = indexedDB.open("alejandria", 1);
    p.onupgradeneeded = () => p.result.createObjectStore("eventos", { keyPath: "id" });
    p.onsuccess = () => { p.result.onclose = () => { base = undefined; }; listo(p.result); };
    p.onerror = nada;
  } catch { nada(); }
});
/** Devuelve null si no se pudo. Safari a veces corta la base mientras la app está en segundo plano: se abre otra vez. */
async function enNavegador<T>(hacer: (t: IDBObjectStore) => IDBRequest<T> | void, modo: IDBTransactionMode): Promise<{ da?: T } | null> {
  for (let intento = 0; intento < 2; intento += 1) {
    const b = await abre();
    if (!b) return null;
    try {
      return await new Promise((listo, falla) => {
        const t = b.transaction("eventos", modo), r = hacer(t.objectStore("eventos"));
        t.oncomplete = () => listo({ da: r?.result });
        t.onerror = t.onabort = () => falla(t.error);
      });
    } catch { base = undefined; }
  }
  return null;
}
const sinNavegador = new Map<string, Evento>();
const cuantos = () => ({ pendientes: puente ? faltan().length : 0, enRiesgo: [...sinNavegador.keys()].filter((id) => !enCarpeta.has(id)).length });
/** Guarda en el navegador lo nuevo y lo que antes no se pudo. Que uno entre no quiere decir que los anteriores estén a salvo. */
async function alNavegador(nuevos: Evento[] = []) {
  const l = [...new Map([...sinNavegador, ...nuevos.map((e) => [e.id, e] as const)]).values()];
  if (!l.length) return;
  const bien = await enNavegador((t) => { l.forEach((e) => t.put(e)); }, "readwrite");
  l.forEach((e) => (bien ? sinNavegador.delete(e.id) : sinNavegador.set(e.id, e)));
  publica(cuantos());
}

function aparato() {
  try {
    let a = localStorage.getItem("alejandria-aparato");
    if (!a) localStorage.setItem("alejandria-aparato", (a = `eq-${crypto.randomUUID().slice(0, 8)}`));
    return a;
  } catch { return "eq-temporal"; }
}

let enviando: Promise<void> = Promise.resolve();
let reintento: ReturnType<typeof setTimeout> | undefined;
let espera = 15_000, leido = false;
/** La Mac guarda dos copias. Si una falló, aquí queda el motivo hasta que una lectura completa la reponga. */
let incompleta = "";
const faltan = () => todos.filter((e) => !enCarpeta.has(e.id) && reconoce(e));
const lista = () => ({ eventos: vigentes(todos), futuros: todos.filter((e) => deOtroDia(e)).length });
const motivo = (e: unknown) => (!(e instanceof Error) || !e.message ? "No se pudo escribir en la carpeta." : e instanceof TypeError ? "Alejandría no responde en esta computadora. Ciérrala y vuelve a abrirla." : e.message);

/** Lee la carpeta si hace falta y manda lo que no tenga. Va en fila: nunca hay dos a la vez. */
function envia() {
  if (!puente) return enviando;
  return (enviando = enviando.then(async () => {
    clearTimeout(reintento);
    if (sinNavegador.size) void alNavegador();
    try {
      if (!leido) { leido = true; try { await recibe(await puente.leer()); } catch (e) { leido = false; throw e; } }
      while (faltan().length) {
        const r = await puente.guardar(faltan().slice(0, 2000));
        if (!r.ok || !r.guardados?.length) throw new Error(r.mensaje);
        r.guardados.forEach((id) => enCarpeta.add(id));
        incompleta = r.errores?.[0] ?? incompleta;
        publica({ ...cuantos(), enCarpeta: r.enCarpeta ?? true, carpeta: r.carpeta ?? estado.carpeta, problema: incompleta });
      }
      // Leer repone en cada copia lo que le falte: se repite hasta que las dos estén completas.
      if (incompleta) { leido = false; reintento = setTimeout(envia, espera); espera = Math.min(espera * 2, 300_000); } else espera = 15_000;
    } catch (e) {
      publica({ ...cuantos(), enCarpeta: false, problema: motivo(e), sinLeer: !todos.length });
      reintento = setTimeout(envia, espera);
      if (enIpad) espera = Math.min(espera * 2, 300_000);
    }
  }));
}

/** Vuelve a leer la carpeta, por si el otro equipo escribió. */
export function alDia() { leido = false; return envia(); }

async function recibe(r: Respuesta) {
  if (!r.ok || !r.eventos) throw new Error(r.mensaje || "No se pudo leer la carpeta del avance.");
  enCarpeta.clear();
  r.eventos.forEach((e) => enCarpeta.add(e.id));
  incompleta = r.errores?.[0] ?? "";
  const habia = new Set(todos.map((e) => e.id)), nuevos = r.eventos.filter((e) => !habia.has(e.id));
  todos = une(todos, nuevos);
  publica({ ...lista(), danadas: r.danadas ?? 0, sinLeer: !todos.length && r.enCarpeta === false, carpeta: r.carpeta ?? "", enCarpeta: r.enCarpeta ?? true, problema: incompleta, ...cuantos() });
  await alNavegador(nuevos);
}

const pasan = (ms: number) => new Promise<void>((listo) => { setTimeout(listo, ms); });

export async function inicia() {
  const aqui = await enNavegador<Evento[]>((t) => t.getAll(), "readonly");
  todos = une(todos, aqui?.da ?? []);
  publica({ ...lista(), sinLeer: !aqui && !puente });
  // El iPad no espera a una Mac dormida: abre con lo suyo y se pone al día cuando conteste.
  await (enIpad ? Promise.race([alDia(), pasan(todos.length ? 1500 : 8000)]) : alDia());
  publica({ listo: true });
  puente?.alCambiar?.(() => void alDia());
  if (enIpad) {
    addEventListener("online", () => void alDia());
    document.addEventListener("visibilitychange", () => { if (!document.hidden) void alDia(); });
  }
}

export function anota(d: Datos): Evento {
  const e = { v: 1, id: crypto.randomUUID(), t: Date.now(), aparato: aparato(), ...d } as Evento;
  todos = [...todos, e];
  publica({ ...lista(), ...cuantos() });
  void alNavegador([e]);
  void envia();
  return e;
}

export async function elige() { if (puente?.elegir) { await recibe(await puente.elegir()); void envia(); } }
export const muestra = () => puente?.mostrar?.();
export const puedeElegir = Boolean(puente?.elegir);
export const ipad = puente?.ipad;
export const copia = () => todos.map((e) => JSON.stringify(e)).join("\n") + "\n";

/** Carga una copia. Lo que la carpeta no reconocería no entra: detendría la copia de lo demás. */
export async function trae(texto: string) {
  const l = texto.split("\n").filter((x) => x.trim()), nuevos = l.flatMap((x) => { try { const e: unknown = JSON.parse(x); return reconoce(e) ? [e] : []; } catch { return []; } });
  const antes = todos.length;
  todos = une(todos, nuevos);
  await alNavegador(todos);
  publica(lista());
  void envia();
  return { agregados: todos.length - antes, leidos: nuevos.length, sinReconocer: l.length - nuevos.length };
}

const suscribe = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f); }; };
export const useAvance = () => useSyncExternalStore(suscribe, () => estado);
export const avanceActual = () => estado;
