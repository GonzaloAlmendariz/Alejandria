import { fijo, media, normal, type Azar } from "../comun/numeros";
import { elige } from "../figuras/kit";
import { banco, grupo, soles, type Juego } from "./banco";

/** Cinco estudios donde el diseño cambia el resultado. Cada cuenta exacta tiene al lado la simulación que la confirma. */

/** Promedio de los 20 menores de 100 valores normales, en desviaciones. */
export const VEINTE_PEORES = 1.389;
/** Cien centros de salud con el mismo promedio de siempre y meses buenos y malos. `parte` es la porción de la variación que es estable. */
export function peores(parte: number, eligePeores: boolean, r: Azar) {
  const firme = Array.from({ length: 100 }, () => Math.sqrt(parte) * normal(r)), mes = () => firme.map((x) => 50 + 10 * (x + Math.sqrt(1 - parte) * normal(r))), antes = mes(), despues = mes();
  const van = antes.map((_, i) => i).sort((a, b) => (eligePeores ? antes[a] - antes[b] : a - b)).slice(0, 20);
  return { antes: media(van.map((i) => antes[i])), despues: media(van.map((i) => despues[i])) };
}
export const subePeores = (parte: number, eligePeores: boolean) => (eligePeores ? 10 * (1 - parte) * VEINTE_PEORES : 0);

/** De cada 100 estudios sin efecto, cuántos cruzan 1.96 si se miran los datos varias veces a lo largo del estudio. */
export const FALSOS: Record<number, number> = { 1: 5, 2: 8.3, 5: 14.2, 10: 19.3 };
/** Un estudio con 200 personas por grupo y desviación 20, que se detiene la primera vez que el resultado es significativo. */
export function mira(veces: number, r: Azar) {
  let s = 0;
  for (let j = 1; j <= veces; j++) {
    s += normal(r);
    const z = s / Math.sqrt(j), n = (200 * j) / veces;
    if (Math.abs(z) > 1.96 || j === veces) return { x: 20 * z * Math.sqrt(2 / n), n, si: Math.abs(z) > 1.96 };
  }
  throw new Error("Hace falta mirar al menos una vez");
}

/** Cuarenta pueblos de 50 familias. El programa suma 10 soles a quien lo recibe y algo a los vecinos que no. */
export const EFECTO = 10;
export const diferencia = (vecinos: number, porPueblo: boolean) => (porPueblo ? EFECTO : EFECTO - vecinos);
/** Error de la diferencia: las familias varían 30 soles y los pueblos, 6. En cada pueblo mitad y mitad, lo del pueblo se cancela. */
export const errorDerrame = (porPueblo: boolean) => Math.sqrt(2 * ((porPueblo ? 36 / 20 : 0) + 900 / 1000));

/** Cuántas de cada 100 personas no se encuentran al final, entre las que ganan menos y entre las que ganan más. */
export const PERDIDAS = { mucho: [50, 10], poco: [18, 2] } as const;
export type Perdida = keyof typeof PERDIDAS;
export const sesgoPerdida = (p: Perdida, enLosDos: boolean) => { const [a, b] = PERDIDAS[p]; return enLosDos ? 0 : (200 * Math.sqrt(2 / Math.PI) * (a - b)) / (200 - a - b); };
export function encuentra(p: Perdida, enLosDos: boolean, r: Azar) {
  const [a, b] = PERDIDAS[p], quedan = (pierde: boolean) => Array.from({ length: 200 }, () => normal(r)).filter((z) => !pierde || 100 * r() >= (z < 0 ? a : b)).map((z) => 1000 + 200 * z);
  const con = quedan(true), sin = quedan(enLosDos);
  return { con: con.length, sin: sin.length, x: media(con) - media(sin) };
}

/** De cada 100 informes de un programa sin efecto, en cuántos algún subgrupo sale significativo. */
export const algunGrupo = (k: number, corregido: boolean) => 100 * (1 - (1 - 0.05 / (corregido ? k : 1)) ** k);

