import type { Plantilla } from "./banco.mjs";
/** `original`: los números del problema de la ficha. */
export const PARA_REPASO: (Omit<Plantilla, "nivel"> & { original: any })[];
