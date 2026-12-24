/* Valores publicados que ayudan a planificar. Cada uno lleva su fuente y se comprueba en verificacion/guias.py. */

/** Los rangos de la tabla de la ficha Correlación intraclase. Se usa el más alto, que pide más entrevistas. */
export const ICC = [
  { tema: "temas generales del hogar", r: "Temas generales del hogar", rango: "0.03 a 0.05", v: "0.05" },
  { tema: "consumo del hogar", r: "Consumo del hogar", rango: "0.07 a 0.21", v: "0.21" },
  { tema: "logro escolar en primaria", r: "Logro escolar en primaria", rango: "0.35 a 0.45", v: "0.45" },
];

/** INEI, ENDES 2018, apéndice B, cuadro B.2.1, total nacional. El INEI publica el EDIS, un cociente de errores estándar. El efecto de diseño es su cuadrado. */
export const ENDES = [
  { v: "anemia", r: "Anemia en niños", edis: 1.345 },
  { v: "vacunas", r: "Todas las vacunas", edis: 1.598 },
  { v: "secundaria", r: "Educación secundaria o más", edis: 1.757 },
  { v: "parto", r: "Atención profesional del parto", edis: 2.109 },
  { v: "moderno", r: "Uso de un método moderno", edis: 2.137 },
  { v: "unida", r: "Mujeres actualmente unidas", edis: 2.243 },
].map((x) => ({ ...x, deff: Number((x.edis ** 2).toFixed(1)) }));
