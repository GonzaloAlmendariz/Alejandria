type P = any; // cada plantilla tiene sus propios parámetros
export type Plantilla = {
  id: string; tipo: string; forma: string; nivel: number; titulo: string; parametros: Record<string, any[]>; base?: P; valido?(p: P): boolean; calcula(p: P): P;
  enunciado(p: P, c: P): string; respuesta?(c: P): number; decimales?: number; tol?: number; tolRel?: number;
  errores?: { id: string; valor(p: P, c: P): number; dice(p: P, c: P): string }[]; otras?: Record<string, string>;
  opciones?: { texto: string; bien?: boolean; dice: string }[]; pistas: (string | ((p: P, c: P) => string))[]; solucion(p: P, c: P): string[];
};
export const BANCO: Plantilla[];
