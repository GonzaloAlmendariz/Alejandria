import { azar } from "../comun/numeros";
import { BANCO, type Plantilla } from "./banco.mjs";

export type Variante = { plantilla: Plantilla; semilla: number; p: any; c: any; enunciado: string; valor?: number; tol: number };
export const plantilla = (id: string) => BANCO.find((b) => b.id === id);

const todas = (P: Record<string, any[]>): any[] => Object.entries(P).reduce<any[]>((L, [k, v]) => L.flatMap((o) => v.map((x) => ({ ...o, [k]: x }))), [{}]);

/** Una variante sirve si ningún error conocido se confunde con la respuesta. */
function sirve(e: Plantilla, p: any) {
  if (e.valido && !e.valido(p)) return false;
  const c = e.calcula(p), v = e.respuesta?.(c);
  if (v === undefined) return true;
  const t = e.tolRel ? Math.abs(v) * e.tolRel : (e.tol ?? 0.01);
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
