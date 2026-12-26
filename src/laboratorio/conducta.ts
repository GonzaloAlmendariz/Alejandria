import { fijo, media, type Azar } from "../comun/numeros";
import { elige } from "../figuras/kit";
import { banco, grupo, type Juego } from "./banco";

/** Dos situaciones de diseño de un programa. Cada cuenta exacta tiene al lado la simulación que la confirma. */

/** Parte de los trabajadores que quiere el plan de ahorro. */
export const QUIERE = 0.6;
/** Inscritos de cada 100, según quién tiene que hacer el trámite. */
export const inscritos = (dentro: boolean, tramite: number) => 100 * (dentro ? 1 - (1 - QUIERE) * tramite : QUIERE * tramite);
/** Cien trabajadores: cuántos quedan inscritos y cuántos de ellos no querían. */
export function empresa(dentro: boolean, tramite: number, r: Azar) {
  let x = 0, sin = 0;
  for (let i = 0; i < 100; i++) {
    const quiere = r() < QUIERE, hace = r() < tramite, queda = dentro ? quiere || !hace : quiere && hace;
    if (queda) { x++; if (!quiere) sin++; }
  }
  return { x, sin };
}

/** Faltas a la cita con cualquier texto: ninguno sirve más que otro. */
export const FALTAS = 0.11;
/** Puntos que en promedio parece bajar las faltas el mejor de k textos iguales. Suma P(X > j) elevado a k, con X binomial. */
export function mejora(k: number, n: number) {
  let p = (1 - FALTAS) ** n, menor = 0, acumulada = p;
  for (let j = 0; j < n; j++) { menor += Math.max(0, 1 - acumulada) ** k; p *= ((n - j) / (j + 1)) * (FALTAS / (1 - FALTAS)); acumulada += p; }
  return 100 * (FALTAS - menor / n);
}
const faltan = (n: number, r: Azar) => { let x = 0; for (let i = 0; i < n; i++) if (r() < FALTAS) x++; return x; };
/** Una prueba: el texto de siempre contra el mejor de los nuevos, en puntos. */
export function prueba(k: number, n: number, r: Azar) {
  const siempre = faltan(n, r), mejor = Math.min(...Array.from({ length: k }, () => faltan(n, r)));
  return { siempre: (100 * siempre) / n, mejor: (100 * mejor) / n, x: (100 * (siempre - mejor)) / n };
}

export const deEntrada: Juego = (m) => {
  let d = 1, a = 0.3;
  m.mandos.hidden = true;
  elige(grupo(m, "Quien no hace nada"), [[1, "Queda inscrito"], [0, "Queda fuera"]], d, (v) => { d = v; b.rehace(); });
  elige(grupo(m, "Personas que hacen trámites"), [[0.3, "30 %"], [0.6, "60 %"], [0.9, "90 %"]], a, (v) => { a = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Inscritos en cada empresa de 100 trabajadores.", eje: () => [0, 100], pie: "Inscritos de cada 100",
    una: (r) => empresa(d === 1, a, r), diceUno: (y) => `Quedaron ${y.x} inscritos. ${y.sin ? `De ellos, ${y.sin} no querían el plan.` : "Todos querían el plan."}`,
    botones: ["Ver una empresa", "Repetir mil veces"], linea: () => [inscritos(d === 1, a), "Promedio"], apuesta: (x) => [x, x],
    cuenta: (l) => ({ real: inscritos(d === 1, a), decision: `d=${d} a=${a}`, dice: `En promedio quedaron ${fijo(media(l.map((y) => y.x)), 0)} inscritos de cada 100. Lo querían 60.${d === 1 ? ` Dentro había ${fijo(media(l.map((y) => y.sin)), 0)} que no querían.` : ""}` }),
  });
  return b;
};

export const sieteTextos: Juego = (m) => {
  let k = 7, n = 200;
  m.mandos.hidden = true;
  elige(grupo(m, "Textos nuevos que se prueban"), [[1, "1"], [3, "3"], [7, "7"]], k, (v) => { k = v; b.rehace(); });
  elige(grupo(m, "Pacientes por texto"), [[200, "200"], [1000, "1000"], [2000, "2000"]], n, (v) => { n = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Puntos que el mejor texto nuevo parece bajar las faltas. En azul, cuando parece mejor que el de siempre.", eje: () => [-6, 12], pie: "Puntos menos de faltas con el mejor texto",
    una: (r) => { const y = prueba(k, n, r); return { ...y, si: y.x > 0 }; },
    diceUno: (y) => `Con el texto de siempre faltó el ${fijo(y.siempre, 1)} %, y con el mejor de los nuevos, el ${fijo(y.mejor, 1)} %.`,
    botones: ["Hacer una prueba", "Repetir mil veces"], linea: () => [mejora(k, n), "Promedio"], apuesta: (x) => [x, x],
    cuenta: (l) => ({ real: mejora(k, n), decision: `k=${k} n=${n}`, dice: `${k === 1 ? "El texto nuevo" : "El mejor texto"} pareció bajar las faltas en ${fijo((100 * l.filter((y) => y.si).length) / l.length, 0)} de cada 100 pruebas. Ninguno sirve más que el de siempre.` }),
  });
  return b;
};
