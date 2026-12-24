/** Fecha del último cambio de la app, en ISO. Vacía si no se conoce. La pone vite.config.mjs. */
declare const VERSION_APP: string;
declare module "virtual:catalogo" {
  import type { Capitulo, Dinamica, Ficha, Guia, Historia, Resumen, Sentidos } from "@tipos";
  export const fichas: Resumen[];
  export const capitulos: Capitulo[];
  export const guias: Guia[];
  export const historias: Historia[];
  export const dinamicas: Dinamica[];
  export const diseno: { titulo: string; entrada: string; partes: { titulo: string; html: string }[] };
  export const lohr: { clave: string; tema: string; seccion: string; pagina: number }[];
  export const sentidos: Sentidos[];
  export const edicionLohr: number;
  export const cargas: Record<string, () => Promise<{ default: Ficha }>>;
}
declare module "virtual:simbolos" {
  const simbolos: import("./buscador/filtro").Simbolo[];
  export default simbolos;
}
