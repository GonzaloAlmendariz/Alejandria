import { fijo, media, normal, type Azar } from "../comun/numeros";
import { elige } from "../figuras/kit";
import { banco, grupo, type Juego } from "./banco";

/** Tres situaciones de una empresa o de un servicio. Cada cuenta exacta tiene al lado la simulación que la confirma. */

/** Un trabajo que cuesta 200 mil soles a cualquiera. Cada postor lo calcula con un error parejo de hasta 30 mil. */
export const TRABAJO = { costo: 200, error: 30 };
/** Lo que gana en promedio quien ofrece menos, si todos suman la misma utilidad a su cálculo. */
export const ganancia = (n: number, utilidad: number) => (TRABAJO.costo - (TRABAJO.error * (n - 1)) / (n + 1)) * (1 + utilidad) - TRABAJO.costo;
export function concurso(n: number, utilidad: number, r: Azar) {
  const calculo = Math.min(...Array.from({ length: n }, () => TRABAJO.costo + TRABAJO.error * (2 * r() - 1))), oferta = calculo * (1 + utilidad);
  return { calculo, oferta, x: oferta - TRABAJO.costo };
}

/** Una atención dura 6 minutos en promedio, con mucha variación. Espera promedio en la fila, en minutos. */
export const ATENCION = 6;
/** Parte de las personas que encuentra todo ocupado, con una ventanilla o con dos que comparten la fila. */
export const encuentraFila = (ocupado: number, ventanillas: 1 | 2) => (ventanillas === 1 ? ocupado : (2 * ocupado * ocupado) / (1 + ocupado));
const siEspera = (ocupado: number, ventanillas: 1 | 2) => ATENCION / (ventanillas * (1 - ocupado));
export const esperaMedia = (ocupado: number, ventanillas: 1 | 2) => encuentraFila(ocupado, ventanillas) * siEspera(ocupado, ventanillas);
/** Lo que espera una persona que llega un día cualquiera. */
export const espera = (ocupado: number, ventanillas: 1 | 2, r: Azar) => (r() < encuentraFila(ocupado, ventanillas) ? -siEspera(ocupado, ventanillas) * Math.log(1 - r()) : 0);

/** Días de margen, en desviaciones, para que una tarea termine a tiempo con esa probabilidad. */
export const MARGEN: Record<number, number> = { 0.8: 0.8416, 0.9: 1.2816, 0.95: 1.6449 };
export const todasATiempo = (k: number, p: number) => 100 * p ** k;
/** Días de atraso de la última de k tareas. Cada una varía 10 días. */
export const atraso = (k: number, p: number, r: Azar) => Math.max(...Array.from({ length: k }, () => 10 * (normal(r) - MARGEN[p])));

export const ganador: Juego = (m) => {
  let n = 10, u = 0.1;
  m.mandos.hidden = true;
  elige(grupo(m, "Empresas que se presentan"), [[2, "2"], [5, "5"], [10, "10"]], n, (v) => { n = v; b.rehace(); });
  elige(grupo(m, "Utilidad que suma cada una a su cálculo"), [[0.1, "10 %"], [0.2, "20 %"]], u, (v) => { u = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Lo que gana o pierde la empresa ganadora en cada concurso. En azul, cuando gana dinero.", eje: () => [-20, 45], pie: "Ganancia de la ganadora, en miles",
    una: (r) => { const y = concurso(n, u, r); return { ...y, si: y.x > 0 }; },
    diceUno: (y) => `Ganó una empresa que calculó ${fijo(y.calculo, 0)} mil y ofreció ${fijo(y.oferta, 0)} mil. El trabajo costó 200 mil: ${y.x > 0 ? "ganó" : "perdió"} ${fijo(Math.abs(y.x), 1)} mil.`,
    botones: ["Hacer un concurso", "Repetir mil veces"], linea: () => [ganancia(n, u), "Promedio"], apuesta: (v) => [v, v],
    cuenta: (l) => ({ real: ganancia(n, u), decision: `n=${n} ${u}`, dice: `La ganadora perdió dinero en ${fijo((100 * l.filter((y) => !y.si).length) / l.length, 0)} de cada 100 concursos. En promedio ${media(l.map((y) => y.x)) > 0 ? "ganó" : "perdió"} ${fijo(Math.abs(media(l.map((y) => y.x))), 1)} mil soles.` }),
  });
  return b;
};

export const fila: Juego = (m) => {
  let o = 0.9, v: 1 | 2 = 1;
  m.mandos.hidden = true;
  elige(grupo(m, "Tiempo que la ventanilla está ocupada"), [[0.5, "50 %"], [0.8, "80 %"], [0.9, "90 %"]], o, (x) => { o = x; b.rehace(); });
  elige(grupo(m, "Ventanillas"), [[1, "Una"], [2, "Dos, con el doble de público"]], v, (x) => { v = x as 1 | 2; b.rehace(); });
  const b = banco(m, {
    rotulo: "Minutos de espera de cada persona, antes de que la atiendan.", eje: () => [0, 200], pie: "Espera, en minutos",
    una: (r) => ({ x: espera(o, v, r) }), diceUno: (y) => (y.x === 0 ? "Esta persona llegó y la atendieron de inmediato." : `Esta persona esperó ${fijo(y.x, 0)} minutos.`),
    botones: ["Llega una persona", "Repetir mil veces"], linea: () => [esperaMedia(o, v), "Promedio"], apuesta: (x) => [x, x],
    cuenta: (l) => ({ real: esperaMedia(o, v), decision: `o=${o} v=${v}`, dice: `La espera promedio fue de ${fijo(media(l.map((y) => y.x)), 0)} minutos. A ${fijo((100 * l.filter((y) => y.x === 0).length) / l.length, 0)} de cada 100 personas las atendieron de inmediato, y una de cada diez esperó más de ${fijo(l.map((y) => y.x).sort((a, c) => a - c)[Math.floor(l.length * 0.9)], 0)}.` }),
  });
  return b;
};

export const aTiempo: Juego = (m) => {
  let k = 5, p = 0.8;
  m.mandos.hidden = true;
  elige(grupo(m, "Tareas que deben estar listas"), [[1, "1"], [2, "2"], [5, "5"], [10, "10"]], k, (v) => { k = v; b.rehace(); });
  elige(grupo(m, "Probabilidad de que cada una termine a tiempo"), [[0.8, "80 %"], [0.9, "90 %"], [0.95, "95 %"]], p, (v) => { p = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Días de atraso de la última tarea. En azul, los proyectos que abren a tiempo.", eje: () => [-30, 40], pie: "Días de atraso de la última tarea",
    una: (r) => { const x = atraso(k, p, r); return { x, si: x <= 0 }; },
    diceUno: (y) => (y.si ? `Todo estuvo listo ${fijo(-y.x, 0)} días antes. Se abrió a tiempo.` : `La última tarea terminó ${fijo(y.x, 0)} días tarde y nadie pudo abrir.`),
    botones: ["Hacer un proyecto", "Repetir mil veces"], linea: () => [0, "Fecha de apertura"], comparada: true,
    cuenta: (l) => ({ real: todasATiempo(k, p), decision: `k=${k} ${p}`, dice: `Abrieron a tiempo ${fijo((100 * l.filter((y) => y.si).length) / l.length, 0)} de cada 100 proyectos.${k > 1 ? ` Cada tarea, por separado, termina a tiempo ${fijo(100 * p, 0)} de cada 100 veces.` : ""}` }),
  });
  return b;
};
