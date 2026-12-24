/* Los cuatro tiempos de la app, en milésimas de segundo. Los mismos números están en src/estilos/variables.css para lo que se mueve con estilos, y una prueba compara los dos. */

/** Respuesta: un botón presionado, un mando tomado. */
export const RESPUESTA = 120;
/** Cambio: una opción, una parte de la fórmula, un cuadro que se abre. */
export const CAMBIO = 240;
/** Un cuadro que se cierra. */
export const CIERRE = 160;
/** Pantalla: el paso de una a otra. */
export const PANTALLA = 200;
/** Figura: cada acción que explica algo. Dos acciones son dos tiempos seguidos. */
export const FIGURA = 1000;

/** La misma curva que cubic-bezier en los estilos. */
export function curva(x1: number, y1: number, x2: number, y2: number) {
  const b = (a: number, c: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + t ** 3;
  return (u: number) => {
    if (u <= 0 || u >= 1) return Math.min(1, Math.max(0, u));
    let lo = 0, hi = 1;
    for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (b(x1, x2, m) < u) lo = m; else hi = m; }
    return b(y1, y2, (lo + hi) / 2);
  };
}
/** Para algo que llega. */
export const ENTRA = [0.2, 0.7, 0.2, 1] as const;
/** Para algo que ya estaba y cambia de lugar o de tamaño. */
export const CAMBIA = [0.45, 0, 0.2, 1] as const;
