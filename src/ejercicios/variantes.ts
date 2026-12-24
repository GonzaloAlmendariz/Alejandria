import { azar } from "../comun/numeros";
import { BANCO, type Plantilla } from "./banco.mjs";
import { GEMELOS } from "./gemelos.mjs";
import { PARA_REPASO } from "./repaso.mjs";

export type Variante = { plantilla: Alguna; semilla: number; p: any; c: any; enunciado: string; valor?: number; tol: number };
type Alguna = Omit<Plantilla, "nivel">;
/** Un ejercicio del banco, o un problema de ficha que en el Repaso cambia de números. */
export const plantilla = (id: string): Alguna | undefined => BANCO.find((b) => b.id === id) ?? GEMELOS.find((b) => b.id === id) ?? PARA_REPASO.find((b) => b.id === id);
/** ¿Ese problema de ficha tiene versiones con otros números? */
export const conNumeros = (id: string) => PARA_REPASO.some((b) => b.id === id);

const todas = (P: Record<string, any[]>): any[] => Object.entries(P).reduce<any[]>((L, [k, v]) => L.flatMap((o) => v.map((x) => ({ ...o, [k]: x }))), [{}]);

/** Una variante sirve si ningún error conocido se confunde con la respuesta. */
function sirve(e: Alguna, p: any) {
  if (e.valido && !e.valido(p)) return false;
  const c = e.calcula(p), v = e.respuesta?.(c);
  if (v === undefined) return true;
  const t = e.tolRel ? Math.abs(v) * e.tolRel : (e.tol ?? 0.01);
  // En los gemelos, además, un número equivocado tiene una sola causa posible.
  if (GEMELOS.some((g) => g.id === e.id)) { const x = (e.errores ?? []).map((y) => y.valor(p, c)); if (x.some((a, i) => x.some((b, j) => j > i && Math.abs(a - b) <= t))) return false; }
  return Number.isFinite(v) && !(e.errores ?? []).some((x) => Math.abs(x.valor(p, c) - v) <= 2 * t);
}

/** La misma semilla da siempre los mismos números, para poder repetir un ejercicio. */
export function variante(id: string, semilla: number): Variante {
  const e = plantilla(id);
  if (!e) throw new Error(`No existe el ejercicio ${id}`);
  const lista = todas(e.parametros ?? {}).filter((p) => sirve(e, p)), p = lista[Math.floor(azar(semilla * 7919 + 13)() * lista.length)] ?? {}, c = e.calcula?.(p) ?? {};
  const valor = e.respuesta?.(c);
  return { plantilla: e, semilla, p, c, enunciado: e.enunciado(p, c), valor, tol: valor === undefined ? 0 : e.tolRel ? Math.abs(valor) * e.tolRel : (e.tol ?? 0.01) };
}

/** Las formas que la app ya sabe mostrar. */
export const seMuestra = (id: string) => ["numero", "linea"].includes(plantilla(id)?.forma ?? "");
