"use strict";

/* El tamaño y el lugar de la ventana, de una vez a la siguiente. */
const ANCHO = 1440, ALTO = 932, MINIMO = { ancho: 380, alto: 600 };
const numero = (n) => Number.isFinite(n);

/** Lo guardado, si todavía cabe en alguna pantalla. Una pantalla desconectada no deja la ventana fuera de la vista. */
function lugarDeVentana(guardado, pantallas) {
  const { x, y, width, height } = guardado ?? {};
  if (![width, height].every(numero)) return { width: ANCHO, height: ALTO };
  const p = pantallas.find(({ x: a, y: b, width: w, height: h }) => numero(x) && numero(y) && x < a + w - 80 && x + width > a + 80 && y >= b && y < b + h - 80);
  const maximo = p ?? pantallas[0] ?? { width: ANCHO, height: ALTO };
  const tamano = { width: Math.max(MINIMO.ancho, Math.min(width, maximo.width)), height: Math.max(MINIMO.alto, Math.min(height, maximo.height)) };
  return p ? { x, y, ...tamano } : tamano;
}

/** La mitad derecha de la pantalla. Cada ventana de más baja un poco, para que se vea la de atrás. */
function mitadDerecha({ x, y, width, height }, van = 0) {
  const ancho = Math.min(width, Math.max(720, Math.round(width / 2))), baja = (van % 5) * 28;
  return { x: x + width - ancho, y: y + baja, width: ancho, height: Math.max(MINIMO.alto, height - baja) };
}

module.exports = { MINIMO, lugarDeVentana, mitadDerecha };