export const peoresCentros: Juego = (m) => {
  let parte = 0.5, como: "peores" | "sorteo" = "peores";
  m.mandos.hidden = true;
  elige(grupo(m, "Parte estable de la diferencia entre centros"), [[0.8, "80 %"], [0.5, "50 %"], [0.2, "20 %"]], parte, (v) => { parte = v; b.rehace(); });
  elige(grupo(m, "Centros que reciben el programa"), [["peores", "Los 20 peores"], ["sorteo", "20 al azar"]], como, (v) => { como = v; b.rehace(); });
  const sube = () => subePeores(parte, como === "peores");
  const b = banco(m, {
    rotulo: "Cuánto subieron en promedio los veinte centros, en muchas repeticiones.", eje: () => [-8, 16], pie: "Subida promedio de los 20 centros, en puntos",
    una: (r) => { const y = peores(parte, como === "peores", r); return { x: y.despues - y.antes, ...y }; },
    diceUno: (y) => `Los 20 centros pasaron de ${fijo(y.antes, 1)} a ${fijo(y.despues, 1)}. ${y.x > 0 ? "Subieron" : "Bajaron"} ${fijo(Math.abs(y.x), 1)} puntos.`,
    botones: ["Aplicar el programa", "Repetir mil veces"], linea: () => [0, "Efecto real: 0"], otra: () => [sube(), "Promedio"], apuesta: (v) => [v, v],
    cuenta: (l) => ({ real: sube(), decision: `${como} ${parte}`, dice: como === "peores" ? `En promedio subieron ${fijo(media(l.map((y) => y.x)), 1)} puntos con un programa que no hace nada.` : "Elegidos al azar, unas veces suben y otras bajan. En promedio no cambian." }),
  });
  return b;
};

export const mirarAntes: Juego = (m) => {
  let k = 10;
  m.mandos.hidden = true;
  elige(grupo(m, "Veces que se miran los datos"), [[1, "Solo al final"], [2, "2"], [5, "5"], [10, "10"]], k, (v) => { k = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Efecto que mide cada estudio. En azul, los que anuncian un efecto.", eje: () => [-24, 24], pie: "Efecto medido, en puntos",
    una: (r) => mira(k, r), diceUno: (y) => y.si ? `Con ${y.n} personas por grupo la diferencia es ${fijo(y.x, 1)} y sale significativa. El estudio se detiene y lo anuncia.` : `Llegó al final sin nada que anunciar. La diferencia es ${fijo(y.x, 1)}.`,
    botones: ["Hacer un estudio", "Repetir mil veces"], linea: () => [0, "Efecto real: 0"],
    cuenta: (l) => { const s = l.filter((y) => y.si); return { real: FALSOS[k], decision: `k=${k}`, dice: `Anunciaron un efecto ${fijo((100 * s.length) / l.length, 0)} de cada 100 estudios. El programa no tiene ninguno.${k > 1 && s.length ? ` El efecto anunciado fue de ${fijo(media(s.map((y) => Math.abs(y.x))), 1)} puntos en promedio, hacia un lado o hacia el otro.` : ""}` }; },
  });
  return b;
};

export const vecinos: Juego = (m) => {
  let como: "familia" | "pueblo" = "familia", d = 6;
  m.mandos.hidden = true;
  elige(grupo(m, "Unidad del sorteo"), [["familia", "Familias"], ["pueblo", "Pueblos enteros"]], como, (v) => { como = v; b.rehace(); });
  elige(grupo(m, "Beneficio que llega a los vecinos"), [[0, "0 soles"], [3, "3 soles"], [6, "6 soles"]], d, (v) => { d = v; b.rehace(); });
  const da = () => diferencia(d, como === "pueblo");
  const b = banco(m, {
    rotulo: "Diferencia entre quienes recibieron el programa y quienes no, en muchos estudios.", eje: () => [-4, 18], pie: "Diferencia medida, en soles",
    una: (r) => ({ x: da() + errorDerrame(como === "pueblo") * normal(r) }), diceUno: (y) => `El estudio mide una diferencia de ${soles(y.x)}.`,
    botones: ["Hacer el estudio", "Repetir mil veces"], linea: () => [EFECTO, "Efecto real: 10"], apuesta: (v) => [v, v],
    cuenta: (l) => ({ real: da(), decision: `${como} ${d}`, dice: `La diferencia es de ${soles(media(l.map((y) => y.x)))} en promedio. El 95 % de los estudios queda a ${fijo(1.96 * errorDerrame(como === "pueblo"), 1)} soles o menos de ese promedio.${como === "pueblo" ? " Al sortear pueblos, los vecinos de quien recibe no están en el grupo de comparación." : ""}` }),
  });
  return b;
};

