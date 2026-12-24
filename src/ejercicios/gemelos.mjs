// Problemas gemelos: el mismo problema de una ficha con otros números, para después de ver la solución.
// En el contenido, ":::gemelo gemelo-fpc" dentro del problema lo ofrece. verificacion/gemelos.py rehace todas las combinaciones por otro camino.
const f = (x, d = 2) => { const k = 10 ** d, y = Math.round((x + Math.sign(x) * 1e-9) * k) / k; return String(y === 0 ? 0 : y).replace("-", "−"); };
/** Miles separados con un espacio que no se corta, desde diez mil. */
const n = (x) => (x < 10_000 ? String(x) : String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"));
const { sqrt, ceil } = Math;

export const GEMELOS = [
  {
    id: "gemelo-fpc", tipo: "calcular", forma: "numero", nivel: 1, titulo: "Otra corrección por población finita",
    parametros: { N: [400, 600, 800, 1500], n: [120, 200, 250, 300] }, valido: ({ N, n }) => n < 0.7 * N && n > 0.1 * N,
    calcula: ({ N, n }) => ({ r: sqrt(1 - n / N) }), respuesta: (c) => c.r, decimales: 3, tol: 0.004,
    enunciado: ({ N, n }) => `Una asociación tiene ${N} socios y entrevistas a ${n}. ¿Por cuánto se multiplica el error estándar gracias a la corrección?`,
    errores: [
      { id: "sin-raiz", valor: ({ N, n }) => 1 - n / N, dice: () => "Ese factor es para la varianza. El error estándar lleva la raíz." },
      { id: "raiz-de-la-fraccion", valor: ({ N, n }) => sqrt(n / N), dice: () => "Tomaste la raíz de n/N. Es la raíz de 1 − n/N." },
      { id: "fraccion", valor: ({ N, n }) => n / N, dice: () => "Esa es la fracción de muestreo." }],
    pistas: ["¿Qué parte de los socios queda sin entrevistar?", ({ N, n }) => `La raíz de 1 − ${n}/${N}.`],
    solucion: ({ N, n }, c) => [`1 − ${n}/${N} = ${f(1 - n / N, 3)}, y su raíz es ${f(c.r, 3)}.`],
  },
  {
    id: "gemelo-cuanta-gente", tipo: "calcular", forma: "numero", nivel: 1, titulo: "Otro tamaño de muestra para un promedio",
    parametros: { S: [10, 15, 18, 20, 25], e: [1.5, 2.5, 3, 4] }, calcula: ({ S, e }) => ({ r: ceil(((1.96 * S) / e) ** 2) }), respuesta: (c) => c.r, decimales: 0, tol: 1,
    enunciado: ({ S, e }) => `Quieres el gasto promedio con ±${e} soles y 95 % de confianza. Un estudio previo dio una desviación estándar de ${S}. ¿Cuántos hogares hacen falta?`,
    errores: [
      { id: "sin-z", valor: ({ S, e }) => (S / e) ** 2, dice: () => "Falta el 1.96." },
      { id: "sin-cuadrado", valor: ({ S, e }) => (1.96 * S) / e, dice: () => "Falta elevar al cuadrado." },
      { id: "ancho-completo", valor: ({ S, e }) => ((1.96 * S) / (e / 2)) ** 2, dice: () => "Partiste el margen por la mitad. El ± ya va a cada lado." }],
    pistas: ["¿Cuántas veces cabe el margen en 1.96 desviaciones?", ({ S, e }) => `(1.96 × ${S}/${e})², y se redondea hacia arriba.`],
    solucion: ({ S, e }, c) => [`(1.96 × ${S}/${e})² = ${f(((1.96 * S) / e) ** 2, 1)}. Se redondea hacia arriba: ${c.r} hogares.`],
  },
  {
    id: "gemelo-estratos", tipo: "calcular", forma: "numero", nivel: 2, titulo: "Otros dos estratos",
    parametros: { W: [0.3, 0.4, 0.6, 0.7], n: [40, 50, 80], v: [[100, 400], [64, 225], [150, 90]] },
    calcula: ({ W, n, v }) => { const V = (W ** 2 * v[0] + (1 - W) ** 2 * v[1]) / n; return { V, r: sqrt(V) }; }, respuesta: (c) => c.r, decimales: 2, tol: 0.012,
    enunciado: ({ W, n, v }) => `El primer estrato tiene el ${f(100 * W, 0)} % de la población y el segundo, el ${f(100 - 100 * W, 0)} %. En cada uno entrevistas a ${n} y la población es enorme. Las varianzas son ${v[0]} y ${v[1]}. ¿Cuál es el error estándar del promedio total?`,
    errores: [
      { id: "dio-varianza", valor: (p, c) => c.V, dice: () => "Esa es la varianza. Falta la raíz." },
      { id: "pesos-sin-cuadrado", valor: ({ W, n, v }) => sqrt((W * v[0] + (1 - W) * v[1]) / n), dice: () => "Los pesos multiplican una varianza, así que van al cuadrado." },
      { id: "sin-pesos", valor: ({ n, v }) => sqrt((v[0] + v[1]) / n), dice: () => "Faltan los pesos: cada varianza se multiplica por el cuadrado de su parte de la población." }],
    pistas: ["¿Con qué factor entra la varianza de cada estrato?", ({ W, n, v }) => `${f(W, 1)}² × ${v[0]}/${n} + ${f(1 - W, 1)}² × ${v[1]}/${n}, y su raíz.`],
    solucion: ({ W, n, v }, c) => [`Varianza: ${f(W * W)} × ${v[0]}/${n} + ${f((1 - W) ** 2)} × ${v[1]}/${n} = ${f(c.V, 3)}.`, `Error estándar: √${f(c.V, 3)} = ${f(c.r)}.`],
  },
  {
    id: "gemelo-reparto", tipo: "calcular", forma: "numero", nivel: 2, titulo: "Otro reparto entre dos estratos",
    parametros: { N: [[5000, 3000], [9000, 1000], [4000, 6000]], S: [[8, 24], [12, 20], [30, 10]], n: [300, 500, 600] },
    calcula: ({ N, S, n }) => ({ r: (n * N[0] * S[0]) / (N[0] * S[0] + N[1] * S[1]) }), respuesta: (c) => c.r, decimales: 0, tol: 1,
    enunciado: ({ N, S, n: m }) => `Dos estratos tienen ${n(N[0])} y ${n(N[1])} hogares. Las desviaciones son ${S[0]} y ${S[1]}. Con ${m} entrevistas, ¿cuántas van al primero según Neyman?`,
    errores: [
      { id: "proporcional", valor: ({ N, n }) => (n * N[0]) / (N[0] + N[1]), dice: () => "Ese es el reparto proporcional." },
      { id: "solo-desviaciones", valor: ({ S, n }) => (n * S[0]) / (S[0] + S[1]), dice: () => "Usaste solo las desviaciones. Falta el tamaño." },
      { id: "el-otro", valor: ({ n }, c) => n - c.r, dice: () => "Esas van al segundo." }],
    pistas: ["El reparto sigue el tamaño por la desviación.", ({ N, S }) => `${n(N[0])} × ${S[0]} y ${n(N[1])} × ${S[1]}. ¿Qué parte de la suma tiene el primero?`],
    solucion: ({ N, S, n: m }, c) => [`${n(N[0])} × ${S[0]} = ${n(N[0] * S[0])} y ${n(N[1])} × ${S[1]} = ${n(N[1] * S[1])}.`, `Al primero le toca ${f((100 * c.r) / m, 1)} %: ${f(c.r, 0)} entrevistas.`],
  },
  {
    id: "gemelo-conglomerados", tipo: "calcular", forma: "numero", nivel: 2, titulo: "Otra muestra de colegios",
    parametros: { M: [40, 50, 80, 120], m: [5, 8, 10, 12], v: [60, 75, 120] }, calcula: ({ M, m, v }) => { const V = ((1 - m / M) * v) / m; return { V, r: sqrt(V) }; }, respuesta: (c) => c.r, decimales: 2, tol: 0.012,
    enunciado: ({ M, m, v }) => `De ${M} colegios del mismo tamaño sorteas ${m} y encuestas a todos sus alumnos. La varianza entre los promedios de colegio es ${v}. ¿Cuál es el error estándar del promedio?`,
    errores: [
      { id: "sin-correccion", valor: ({ m, v }) => sqrt(v / m), dice: ({ M, m }) => `Falta la corrección por población finita: visitaste ${m} de ${M}.` },
      { id: "dio-varianza", valor: (p, c) => c.V, dice: () => "Falta la raíz." }],
    pistas: ["¿Cuántos datos independientes hay, alumnos o colegios?", ({ M, m, v }) => `(1 − ${m}/${M}) × ${v}/${m}, y su raíz.`],
    solucion: ({ M, m, v }, c) => [`Varianza: (1 − ${m}/${M}) × ${v}/${m} = ${f(c.V, 3)}.`, `Error estándar: √${f(c.V, 3)} = ${f(c.r)}.`],
  },
  {
    id: "gemelo-cuantos-manzana", tipo: "calcular", forma: "numero", nivel: 2, titulo: "Otros costos de campo",
    parametros: { c1: [120, 150, 240, 300], c2: [15, 20, 30], rho: [0.05, 0.08, 0.2] }, calcula: ({ c1, c2, rho }) => ({ r: sqrt((c1 / c2) * ((1 - rho) / rho)) }), respuesta: (c) => c.r, decimales: 1, tol: 0.5,
    enunciado: ({ c1, c2, rho }) => `Llegar a una comunidad cuesta ${c1} soles y cada entrevista, ${c2}. La ICC es ${f(rho)}. ¿Cuántas entrevistas por comunidad convienen? Un entero cercano también vale.`,
    errores: [
      { id: "falta-la-raiz", valor: (p, c) => c.r ** 2, dice: () => "Falta la raíz." },
      { id: "solo-costos", valor: ({ c1, c2 }) => sqrt(c1 / c2), dice: () => "Usaste solo la razón de costos. Falta el parecido." }],
    pistas: ["Dos cosas deciden: cuánto cuesta llegar y cuánto se parecen los vecinos.", ({ c1, c2, rho }) => `√(${c1}/${c2} × ${f(1 - rho)}/${f(rho)}).`],
    solucion: ({ c1, c2, rho }, c) => [`√(${c1}/${c2} × ${f(1 - rho)}/${f(rho)}) = ${f(c.r, 1)}.`],
  },
  {
    id: "gemelo-desiguales", tipo: "calcular", forma: "numero", nivel: 1, titulo: "Otros cuatro pesos",
    parametros: { w: [[1, 1, 1, 3], [1, 1, 2, 4], [1, 2, 3, 6], [2, 2, 2, 6], [1, 1, 4, 4]] }, calcula: ({ w }) => { const s = w.reduce((a, b) => a + b), q = w.reduce((a, b) => a + b * b, 0); return { s, q, r: s ** 2 / q }; }, respuesta: (c) => c.r, decimales: 2, tol: 0.02,
    enunciado: ({ w }) => `Cuatro personas pesan ${w.slice(0, 3).join(", ")} y ${w[3]}. ¿Cuál es la muestra efectiva?`,
    errores: [
      { id: "efecto", valor: (p, c) => (4 * c.q) / c.s ** 2, dice: () => "Ese es el efecto de los pesos. Divide 4 entre ese número." },
      { id: "suma", valor: (p, c) => c.s, dice: () => "Esa es la suma de los pesos." }],
    pistas: ["Compara el cuadrado de la suma con la suma de los cuadrados.", (p, c) => `${c.s}²/${c.q}.`],
    solucion: (p, c) => [`La suma es ${c.s} y la suma de los cuadrados, ${c.q}. ${c.s}²/${c.q} = ${f(c.r)}.`],
  },
  {
    id: "gemelo-error-estandar", tipo: "calcular", forma: "numero", nivel: 2, titulo: "Otro distrito",
    parametros: { N: [400, 600, 1000], n: [40, 60, 80], v: [90, 150, 240] }, calcula: ({ N, n, v }) => { const V = ((1 - n / N) * v) / n; return { V, r: sqrt(V) }; }, respuesta: (c) => c.r, decimales: 2, tol: 0.012,
    enunciado: ({ N, n, v }) => `En un distrito de ${N} viviendas sorteas ${n}. La varianza de los alquileres de la muestra, en cientos de soles al cuadrado, es ${v}. ¿Cuál es el error estándar del promedio?`,
    errores: [
      { id: "sin-correccion", valor: ({ n, v }) => sqrt(v / n), dice: () => "Olvidaste la corrección por población finita." },
      { id: "dio-varianza", valor: (p, c) => c.V, dice: () => "Esa es la varianza estimada. Falta la raíz." },
      { id: "desviacion", valor: ({ v }) => sqrt(v), dice: () => "Esa es la desviación de los alquileres, no la de su promedio." }],
    pistas: ["¿Qué parte del distrito queda sin visitar?", ({ N, n, v }) => `√((1 − ${n}/${N}) × ${v}/${n}).`],
    solucion: ({ N, n, v }, c) => [`Varianza: (1 − ${n}/${N}) × ${v}/${n} = ${f(c.V, 3)}.`, `Error estándar: √${f(c.V, 3)} = ${f(c.r)}, en cientos de soles.`],
  },
];