export const sinEncontrar: Juego = (m) => {
  let p: Perdida = "mucho", donde: "uno" | "dos" = "uno";
  m.mandos.hidden = true;
  elige(grupo(m, "Personas que no se encuentran"), [["mucho", "30 de cada 100"], ["poco", "10 de cada 100"]], p, (v) => { p = v; b.rehace(); });
  elige(grupo(m, "Grupo donde faltan"), [["uno", "Solo el del curso"], ["dos", "Los dos por igual"]], donde, (v) => { donde = v; b.rehace(); });
  const real = () => sesgoPerdida(p, donde === "dos");
  const b = banco(m, {
    rotulo: "Diferencia de ingreso entre las personas encontradas de los dos grupos, en muchos estudios.", eje: () => [-60, 120], pie: "Diferencia de ingreso al mes, en soles",
    una: (r) => encuentra(p, donde === "dos", r), diceUno: (y) => `Se encontró a ${y.con} personas del curso y a ${y.sin} del otro grupo. La diferencia es de ${soles(y.x, 0)}.`,
    botones: ["Hacer la encuesta final", "Repetir mil veces"], linea: () => [0, "Efecto real: 0"], otra: () => [real(), "Promedio"], apuesta: (v) => [v, v],
    cuenta: (l) => ({ real: real(), decision: `${donde} ${p}`, dice: donde === "dos" ? "Si faltan las mismas personas en los dos grupos, la comparación se mantiene. Ninguno representa ya a todos los inscritos." : `La diferencia es de ${soles(media(l.map((y) => y.x)), 0)} en promedio. El curso no cambió el ingreso de nadie.` }),
  });
  return b;
};

export const subgrupos: Juego = (m) => {
  let k = 10, corte: "cinco" | "repartido" = "cinco";
  m.mandos.hidden = true;
  elige(grupo(m, "Subgrupos que se revisan"), [[1, "1"], [5, "5"], [10, "10"], [20, "20"]], k, (v) => { k = v; b.rehace(); });
  elige(grupo(m, "Corte de cada prueba"), [["cinco", "5 %"], ["repartido", "5 % entre los subgrupos"]], corte, (v) => { corte = v; b.rehace(); });
  const p = () => 0.05 / (corte === "cinco" ? 1 : k);
  const b = banco(m, {
    rotulo: "Subgrupos con un efecto significativo en cada informe. En azul, los informes con alguno.", eje: () => [-0.5, 6.5], pie: "Subgrupos con efecto significativo en un informe",
    una: (r) => { let x = 0; for (let i = 0; i < k; i++) if (r() < p()) x++; return { x, si: x > 0 }; },
    diceUno: (y) => (y.x ? `En este informe, ${y.x} de ${k} subgrupos ${y.x === 1 ? "tiene" : "tienen"} un efecto significativo.` : "En este informe ningún subgrupo tiene un efecto significativo."),
    botones: ["Hacer un informe", "Repetir mil veces"], linea: () => [k * p(), "Promedio"], comparada: true,
    cuenta: (l) => ({ real: algunGrupo(k, corte === "repartido"), decision: `k=${k} ${corte}`, dice: `En ${fijo((100 * l.filter((y) => y.si).length) / l.length, 0)} de cada 100 informes hay al menos un subgrupo con efecto. El programa no funciona en ninguno.` }),
  });
  return b;
};
