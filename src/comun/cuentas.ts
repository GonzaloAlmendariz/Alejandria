import { propios } from "./algebra";
import { cuantil, fijo, lee, leeLista, lnGamma, media, Phi, S2, Sxy, tCuantil } from "./numeros";

type Campo = [clave: string, rotulo: string, inicial: string];
/** En los campos de `listas` se escriben varios números; llegan en el segundo argumento. Los de `opcionales` pueden quedar vacíos. */
type Cuenta = { campos: Campo[]; listas?: string[]; opcionales?: string[]; hace: (x: Record<string, number>, listas: Record<string, number[]>) => { valor: string; dice: string } | string };
const num = (x: number) => (Math.abs(x) >= 100 ? fijo(x, 1) : Math.abs(x) < 0.1 && x !== 0 ? fijo(x, 4) : fijo(x, 2));
/** Una cantidad que la persona escribió: entera se repite igual, sin decimales. */
const cant = (x: number) => (Number.isInteger(x) ? String(x).replace("-", "−") : num(x));
const fpc = (n: number, N: number) => (Number.isFinite(N) && N > 0 ? 1 - n / N : 1);

const Z = cuantil(0.975), Z80 = cuantil(0.8);
/** El valor crítico al 95 % con v grados de libertad. Desde 500 ya coincide con el de la normal en dos decimales. */
const critico = (v: number) => (v >= 500 ? Z : tCuantil(0.975, v));
const grados = (v: number) => `${num(v).replace(/\.0+$/, "")} ${v === 1 ? "grado" : "grados"} de libertad`;
/** Con pocos casos esperados, el intervalo habitual de un porcentaje no llega a la confianza que declara. */
const pocos = (n: number, p: number) => { const k = (n * Math.min(p, 100 - p)) / 100; return k < 10 ? ` En la categoría menos frecuente se esperan ${fijo(k, 1)} casos. Con menos de 10, el intervalo habitual contiene el valor real menos veces de lo que declara. Conviene usar el de Wilson.` : ""; };
const SINPOBLACION = "La población debe ser de 1 o más. Si es muy grande, el campo puede quedar vacío.";
const PORGRUPOS = " Si se sortearon grupos y son pocos, el poder real es menor, porque depende de la cantidad de grupos.";
/** Poder de una comparación con v grados de libertad, si el efecto mide k errores estándar. Con pocos casos la desviación también varía, y se usa la aproximación normal a la t no central. */
const ajuste = (v: number) => { const t = critico(v); return v >= 500 ? { t, a: 1 } : { t: t * (1 - 1 / (4 * v)), a: Math.sqrt(1 + (t * t) / (2 * v)) }; };
const poderDe = (k: number, v: number) => { const { t, a } = ajuste(v); return Phi((k - t) / a) + Phi((-k - t) / a); };

/** Lo que alcanza con un presupuesto T, si llegar a una manzana cuesta M y cada entrevista E: el margen al 95 % de un porcentaje cercano a 50 para cada
 *  número de entrevistas por manzana, el mejor y la franja alrededor donde sube menos de 5 %. Null si no alcanza para dos manzanas. */
export function presupuesto({ T, M, E, r }: Record<string, number>) {
  const l = Array.from({ length: 200 }, (_, i) => i + 1).flatMap((b) => { const m = Math.floor(T / (M + b * E) + 1e-9); return m >= 2 ? [{ b, m, margen: 100 * Z * Math.sqrt((0.25 * (1 + (b - 1) * r)) / (m * b)) }] : []; });
  if (!l.length) return null;
  const k = l.reduce((a, x, i) => (x.margen < l[a].margen - 1e-9 ? i : a), 0), cabe = (i: number) => l[i] && l[i].margen <= 1.05 * l[k].margen;
  let a = k, z = k;
  while (cabe(a - 1)) a--;
  while (cabe(z + 1)) z++;
  return { l, mejor: l[k], de: l[a].b, hasta: l[z].b };
}

/** Calculadoras para usar con tus números. Un campo vacío de N quiere decir población enorme. */
export const CUENTAS: Record<string, Cuenta> = {
  "error-estandar": { campos: [["s", "Desviación, s", "9"], ["n", "Muestra, n", "100"], ["N", "Población, N", "900"], ["m", "Media", "21.6"]], opcionales: ["N", "m"], hace: ({ s, n, N, m }) => {
    if (!(n > 0) || s < 0) return "La muestra debe ser mayor que cero y la desviación no puede ser negativa.";
    if (N < 1) return SINPOBLACION;
    if (N < n) return "La muestra no puede ser mayor que la población.";
    const e = Math.sqrt((fpc(n, N) * s * s) / n), t = n > 1 ? critico(n - 1) : NaN;
    return { valor: num(e), dice: `Es el error estándar, en las unidades de tu variable.${!Number.isFinite(m) ? "" : n > 1 ? ` El intervalo al 95 % va de ${num(m - t * e)} a ${num(m + t * e)}. Con ${grados(n - 1)}, el error se multiplica por ${fijo(t, 2)}.` : " Con un solo caso no se puede calcular el intervalo."}${N > 0 ? ` Sin corrección sería ${num(s / Math.sqrt(n))}.` : ""}` };
  } },
  intervalo: { campos: [["m", "Estimación", "14.2"], ["e", "Error estándar", "0.458"], ["c", "Confianza, en %", "95"]], hace: ({ m, e, c }) => {
    if (!(c > 0 && c < 100) || e < 0) return "La confianza va entre 0 y 100, y el error no puede ser negativo.";
    const z = cuantil(0.5 + c / 200);
    return { valor: `${num(m - z * e)} a ${num(m + z * e)}`, dice: `Es la estimación más y menos ${fijo(z, 2)} errores estándar: un margen de ${num(z * e)}.` };
  } },
  "cuanta-gente": { campos: [["e", "Margen, en puntos", "5"], ["p", "Proporción, en %", "50"], ["N", "Población, N", ""], ["c", "Confianza, en %", "95"]], opcionales: ["N"], hace: ({ e, p, N, c }) => {
    if (N < 1) return SINPOBLACION;
    if (!(e > 0) || !(p > 0 && p < 100) || !(c > 0 && c < 100)) return "El margen debe ser mayor que cero; la proporción y la confianza, entre 0 y 100.";
    const z = cuantil(0.5 + c / 200), n0 = (z * z * p * (100 - p)) / (e * e), n = N > 0 ? n0 / (1 + (n0 - 1) / N) : n0;
    return { valor: String(Math.ceil(n - 1e-9)), dice: `personas que respondan, con muestra aleatoria simple.${N > 0 ? ` En una población enorme serían ${Math.ceil(n0 - 1e-9)}.` : ""} Con una muestra por manzanas o aulas hacen falta más.${e >= Math.min(p, 100 - p) ? ` Con ese margen, el intervalo incluye valores imposibles. Para una proporción de ${p} % conviene un margen de ${num(Math.min(p, 100 - p) / 3)} puntos o menos.` : ""}${pocos(Math.ceil(n - 1e-9), p)}` };
  } },
  fpc: { campos: [["n", "Muestra, n", "150"], ["N", "Población, N", "1200"]], hace: ({ n, N }) => (!(N > 0) || !(n > 0) || n > N ? "La muestra va de 1 hasta la población." : { valor: num(1 - n / N), dice: `La varianza se multiplica por ese número y el error estándar por su raíz, ${num(Math.sqrt(1 - n / N))}.` }) },
  peso: { campos: [["n", "Muestra, n", "8"], ["N", "Población, N", "40"], ["t", "Suma en la muestra", "55"]], opcionales: ["t"], hace: ({ n, N, t }) => (!(N > 0) || !(n > 0) || n > N ? "La muestra va de 1 hasta la población." : { valor: num(N / n), dice: `Cada entrevistado representa a ${num(N / n)} personas.${Number.isFinite(t) ? ` El total estimado es ${num((N / n) * t)}.` : ""}` }) },
  covarianza: { campos: [["a", "Covarianza", "3.5"], ["b", "Desviación de x", "2.1"], ["c", "Desviación de y", "2.5"]], hace: ({ a, b, c }) => { const r = a / b / c; return !(b > 0 && c > 0) ? "Las desviaciones deben ser mayores que cero." : Math.abs(r) > 1.0005 ? "La covarianza no puede ser tan grande con esas desviaciones. Revisa los números." : { valor: num(r), dice: "Es la correlación, que va de −1 a 1 y no depende de las unidades." }; } },
  estratos: { campos: [["w", "Estrato 1, % de la población", "50"], ["a", "Desviación, estrato 1", "10"], ["n", "Entrevistas, estrato 1", "50"], ["b", "Desviación, estrato 2", "17.3"], ["m", "Entrevistas, estrato 2", "50"]], hace: ({ w, a, n, b, m }) => {
    if (!(w > 0 && w < 100 && a >= 0 && b >= 0 && n > 0 && m > 0)) return "El porcentaje va entre 0 y 100 y las entrevistas deben ser más de cero.";
    const p = w / 100, e = Math.sqrt((p * p * a * a) / n + ((1 - p) ** 2 * b * b) / m), k = p * a + (1 - p) * b, t = n + m;
    return { valor: num(e), dice: `Es el error estándar del promedio de los dos estratos, en una población grande.${k > 0 ? ` Con las mismas ${t} entrevistas, el menor error posible es ${num(k / Math.sqrt(t))}, con ${Math.round((t * p * a) / k)} en el primero.` : ""}` };
  } },
  deff: { campos: [["n", "Entrevistas", "1200"], ["b", "Entrevistas por punto", "20"], ["r", "Correlación intraclase", "0.10"]], hace: ({ n, b, r }) => {
    if (!(n > 0 && b >= 1 && n >= b)) return "Hace falta al menos una entrevista por punto, y no más por punto que en total.";
    if (!(r <= 1 && 1 + (b - 1) * r > 0)) return "La correlación intraclase no puede pasar de 1 ni bajar de −1/(b − 1).";
    const d = 1 + (b - 1) * r;
    return { valor: fijo(d, 2), dice: `Es el efecto de diseño, cociente de varianzas. El de errores estándar es ${fijo(Math.sqrt(d), 2)}. Las ${n} entrevistas equivalen a ${Math.round(n / d)} de una muestra simple, y un porcentaje cercano a 50 tiene un margen de ±${fijo(100 * Z * Math.sqrt((0.25 * d) / n), 1)} puntos.` };
  } },
  "cuantos-manzana": { campos: [["T", "Presupuesto de campo", "60000"], ["M", "Costo de llegar a una manzana", "150"], ["E", "Costo de cada entrevista", "25"], ["r", "Correlación intraclase", "0.05"]], hace: ({ T, M, E, r }) => {
    if (!(T > 0) || !(E > 0) || M < 0) return "El presupuesto y el costo de cada entrevista deben ser mayores que cero.";
    if (!(r >= 0 && r <= 1)) return "La correlación intraclase va entre 0 y 1.";
    const p = presupuesto({ T, M, E, r });
    if (!p) return "El presupuesto no alcanza para dos manzanas.";
    const { mejor: { b, m, margen }, de, hasta } = p, f = Math.sqrt(((M / E) * (1 - r)) / r);
    return { valor: `${m} manzanas de ${b}`, dice: `Son ${m * b} entrevistas, con un margen de ${fijo(margen, 1)} puntos para un porcentaje cercano a 50, al 95 % de confianza.${r > 0 ? ` La fórmula da ${fijo(f, 1)} por manzana.` : ""}${hasta > de ? ` Entre ${de} y ${hasta} por manzana el margen sube menos de 5 %, así que ahí se puede elegir lo más práctico para el campo.` : ""} No incluye estratos, falta de respuesta ni pesos. La correlación es un supuesto: conviene probar dos valores.` };
  } },
  "dos-etapas": { campos: [["c", "Grupos elegidos", "10"], ["m", "Tamaño del grupo, según la lista", "40"], ["t", "Total de personas, según la lista", "2000"], ["r", "Personas encontradas en el grupo", "32"], ["b", "Personas elegidas en el grupo", "8"]], hace: ({ c, m, t, r, b }) => {
    if (!(c > 0 && m > 0 && t >= m && r > 0 && b > 0)) return "Todo debe ser mayor que cero, y el total no puede ser menor que el grupo.";
    if (b > r) return "No puedes elegir más personas de las que hay en el grupo.";
    const g = (c * m) / t;
    if (g > 1) return "El grupo es tan grande que su probabilidad pasa de 1. Se incluye siempre y el sorteo se hace entre los demás.";
    return { valor: num(t * r / (c * m * b)), dice: `Es el peso de cada persona elegida. El grupo sale con probabilidad ${num(g)} y, si sale, la persona con ${num(b / r)}. El producto es ${fijo((g * b) / r, 4)}.` };
  } },
  ultimo: { campos: [["z", "Estimación de cada unidad primaria", "18, 25, 21, 30, 26"]], listas: ["z"], hace: (_, { z }) => {
    if (z.length < 2 || z.some((v) => !Number.isFinite(v))) return "Escribe al menos dos números, separados por comas y con punto decimal.";
    const e = Math.sqrt(S2(z) / z.length), m = media(z), q = tCuantil(0.975, z.length - 1);
    return { valor: num(e), dice: `Es el error estándar. La estimación es ${num(m)}. Con ${z.length - 1} grados de libertad el valor crítico es ${fijo(q, 2)}, y el intervalo al 95 % va de ${num(m - q * e)} a ${num(m + q * e)}.` };
  } },
  calibracion: { campos: [["a", "Peso total: mujeres en A", "400"], ["b", "Mujeres en B", "200"], ["c", "Hombres en A", "300"], ["d", "Hombres en B", "100"], ["f", "Total real de mujeres", "500"], ["g", "Total real en A", "600"], ["p", "Población", "1000"]], hace: ({ a, b, c, d, f, g, p }) => {
    if (!(Math.min(a, b, c, d) > 0 && f > 0 && g > 0 && p > f && p > g)) return "Los cuatro grupos necesitan peso, y la población debe ser mayor que cada total.";
    let w = [a, b, c, d];
    for (let i = 0; i < 500; i++) {
      const [m, h] = [f / (w[0] + w[1]), (p - f) / (w[2] + w[3])];
      w = [w[0] * m, w[1] * m, w[2] * h, w[3] * h];
      const [x, y] = [g / (w[0] + w[2]), (p - g) / (w[1] + w[3])];
      w = [w[0] * x, w[1] * y, w[2] * x, w[3] * y];
    }
    return { valor: w.map((v) => fijo(v, 0)).join(", "), dice: `Son los cuatro grupos después del raking: mujeres en A, mujeres en B, hombres en A y hombres en B. Multiplica los pesos por ${[a, b, c, d].map((v, i) => fijo(w[i] / v, 3)).join(", ")}.` };
  } },
  "sesgo-varianza": { campos: [["n", "Entrevistas", "600"], ["p", "Porcentaje", "50"], ["f", "Efecto de diseño", "1"], ["b", "Sesgo, en puntos", "5"]], hace: ({ n, p, f, b }) => {
    if (!(n > 0 && f > 0 && p > 0 && p < 100)) return "El porcentaje va entre 0 y 100, y lo demás debe ser mayor que cero.";
    const e = Math.sqrt((f * p * (100 - p)) / n), t = Math.hypot(e, b), k = b / e;
    return { valor: fijo(t, 2), dice: `Es la raíz del error cuadrático medio, en puntos. El error estándar es ${fijo(e, 2)}. El ${fijo((100 * b * b) / (t * t), 0)} % del error cuadrático medio viene del sesgo, y el intervalo del 95 % contiene el valor real el ${fijo(100 * (Phi(1.96 - k) - Phi(-1.96 - k)), 1)} % de las veces.${pocos(n / f, p)}` };
  } },
  fiabilidad: { campos: [["r", "Correlación entre preguntas", "0.40"], ["k", "Número de preguntas", "4"], ["m", "Fiabilidad deseada", "0.80"]], opcionales: ["m"], hace: ({ r, k, m }) => {
    if (!(r > 0 && r < 1 && k >= 1)) return "La correlación va entre 0 y 1, y hace falta al menos una pregunta.";
    const a = (k * r) / (1 + (k - 1) * r);
    return { valor: fijo(a, 2), dice: `Es la fiabilidad del promedio, igual al alfa de Cronbach si las preguntas son paralelas. Su correlación máxima con el concepto es ${fijo(Math.sqrt(a), 2)}.${m > 0 && m < 1 ? ` Para llegar a ${m} hacen falta ${Math.ceil((m * (1 - r)) / (r * (1 - m)) - 1e-9)} preguntas así.` : ""}` };
  } },
  "mal-elegidos": { campos: [["n", "Respuestas", "10000"], ["p", "Población", "25000000"], ["r", "Relación entre participar y opinar", "0.005"]], hace: ({ n, p, r }) => {
    if (!(n > 0 && p > n && Math.abs(r) <= 1)) return "Las respuestas deben ser menos que la población, y la relación va de −1 a 1.";
    const f = n / p, e = Math.abs(r) * Math.sqrt((1 - f) / f) * 50;
    return { valor: r ? fijo(f / (1 - f) / (r * r), 0) : fijo(n, 0), dice: `Es el tamaño de una muestra sorteada con un error parecido. En un porcentaje cercano a 50, el error es de ${e > 50 ? "más de 50" : num(e)} puntos. La fórmula del margen daría ±${num(98 / Math.sqrt(n))}.` };
  } },
  recta: { campos: [["x", "Valores de x", "1 2 3"], ["y", "Valores de y", "4 3 8"]], listas: ["x", "y"], hace: (_, { x, y }) => {
    if (x.length < 2 || x.length !== y.length) return "Escribe la misma cantidad de valores en las dos listas.";
    if (S2(x) === 0) return "Todos los x son iguales: no hay pendiente.";
    const b = Sxy(x, y) / S2(x), a = media(y) - b * media(x);
    return { valor: num(b), dice: `Es la pendiente. La recta es ${num(a)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}x${S2(y) > 0 ? `, y explica el ${fijo((100 * Sxy(x, y) ** 2) / S2(x) / S2(y), 1)} % de la variación de y` : ""}.` };
  } },
  omitida: { campos: [["b", "Coeficiente con todo incluido", "1.1"], ["g", "Efecto de la variable omitida", "4"], ["d", "Cambio de la omitida cuando x sube en 1", "0.2"]], hace: ({ b, g, d }) => {
    const s = g * d;
    return { valor: num(b + s), dice: `Es el coeficiente sin esa variable. El sesgo es ${num(s)}${s === 0 ? "." : `: el coeficiente sale ${s > 0 ? "más alto" : "más bajo"} que el de la regresión completa.`}` };
  } },
  robusto: { campos: [["n", "Casos, grupo 1", "50"], ["s", "Desviación, grupo 1", "200"], ["m", "Casos, grupo 2", "450"], ["t", "Desviación, grupo 2", "80"]], hace: ({ n, s, m, t }) => {
    if (!(n > 1 && m > 1 && s >= 0 && t >= 0 && s + t > 0)) return "Cada grupo necesita al menos dos casos y alguna dispersión.";
    const r = Math.sqrt(s ** 2 / n + t ** 2 / m), c = Math.sqrt((((n - 1) * s ** 2 + (m - 1) * t ** 2) / (n + m - 2)) * (1 / n + 1 / m));
    return { valor: num(r), dice: `Es el error robusto de la diferencia (HC2). El error común es ${num(c)}, ${Math.abs(c / r - 1) < 0.02 ? "casi igual." : c < r ? "menor de lo debido." : "mayor de lo debido."}` };
  } },
  log: { campos: [["b", "Coeficiente sobre ln(y)", "0.40"]], hace: ({ b }) => Math.abs(b) > 20 ? "Ese coeficiente es demasiado grande para leerlo así." : { valor: `${fijo(100 * (Math.exp(b) - 1), 1)} %`, dice: `Es el cambio en y cuando x sube en 1. La lectura aproximada da ${fijo(100 * b, 1)} %.` } },
  agrupados: { campos: [["b", "Casos por grupo", "25"], ["g", "Grupos", "40"], ["r", "Correlación intraclase de y", "0.20"], ["x", "Correlación intraclase de x (1 si no varía en el grupo)", "1"]], hace: ({ b, g, r, x }) => {
    const f = 1 + (b - 1) * r * x;
    if (!(b >= 1 && g > 1 && r >= 0 && r <= 1 && x <= 1 && f > 0)) return "Revisa los números: las correlaciones van de 0 a 1.";
    return { valor: num(f), dice: `La varianza se multiplica por ese número y el error estándar, por ${num(Math.sqrt(f))}. Los ${fijo(b * g, 0)} casos equivalen a ${fijo((b * g) / f, 0)}.${g < 30 ? " Con tan pocos grupos, el error agrupado también resulta menor de lo debido. Conviene usar CR2." : ""}` };
  } },
  "pesos-regresion": { campos: [["n", "Hogares, zona 1", "800"], ["v", "Varianza de x, zona 1", "1"], ["b", "Efecto, zona 1", "1"], ["m", "Hogares, zona 2", "200"], ["w", "Varianza de x, zona 2", "4"], ["c", "Efecto, zona 2", "3"]], hace: ({ n, v, b, m, w, c }) => n > 0 && m > 0 && v >= 0 && w >= 0 && v + w > 0 ? { valor: num((n * v * b + m * w * c) / (n * v + m * w)), dice: `Es el coeficiente de la regresión con pesos, controlando la zona. El efecto promedio de los hogares es ${num((n * b + m * c) / (n + m))}.` } : "Los hogares deben ser más que cero, y x tiene que variar en alguna zona." },
  "si-no": { campos: [["p", "Probabilidad de partida, en %", "23.1"], ["b", "Coeficiente logístico", "0.7"]], hace: ({ p, b }) => {
    if (!(p > 0 && p < 100) || Math.abs(b) > 20) return "La probabilidad debe ser mayor que 0 y menor que 100.";
    const r = Math.exp(b), q = (100 * r * p) / (100 - p + r * p);
    return { valor: `${fijo(q, 1)} %`, dice: `Es la nueva probabilidad: ${fijo(Math.abs(q - p), 1)} puntos ${q >= p ? "más" : "menos"}. La razón de momios es ${num(r)}.` };
  } },
  likert: { campos: [["p", "Porcentajes, de la opción 1 a la última", "10 20 40 20 10"]], listas: ["p"], hace: (_, { p }) => {
    const t = p.reduce((a, b) => a + b, 0);
    if (p.length < 2 || p.some((x) => x < 0) || t <= 0) return "Escribe los porcentajes en orden.";
    const n = p.length;
    return { valor: `${fijo((100 * (p[n - 1] + p[n - 2])) / t, 0)} %`, dice: `Es la suma de las dos opciones más altas. El promedio es ${num(p.reduce((a, x, i) => a + x * (i + 1), 0) / t)} de ${n}.${Math.abs(t - 100) > 1 ? ` Los porcentajes suman ${num(t)} y se ajustaron a 100.` : ""}` };
  } },
  multinivel: { campos: [["y", "Promedio del grupo", "80"], ["n", "Casos del grupo", "5"], ["m", "Promedio general", "60"], ["r", "Correlación intraclase", "0.10"]], hace: ({ y, n, m, r }) => {
    if (!(n >= 1 && r >= 0 && r <= 1)) return "Hace falta al menos un caso y una correlación entre 0 y 1.";
    const l = (n * r) / (1 + (n - 1) * r);
    return { valor: num(m + l * (y - m)), dice: `El grupo pesa ${fijo(100 * l, 0)} % y el promedio general, ${fijo(100 - 100 * l, 0)} %.` };
  } },
  areas: { campos: [["y", "Resultado de la encuesta", "50"], ["e", "Error estándar de la encuesta", "8"], ["m", "Predicción del modelo", "38"], ["a", "Desviación del modelo", "4"]], hace: ({ y, e, m, a }) => {
    if (!(e > 0 && a > 0)) return "Los dos errores deben ser mayores que cero.";
    const g = a ** 2 / (a ** 2 + e ** 2);
    return { valor: num(g * y + (1 - g) * m), dice: `La encuesta pesa ${fijo(100 * g, 0)} %. El error baja de ${num(e)} a ${num(Math.sqrt(g) * e)}.` };
  } },
  did: { campos: [["a", "Con programa, antes", "46"], ["b", "Con programa, después", "58"], ["c", "Sin programa, antes", "50"], ["d", "Sin programa, después", "55"], ["ea", "Error estándar, con programa, antes", ""], ["eb", "Error estándar, con programa, después", ""], ["ec", "Error estándar, sin programa, antes", ""], ["ed", "Error estándar, sin programa, después", ""]], opcionales: ["ea", "eb", "ec", "ed"], hace: ({ a, b, c, d, ea, eb, ec, ed }) => {
    const y = b - a - (d - c), s = Math.hypot(ea, eb, ec, ed);
    if ([ea, eb, ec, ed].some((e) => e < 0)) return "Los errores no pueden ser negativos.";
    return { valor: num(y), dice: `Es el efecto, si los cambios sin programa habrían sido iguales. ${Number.isNaN(s) ? "Con los cuatro errores estándar se obtiene su intervalo. Sin ellos no se sabe si el efecto se distingue de cero." : `Con muestras separadas, su intervalo de 95 % va de ${num(y - 1.96 * s)} a ${num(y + 1.96 * s)}.`} Un grupo cambió ${num(b - a)} y el otro, ${num(d - c)}.${c > 0 && a > 0 ? ` Suponiendo el mismo cambio en porcentaje, daría ${num(b - (a * d) / c)}.` : ""}` };
  } },
  prohibidas: { campos: [["a", "Temprana, primer año", "2"], ["b", "Temprana, segundo año", "6"], ["c", "Tardía, primer año", "2"]], hace: ({ a, b, c }) => ({ valor: num(a + (c - b) / 2), dice: `Es el resultado de la regresión habitual con esos tres efectos. El promedio de los tres es ${num((a + b + c) / 3)}. La comparación permitida da ${num(a)} y la prohibida, ${num(c - (b - a))}.` }) },
  aguanta: { campos: [["e", "Efecto", "5"], ["s", "Error estándar", "1"], ["d", "Mayor salto previo", "2"]], hace: ({ e, s, d }) => {
    if (!(s > 0 && d > 0)) return "El error y el salto deben ser mayores que cero.";
    const q = (Math.abs(e) - 1.96 * s) / d;
    return q <= 0 ? { valor: "0", dice: "El intervalo contiene el cero incluso con tendencias paralelas." } : { valor: num(q), dice: "Es el valor de quiebre: cuántas veces el mayor salto previo tendría que desviarse la tendencia para que el intervalo llegue al cero." };
  } },
  rd: { campos: [["a", "Con programa, en el corte", "19.0"], ["e", "Error estándar, con programa", "0.8"], ["b", "Sin programa, en el corte", "16.5"], ["f", "Error estándar, sin programa", "0.9"]], hace: ({ a, e, b, f }) => {
    if (!(e >= 0 && f >= 0 && e + f > 0)) return "Los errores no pueden ser negativos.";
    const d = a - b, s = Math.sqrt(e * e + f * f);
    return { valor: num(d), dice: `Es el efecto en el corte. Intervalo de 95 %: de ${num(d - 1.96 * s)} a ${num(d + 1.96 * s)}.` };
  } },
  filtraciones: { campos: [["y", "Salto en el resultado", "40"], ["a", "Participación bajo el corte, en %", "15"], ["b", "Participación sobre el corte, en %", "65"]], hace: ({ y, a, b }) => [a, b].some((v) => !(v >= 0 && v <= 100)) ? "La participación va entre 0 y 100." : a === b ? "La participación no cambia en el corte, y el efecto no se puede calcular." : { valor: num((100 * y) / (b - a)), dice: `Es el efecto de participar en quienes entraron por pasar el corte, que son ${num(Math.abs(b - a))} de cada 100.` } },
  iv: { campos: [["y", "Resultado con oferta", "1060"], ["x", "Resultado sin oferta", "1000"], ["d", "Participación con oferta, en %", "60"], ["c", "Participación sin oferta, en %", "20"]], hace: ({ y, x, d, c }) => {
    if ([d, c].some((v) => !(v >= 0 && v <= 100))) return "La participación va entre 0 y 100.";
    const p = (d - c) / 100;
    return p === 0 ? "La oferta no cambia la participación, así que no sirve como instrumento." : { valor: num((y - x) / p), dice: `La oferta cambia el resultado en ${num(y - x)} y la participación en ${num(p)}. Si además sumara 1 al resultado por otra vía, el sesgo sería de ${num(1 / Math.abs(p))}.` };
  } },
  debil: { campos: [["p", "Primera etapa", "0.08"], ["e", "Error estándar", "0.025"]], hace: ({ p, e }) => {
    if (!(e > 0)) return "El error debe ser mayor que cero.";
    const f = (p / e) ** 2;
    return { valor: num(f), dice: `Es el F de la primera etapa. ${f < 10 ? "El instrumento es débil. Conviene usar Anderson-Rubin." : f < 104.7 ? "Pasa de 10, pero el intervalo con 1.96 todavía es demasiado angosto. Conviene usar Anderson-Rubin." : "Alcanza para usar el intervalo habitual."}` };
  } },
  emparejar: { campos: [["a", "Efecto, grupo 1", "2"], ["n", "Participantes, grupo 1", "80"], ["m", "No participantes, grupo 1", "20"], ["b", "Efecto, grupo 2", "4"], ["k", "Participantes, grupo 2", "20"], ["l", "No participantes, grupo 2", "80"]], hace: ({ a, n, m, b, k, l }) => {
    if (!(n > 0 && m > 0 && k > 0 && l > 0)) return "En cada grupo hacen falta participantes y no participantes. Si no, no hay traslape.";
    return { valor: num((a * n + b * k) / (n + k)), dice: `Es el efecto promedio en los participantes. En toda la población es ${num((a * (n + m) + b * (k + l)) / (n + m + k + l))}. Un participante del grupo 1 pesa ${num((n + m) / n)}, y uno del grupo 2, ${num((k + l) / k)}.` };
  } },
  "dos-maneras": { campos: [["a", "Persona 1", "1"], ["b", "Persona 2", "2"], ["c", "Persona 3", "6"]], hace: ({ a, b, c }) => {
    const m = (a + b + c) / 3, t = a * a + b * b + c * c, d = t - 3 * m * m;
    return { valor: num(Math.sqrt(t)), dice: `Es el largo de la flecha. Al cuadrado, ${num(t)}: ${num(3 * m * m)} del promedio y ${num(d)} de la variación. La varianza es ${num(d / 2)}.` };
  } },
  combinacion: { campos: [["a", "u, primera", "2"], ["c", "u, segunda", "1"], ["b", "v, primera", "-1"], ["d", "v, segunda", "1"], ["p", "Punto, primera", "0.5"], ["q", "Punto, segunda", "2.5"]], hace: ({ a, b, c, d, p, q }) => {
    const D = a * d - b * c;
    return D === 0 ? "Las dos flechas están en la misma recta y no llegan a todo el plano." : { valor: `${num((p * d - b * q) / D)} y ${num((a * q - p * c) / D)}`, dice: "Son las cantidades de u y de v que llegan al punto. Es la única combinación posible." };
  } },
  matriz: { campos: [["a", "Fila 1, columna 1", "2"], ["b", "Fila 1, columna 2", "-1"], ["c", "Fila 2, columna 1", "1"], ["d", "Fila 2, columna 2", "1"], ["x", "Punto, primera", "3"], ["y", "Punto, segunda", "2"]], hace: ({ a, b, c, d, x, y }) => ({ valor: `${num(a * x + b * y)} y ${num(c * x + d * y)}`, dice: "Es la nueva posición del punto." }) },
  determinante: { campos: [["a", "Fila 1, columna 1", "2"], ["b", "Fila 1, columna 2", "0.5"], ["c", "Fila 2, columna 1", "0.5"], ["d", "Fila 2, columna 2", "1.5"]], hace: ({ a, b, c, d }) => {
    const D = a * d - b * c;
    return { valor: num(D), dice: D === 0 ? "El plano se reduce a una recta o a un punto, y la matriz no tiene inversa." : `Cualquier área se multiplica por ${num(Math.abs(D))}.${D < 0 ? " Además, el plano queda invertido, como en un espejo." : ""}` };
  } },
  punto: { campos: [["x", "Valores de x", "1 2 3"], ["y", "Valores de y", "1 2 6"]], listas: ["x", "y"], hace: (_, { x, y }) => {
    if (x.length !== y.length || x.length < 2) return "Las dos listas deben tener el mismo largo.";
    const p = x.reduce((t, v, i) => t + v * y[i], 0), r = Sxy(x, y) / Math.sqrt(S2(x) * S2(y));
    return { valor: num(p), dice: isFinite(r) ? `Es el producto punto. Sin sus promedios, el coseno es ${fijo(r, 3)}, que es la correlación, y el ángulo, ${fijo((Math.acos(Math.max(-1, Math.min(1, r))) * 180) / Math.PI, 0)} grados.` : "Es el producto punto. Una de las dos no varía, así que no hay correlación." };
  } },
  proyeccion: { campos: [["x", "Valores de x", "1 2 3"], ["y", "Valores de y", "6 6 12"]], listas: ["x", "y"], hace: (_, { x, y }) => {
    if (x.length !== y.length || x.length < 2) return "Las dos listas deben tener el mismo largo.";
    if (!S2(x)) return "x no varía: su columna repite a la de unos.";
    const b = Sxy(x, y) / S2(x), a = media(y) - b * media(x), e = y.map((v, i) => v - a - b * x[i]), q = e.reduce((t, v) => t + v * v, 0), T = S2(y) * (y.length - 1);
    return { valor: `${num(a)} + ${num(b)}x`, dice: `Residuos: ${e.map((v) => num(v)).join(", ")}. Sus cuadrados suman ${num(q)}.${T ? ` R² = ${num(1 - q / T)}, un ángulo de ${fijo((Math.acos(Math.sqrt(Math.max(0, 1 - q / T))) * 180) / Math.PI, 0)} grados.` : ""}` };
  } },
  rango: { campos: [["r", "Correlación entre dos variables", "0.9"]], hace: ({ r }) => Math.abs(r) >= 1 ? "Una variable se obtiene de la otra. R muestra NA en su coeficiente." : { valor: num(1 / (1 - r * r)), dice: `Es el VIF. El error estándar de cada coeficiente se multiplica por ${num(1 / Math.sqrt(1 - r * r))}.` } },
  sistemas: { campos: [["a", "Ecuación 1: por x", "3"], ["b", "Ecuación 1: por y", "6"], ["e", "Ecuación 1: resultado", "24"], ["c", "Ecuación 2: por x", "6"], ["d", "Ecuación 2: por y", "14"], ["f", "Ecuación 2: resultado", "54"]], hace: ({ a, b, e, c, d, f }) => {
    const D = a * d - b * c;
    return D ? { valor: `${num((e * d - b * f) / D)} y ${num((a * f - e * c) / D)}`, dice: "Los valores de x e y. Es la única solución." } : a * f === c * e && b * f === d * e ? "Una ecuación repite a la otra: hay infinitas soluciones." : "Las ecuaciones se contradicen: no hay solución.";
  } },
  inversa: { campos: [["a", "Fila 1, columna 1", "3"], ["b", "Fila 1, columna 2", "6"], ["c", "Fila 2, columna 1", "6"], ["d", "Fila 2, columna 2", "14"]], hace: ({ a, b, c, d }) => {
    const D = a * d - b * c;
    return D ? { valor: `${num(d / D)}, ${num(-b / D)}`, dice: `Es la primera fila. La segunda: ${num(-c / D)}, ${num(a / D)}. El determinante es ${num(D)}.` } : "El determinante es cero: no tiene inversa.";
  } },
  nucleo: { campos: [["m", "Unidades", "20"], ["k", "Condiciones independientes", "2"]], hace: ({ m, k }) => !(m >= 1 && k >= 0) ? "Escribe números positivos." : k >= m ? "Las condiciones fijan todos los valores: no queda ninguna dirección libre." : { valor: String(m - k), dice: "Son las direcciones que mantienen las condiciones." } },
  "var-combinacion": { campos: [["a", "Coeficiente de la primera", "1"], ["v", "Varianza de la primera", "5"], ["b", "Coeficiente de la segunda", "-1"], ["w", "Varianza de la segunda", "5"], ["c", "Covarianza", "3"]], hace: ({ a, v, b, w, c }) => {
    if (!(v >= 0 && w >= 0)) return "Las varianzas no pueden ser negativas.";
    if (c * c > v * w * (1 + 1e-9)) return "Esa covarianza no es posible: la correlación pasaría de 1.";
    const V = Math.max(0, a * a * v + b * b * w + 2 * a * b * c);
    return { valor: num(V), dice: `Es la varianza. El error estándar es ${num(Math.sqrt(V))}. Sin la covarianza daría ${num(a * a * v + b * b * w)}.` };
  } },
  altura: { campos: [["a", "Altura inicial", "60"], ["b", "Altura final", "42"], ["t", "Avance", "6"]], hace: ({ a, b, t }) => (!t ? "El avance no puede ser cero." : { valor: num((b - a) / t), dice: `Es la pendiente, por cada unidad de avance.${a !== b ? ` Con la misma pendiente, ${num(Math.abs(t))} unidades después la altura será ${num(b + (b - a))}.` : ""}` }) },
  derivada: { campos: [["n", "Entrevistas", "400"], ["p", "Proporción, en %", "50"]], hace: ({ n, p }) => {
    if (!(n > 0 && p > 0 && p < 100)) return "Las entrevistas deben ser más de cero y la proporción, entre 0 y 100.";
    const k = Z * Math.sqrt(p * (100 - p));
    return { valor: num((-50 * k) / n ** 1.5), dice: `Es el cambio del margen, en puntos, por cada 100 entrevistas más, según la pendiente en ${cant(n)}. El margen ahí es de ${num(k / Math.sqrt(n))} puntos.` };
  } },
  siguiente: { campos: [["s", "Desviación", "9"], ["n", "Entrevistas actuales", "400"], ["m", "Entrevistas adicionales", "100"], ["c", "Costo por entrevista", "50"]], hace: ({ s, n, m, c }) => {
    if (!(s > 0 && n > 0 && m > 0)) return "La desviación y las entrevistas deben ser mayores que cero.";
    const a = s / Math.sqrt(n), b = s / Math.sqrt(n + m);
    return { valor: num(a - b), dice: `Es la reducción del error estándar: de ${num(a)} a ${num(b)}, un ${fijo(100 * (1 - b / a), 1)} % menos.${c > 0 ? ` El costo es ${cant(c * m)}.` : ""}` };
  } },
  minimo: { campos: [["x", "Datos", "2, 4, 6, 8"], ["c", "Resumen", "6"]], listas: ["x"], hace: ({ c }, { x }) => {
    if (!x.length || x.some((v) => !Number.isFinite(v)) || !Number.isFinite(c)) return "Escribe los datos separados por comas y con punto decimal, y un resumen.";
    const m = media(x), S = (k: number) => x.reduce((a, v) => a + (v - k) ** 2, 0), d = -2 * x.reduce((a, v) => a + v - c, 0);
    return { valor: num(S(c)), dice: `Es la suma de cuadrados, con pendiente ${num(d)}. La menor suma posible es ${num(S(m))} y se obtiene en el promedio, ${num(m)}.` };
  } },
  "optimo-manzana": { campos: [["a", "Costo por manzana", "90"], ["b", "Costo por entrevista", "10"], ["r", "Correlación, ρ", "0.10"], ["m", "Entrevistas por manzana", "15"]], hace: ({ a, b, r, m }) => {
    if (!(a > 0 && b > 0 && r > 0 && r < 1 && m >= 1)) return "Los costos deben ser mayores que cero, la correlación entre 0 y 1, y al menos una entrevista.";
    const g = (x: number) => ((a + b * x) * (1 + (x - 1) * r)) / x, o = Math.max(1, Math.sqrt((a / b) * ((1 - r) / r)));
    return { valor: num(o), dice: `Es el número óptimo por manzana, con un costo de ${num(g(o))} por entrevista efectiva. Con ${cant(m)} el costo es ${num(g(m))}, un ${fijo(100 * (g(m) / g(o) - 1), 1)} % más.` };
  } },
  parcial: { campos: [["b", "Coeficiente de x", "80"], ["k", "Interacción", "1.5"], ["z", "Valor de la otra variable", "40"]], hace: ({ b, k, z }) => ({ valor: num(b + k * z), dice: `Es el efecto de una unidad más de x cuando la otra vale ${num(z)}.${k && -b / k > 0 ? ` Sería cero en ${num(-b / k)}, si los datos llegan a ese valor.` : ""}` }) },
  lagrange: { campos: [["a", "Hogares, zona 1", "600"], ["s", "Desviación, zona 1", "4"], ["c", "Costo por entrevista, zona 1", "10"], ["b", "Hogares, zona 2", "300"], ["t", "Desviación, zona 2", "16"], ["d", "Costo por entrevista, zona 2", "40"], ["p", "Presupuesto", "3000"]], hace: ({ a, s, c, b, t, d, p }) => {
    if (!(Math.min(a, s, c, b, t, d, p) > 0)) return "Todo debe ser mayor que cero.";
    const K = a * s * Math.sqrt(c) + b * t * Math.sqrt(d), n = (p * a * s) / Math.sqrt(c) / K, m = (p * b * t) / Math.sqrt(d) / K;
    if (n > a || m > b) return `El reparto supera los hogares de la zona ${n > a ? 1 : 2}. Conviene entrevistarlos a todos y usar el resto del presupuesto en la otra.`;
    return { valor: `${num(n)} y ${num(m)}`, dice: `Antes de redondear. La varianza del promedio sería ${num((K / (a + b)) ** 2 / p)}, sin corrección, y mil más de presupuesto la dejaría en ${num((K / (a + b)) ** 2 / (p + 1000))}.` };
  } },
  taylor: { campos: [["f", "Altura en el punto", "0.1"], ["d", "Pendiente", "-0.0005"], ["s", "Segunda derivada", "0.0000075"], ["h", "Distancia al punto", "21"]], hace: ({ f, d, s, h }) => ({ valor: fijo(f + d * h + (s * h * h) / 2, 4), dice: `Es la parábola. La recta sola da ${fijo(f + d * h, 4)}, y la diferencia es ${fijo((s * h * h) / 2, 4)}.` }) },
  delta: { campos: [["y", "Numerador, un total por grupo", "14, 15, 8, 23"], ["x", "Denominador, un total por grupo", "20, 30, 20, 30"]], listas: ["x", "y"], hace: (_, { x, y }) => {
    if (x.length !== y.length || x.length < 2 || [...x, ...y].some((v) => !Number.isFinite(v))) return "Escribe la misma cantidad de números en las dos listas, separados por comas.";
    const m = media(x); if (!m) return "El promedio del denominador no puede ser cero.";
    const R = media(y) / m, e = Math.sqrt(S2(y.map((v, i) => v - R * x[i])) / x.length) / Math.abs(m);
    return { valor: num(e), dice: `Es el error estándar de la razón, que vale ${num(R)}. Supone que los grupos se eligieron al azar, con la misma probabilidad y desde una población grande.` };
  } },
  pedacitos: { campos: [["x", "Ancho de cada tramo", "1, 1, 1, 1"], ["y", "Altura en cada tramo", "5.25, 11.25, 11.25, 5.25"]], listas: ["x", "y"], hace: (_, { x, y }) => {
    if (!x.length || x.length !== y.length || [...x, ...y].some((v) => !Number.isFinite(v)) || x.some((v) => v <= 0)) return "Escribe la misma cantidad de anchos y de alturas, separados por comas. Los anchos deben ser mayores que cero.";
    const T = x.reduce((a, v, i) => a + v * y[i], 0), A = x.reduce((a, v) => a + v, 0);
    return { valor: num(T), dice: `Es la suma de altura por ancho. La altura promedio es ${num(T / A)}, en un ancho total de ${num(A)}.` };
  } },
  "altura-prob": { campos: [["a", "Mínimo de la variable", "20"], ["b", "Máximo de la variable", "40"], ["c", "Inicio del tramo", "25"], ["d", "Fin del tramo", "30"]], hace: ({ a, b, c, d }) => {
    if (!(b > a) || !(d >= c)) return "Cada tramo debe terminar después de donde empieza.";
    const p = Math.max(0, Math.min(b, d) - Math.max(a, c)) / (b - a);
    return { valor: num(p), dice: `Es la probabilidad, si todos los valores tienen la misma densidad. La altura es ${num(1 / (b - a))} por unidad.` };
  } },
  densidad: { campos: [["m", "Promedio", "20"], ["s", "Desviación", "8"], ["x", "Valor", "28"], ["n", "Muestra", "400"]], hace: ({ m, s, x, n }) => {
    if (!(s > 0) || !Number.isFinite(x) || !Number.isFinite(m)) return "La desviación debe ser mayor que cero.";
    const z = (x - m) / s, F = Phi(z), f = Math.exp((-z * z) / 2) / (s * Math.sqrt(2 * Math.PI));
    return { valor: fijo(F, 3), dice: `Es la parte que queda por debajo, si la distribución es normal. La densidad ahí es ${fijo(f, 4)}.${n > 0 && F > 0.001 && F < 0.999 ? ` Como percentil, su error estándar con ${cant(n)} casos es ${num(Math.sqrt((F * (1 - F)) / n) / f)}.` : ""}` };
  } },
  gini: { campos: [["x", "Ingresos, uno por persona", "2, 4, 6, 8"]], listas: ["x"], hace: (_, { x }) => {
    if (x.length < 2 || x.some((v) => !Number.isFinite(v) || v < 0) || !x.some((v) => v > 0)) return "Escribe al menos dos ingresos, sin negativos, separados por comas.";
    const o = [...x].sort((a, b) => a - b), T = o.reduce((a, v) => a + v, 0), n = o.length, G = o.reduce((a, v, i) => a + v * (2 * i + 1 - n), 0) / (n * T), k = Math.floor(n / 2);
    return { valor: fijo(G, 3), dice: `Los ${k} de menos ingreso, de ${n}, tienen ${fijo((100 * o.slice(0, k).reduce((a, v) => a + v, 0)) / T, 1)} % del total. Con muestras chicas se corrige por n/(n − 1): ${fijo((G * n) / (n - 1), 3)}.` };
  } },
  propios: { campos: [["a", "Varianza de la primera", "5"], ["d", "Varianza de la segunda", "5"], ["b", "Covarianza", "3"]], hace: ({ a, d, b }) => {
    if (![a, d, b].every(Number.isFinite)) return "Escribe los tres números.";
    const { l, v } = propios([[a, b], [b, d]]), T = l[0] + l[1], g = Math.round((Math.atan2(v[0][1], v[0][0]) * 180) / Math.PI);
    return { valor: `${num(l[0])} y ${num(l[1])}`, dice: `${Math.abs(l[0] - l[1]) < 1e-9 ? "Son iguales: ninguna dirección concentra más varianza." : `La primera dirección está a ${(g + 180) % 180} grados.`}${l[1] >= -1e-9 && T > 0 ? ` Concentra ${fijo((100 * l[0]) / T, 1)} % de la varianza.` : " Uno es negativo: no puede ser una matriz de covarianzas."}` };
  } },
  componentes: { campos: [["a", "Correlación entre 1 y 2", "0.6"], ["b", "Correlación entre 1 y 3", "0.3"], ["c", "Correlación entre 2 y 3", "0.3"]], hace: ({ a, b, c }) => {
    if (![a, b, c].every((x) => x >= -1 && x <= 1)) return "Las correlaciones van de −1 a 1.";
    const { l, v } = propios([[1, a, b], [a, 1, c], [b, c, 1]]);
    if (l[2] < -1e-9) return "Esas tres correlaciones no pueden darse a la vez.";
    return { valor: `${fijo((100 * l[0]) / 3, 0)} %`, dice: `Es la parte de la varianza que recoge el primer componente. Valores propios: ${l.map((x) => num(x)).join(", ")}. Pesos del índice: ${v[0].map((x) => fijo(x, 2)).join(", ")}.` };
  } },
  "maximo-curva": { campos: [["k", "Respuestas afirmativas", "7"], ["n", "Entrevistas", "10"], ["p", "Otro valor, en %", "50"]], hace: ({ k, n, p }) => {
    if (!(n > 0 && k >= 0 && k <= n && p > 0 && p < 100)) return "Las respuestas afirmativas van de 0 al número de entrevistas, y el otro valor, entre 0 y 100.";
    const q = p / 100, h = k / n, l = (x: number) => (k ? k * Math.log(x) : 0) + (n - k ? (n - k) * Math.log(1 - x) : 0), r = l(h) - l(q);
    return { valor: `${num(100 * h)} %`, dice: `Es el máximo${k === 0 || k === n ? ", y está en el borde: en la escala del logit no existe" : ""}. Explica los datos ${r > 13 ? "más de 400 000" : num(Math.exp(r))} veces mejor que ${num(p)} %. Ahí la pendiente vale ${num(k / q - (n - k) / (1 - q))}.` };
  } },
  curvatura: { campos: [["k", "Respuestas afirmativas", "60"], ["n", "Entrevistas", "100"]], hace: ({ k, n }) => {
    if (!(n > 0 && k >= 0 && k <= n)) return "Las respuestas afirmativas van de 0 al número de entrevistas.";
    if (k === 0 || k === n) return "El máximo está en el borde y la parábola no sirve. Conviene usar el intervalo de Wilson o el de razón de verosimilitud.";
    const p = k / n, J = n / (p * (1 - p)), l = (x: number) => k * Math.log(x / p) + (n - k) * Math.log((1 - x) / (1 - p)), busca = (a: number, b: number) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (l(m) < -Z * Z / 2) a = m; else b = m; } return (a + b) / 2; };
    return { valor: fijo(1 / Math.sqrt(J), 4), dice: `Es el error estándar: uno entre la raíz de ${num(J)}. Por razón de verosimilitud, el intervalo al 95 % va de ${fijo(100 * busca(0, p), 1)} a ${fijo(100 * busca(1, p), 1)} %. Con la parábola, de ${fijo(100 * (p - Z / Math.sqrt(J)), 1)} a ${fijo(100 * (p + Z / Math.sqrt(J)), 1)} %.${Math.min(p, 1 - p) < Z / Math.sqrt(J) ? " Este último incluye valores imposibles y no es válido." : ""}` };
  } },
  desiguales: { campos: [["a", "Entrevistas, grupo 1", "70"], ["v", "Peso, grupo 1", "3.21"], ["b", "Entrevistas, grupo 2", "30"], ["w", "Peso, grupo 2", "22.5"]], hace: ({ a, v, b, w }) => {
    if (!(a > 0 && b >= 0 && v > 0 && w > 0)) return "Las entrevistas y los pesos deben ser mayores que cero.";
    const n = a + b, ne = (a * v + b * w) ** 2 / (a * v * v + b * w * w);
    return { valor: fijo(ne, 0), dice: `Es el tamaño efectivo de una muestra de ${n} entrevistas. La varianza se multiplica por ${num(n / ne)}, si los pesos no tienen relación con la variable.` };
  } },
  poder: { campos: [["d", "Efecto por detectar", "3"], ["s", "Desviación, S", "9"], ["n", "Casos por grupo", "40"], ["f", "Efecto de diseño", "1"]], hace: ({ d, s, n, f }) => {
    if (!(n > 1 && s > 0 && f > 0)) return "Los casos, la desviación y el efecto de diseño deben ser mayores que cero.";
    const e = s * Math.sqrt((2 * f) / n), t = critico(2 * n - 2);
    let m = Math.max(2, Math.ceil((2 * f * (Z + Z80) ** 2 * s * s) / (d * d))); // la fórmula para grupos grandes; con pocos casos hacen falta algunos más
    while (m < 300 && poderDe(Math.abs(d) / (s * Math.sqrt((2 * f) / m)), 2 * m - 2) < 0.8) m++;
    return { valor: `${fijo(100 * poderDe(Math.abs(d) / e, 2 * n - 2), 0)} %`, dice: `Es el poder, con 5 % de significancia. El error estándar de la diferencia es ${num(e)}, y solo resultan significativas las diferencias mayores que ${num(t * e)}. Para llegar a 80 % harían falta ${d ? m : "infinitos"} casos por grupo.${f > 1 ? PORGRUPOS : ""}` };
  } },
  tamano: { campos: [["a", "Grupo 1, en %", "40"], ["b", "Grupo 2, en %", "45"], ["w", "Poder, en %", "80"], ["f", "Efecto de diseño", "1.5"], ["r", "Tasa de respuesta, en %", "70"]], hace: ({ a, b, w, f, r }) => {
    if (!(a > 0 && a < 100 && b > 0 && b < 100 && w > 0 && w < 100 && r > 0 && r <= 100 && f > 0)) return "Los porcentajes van entre 0 y 100, y el efecto de diseño es mayor que cero.";
    if (a === b) return "Los dos porcentajes son iguales: no hay diferencia por detectar.";
    const n = Math.ceil((f * (Z + cuantil(w / 100)) ** 2 * (a * (100 - a) + b * (100 - b))) / (a - b) ** 2 - 1e-9);
    return { valor: String(n), dice: `entrevistas por grupo, ${2 * n} en total. Con esa tasa de respuesta hay que sortear ${Math.ceil((200 * n) / r - 1e-9)} casas.` };
  } },
  emd: { campos: [["s", "Desviación, S", "9.02"], ["n", "Personas en total", "900"], ["p", "Con programa, en %", "50"], ["f", "Efecto de diseño", "1"], ["c", "Participación, en %", "100"]], hace: ({ s, n, p, f, c }) => {
    if (!(s > 0 && n > 2 && f > 0 && p > 0 && p < 100 && c > 0 && c <= 100)) return "Revisa los valores: los porcentajes van entre 0 y 100 y lo demás debe ser mayor que cero.";
    const { t, a } = ajuste(n - 2), e = (t + a * Z80) * s * Math.sqrt(f / ((p / 100) * (1 - p / 100) * n));
    return { valor: num(e), dice: `Es el menor efecto de ofrecer el programa que se detecta con 80 % de poder.${c < 100 ? ` Entre quienes participan equivale a ${num((100 * e) / c)}.` : ""}${f > 1 ? PORGRUPOS : ""}` };
  } },
  ji: { campos: [["a", "Grupo 1, sí", "120"], ["b", "Grupo 1, no", "80"], ["c", "Grupo 2, sí", "100"], ["d", "Grupo 2, no", "100"]], hace: ({ a, b, c, d }) => {
    if (Math.min(a, b, c, d) < 0 || !((a + b) * (c + d) * (a + c) * (b + d) > 0)) return "Cada fila y cada columna necesita al menos un caso.";
    const n = a + b + c + d, x = (n * (a * d - b * c) ** 2) / ((a + b) * (c + d) * (a + c) * (b + d)), p = 2 * Phi(-Math.sqrt(x)), m = (Math.min(a + b, c + d) * Math.min(a + c, b + d)) / n;
    return { valor: fijo(x, 2), dice: `Con un grado de libertad, p ${p < 0.001 ? "es menor que 0.001" : `= ${fijo(p, 3)}`}. Respondieron que sí ${fijo((100 * a) / (a + b), 1)} % y ${fijo((100 * c) / (c + d), 1)} %.${m < 5 ? " Alguna casilla tiene menos de 5 casos esperados, y este valor p no es confiable." : ""}` };
  } },
  correlacion: { campos: [["r", "Correlación", "0.6"], ["n", "Casos", "50"]], hace: ({ r, n }) => {
    if (!(Math.abs(r) < 1)) return "La correlación va entre −1 y 1, sin llegar a ellos.";
    if (!(n > 3)) return "Hacen falta más de tres casos.";
    const e = Z / Math.sqrt(n - 3), a = Math.tanh(Math.atanh(r) - e), b = Math.tanh(Math.atanh(r) + e);
    return { valor: `${fijo(a, 2)} a ${fijo(b, 2)}`, dice: `Es el intervalo al 95 %, con muestra aleatoria simple. La correlación al cuadrado es ${fijo(r * r, 2)}: esa parte de la variación de una variable va con la otra.` };
  } },
  binomial: { campos: [["n", "Intentos, n", "10"], ["p", "Probabilidad de sí, en %", "30"], ["k", "Síes observados, k", "1"]], hace: ({ n, p, k }) => {
    if (!(n >= 1 && n <= 100000 && Number.isInteger(n))) return "Los intentos son un número entero, de 1 a 100 000.";
    if (!(p > 0 && p < 100)) return "La probabilidad va entre 0 y 100 %, sin llegar a ellos.";
    if (!(k >= 0 && k <= n && Number.isInteger(k))) return "Los síes son un número entero, de 0 al total de intentos.";
    const q = p / 100, uno = (j: number) => Math.exp(lnGamma(n + 1) - lnGamma(j + 1) - lnGamma(n - j + 1) + j * Math.log(q) + (n - j) * Math.log(1 - q));
    let bajo = 0, alto = 0;
    for (let j = 0; j <= k; j++) bajo += uno(j);
    for (let j = k; j <= n; j++) alto += uno(j);
    return { valor: fijo(uno(k), 3), dice: `Es la probabilidad de exactamente ${cant(k)}. La de ${cant(k)} o menos es ${fijo(Math.min(1, bajo), 3)} y la de ${cant(k)} o más, ${fijo(Math.min(1, alto), 3)}. Se esperan ${cant(n * q)}, con desviación ${num(Math.sqrt(n * q * (1 - q)))}.` };
  } },
  poisson: { campos: [["k", "Casos observados", "12"], ["T", "Personas, o tiempo observado", "4000"], ["u", "Tasa por cada", "1000"]], hace: ({ k, T, u }) => {
    if (!(k >= 0 && Number.isInteger(k))) return "Los casos son un número entero, de 0 en adelante.";
    if (!(T > 0 && u > 0)) return "Las personas y la base de la tasa son mayores que 0.";
    // Con miles de casos se usa la aproximación de Byar, que ahí ya coincide con la exacta.
    const hasta = (l: number, m: number) => { let s = 0; for (let j = 0; j <= m; j++) s += Math.exp(j * Math.log(l) - l - lnGamma(j + 1)); return s; };
    const busca = (f: (l: number) => boolean) => { let a = 1e-9, b = k + 10 * Math.sqrt(k + 1) + 10; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m)) a = m; else b = m; } return (a + b) / 2; };
    const byar = (m: number, z: number) => m * (1 - 1 / (9 * m) + z / (3 * Math.sqrt(m))) ** 3;
    const [a, b] = k > 2000 ? [byar(k, -Z), byar(k + 1, Z)] : [k ? busca((l) => 1 - hasta(l, k - 1) < 0.025) : 0, busca((l) => hasta(l, k) > 0.025)];
    return { valor: `${num((k / T) * u)} por cada ${cant(u)}`, dice: `Intervalo al 95 %: de ${num((a / T) * u)} a ${num((b / T) * u)}. Un conteo de ${cant(k)} es compatible con una media de ${num(a)} a ${num(b)} casos.` };
  } },
  "dos-medias": { campos: [["a", "Promedio, grupo 1", "62"], ["s", "Desviación, grupo 1", "10"], ["n", "Casos, grupo 1", "40"], ["b", "Promedio, grupo 2", "57"], ["t", "Desviación, grupo 2", "14"], ["m", "Casos, grupo 2", "60"]], hace: ({ a, s, n, b, t, m }) => {
    if (!(n >= 2 && m >= 2)) return "Cada grupo necesita al menos dos casos.";
    if (!(s >= 0 && t >= 0) || s + t === 0) return "Las desviaciones no pueden ser negativas, ni ser cero las dos.";
    const u = (s * s) / n, v = (t * t) / m, e = Math.sqrt(u + v), gl = (u + v) ** 2 / ((u * u) / (n - 1) + (v * v) / (m - 1)), k = critico(gl), d = a - b, cero = d - k * e <= 0 && d + k * e >= 0;
    return { valor: num(d), dice: `Es la diferencia de los promedios, con error estándar ${num(e)}. El intervalo al 95 % va de ${num(d - k * e)} a ${num(d + k * e)}${cero ? " e incluye el cero" : ""}. Con ${grados(gl)}, t es ${num(d / e)}. Supone dos grupos independientes y muestra aleatoria simple.` };
  } },
  "dos-proporciones": { campos: [["x", "Grupo 1, sí", "60"], ["n", "Grupo 1, total", "200"], ["y", "Grupo 2, sí", "40"], ["m", "Grupo 2, total", "200"]], hace: ({ x, n, y, m }) => {
    if (!(n > 0 && m > 0 && x >= 0 && y >= 0 && x <= n && y <= m)) return "Los síes de cada grupo van de 0 hasta el total del grupo.";
    const p = x / n, q = y / m, d = 100 * (p - q), e = 100 * Z * Math.sqrt((p * (1 - p)) / n + (q * (1 - q)) / m), rr = p / q, r = Math.exp(Z * Math.sqrt((1 - p) / x + (1 - q) / y)), pocosCasos = Math.min(x, n - x, y, m - y) < 10;
    return { valor: `${num(d)} puntos`, dice: `De ${num(100 * p)} % a ${num(100 * q)} %.${pocosCasos ? " Hay menos de 10 síes o noes en un grupo, y el intervalo no es confiable. Conviene la prueba exacta de Fisher." : ` El intervalo de la diferencia al 95 % va de ${num(d - e)} a ${num(d + e)} puntos.`}${x > 0 && y > 0 ? ` El riesgo relativo es ${num(rr)}${pocosCasos ? "" : `, de ${num(rr / r)} a ${num(rr * r)}`}.` : " Con un grupo sin síes, el riesgo relativo no tiene intervalo."}${x > 0 && y > 0 && x < n && y < m ? ` La razón de momios es ${num(p / (1 - p) / (q / (1 - q)))}.` : ""}` };
  } },
  wilson: { campos: [["x", "Respuestas sí", "2"], ["n", "Muestra", "20"]], hace: ({ x, n }) => {
    if (!(n > 0 && x >= 0 && x <= n)) return "Los síes van de 0 hasta la muestra.";
    const p = x / n, g = 1 + (Z * Z) / n, c = (p + (Z * Z) / (2 * n)) / g, r = (Z * Math.sqrt((p * (1 - p)) / n + (Z * Z) / (4 * n * n))) / g, a = 100 * Math.max(0, c - r), b = 100 * Math.min(1, c + r), u = 100 * Z * Math.sqrt((p * (1 - p)) / n);
    return { valor: `${fijo(a, 1)} a ${fijo(b, 1)} %`, dice: `Es el intervalo al 95 % para un porcentaje observado de ${fijo(100 * p, 1)} %. El usual iría de ${fijo(100 * p - u, 1)} a ${fijo(100 * p + u, 1)} %. Con una muestra compleja, la muestra que se escribe es la efectiva.` };
  } },
  equivalencia: { campos: [["d", "Diferencia", "0.8"], ["e", "Error estándar", "0.9"], ["m", "Margen que no importaría", "3"]], hace: ({ d, e, m }) => {
    if (!(e > 0 && m > 0)) return "El error y el margen son mayores que cero.";
    const z = cuantil(0.95), a = d - z * e, b = d + z * e, p = Phi((Math.abs(d) - m) / e), dentro = a > -m && b < m, cero = Math.abs(d) <= Z * e;
    return { valor: `${num(a)} a ${num(b)}`, dice: `Es el intervalo al 90 %. ${dentro ? `Cabe entre −${cant(m)} y ${cant(m)}: ${cero ? "se pueden dar por equivalentes" : "hay una diferencia, y es menor que la que importaría"}.` : `Sale de −${cant(m)} a ${cant(m)}: ${cero ? "no se puede decir que sean equivalentes ni que sean distintos" : "hay una diferencia, y puede ser de las que importan"}.`} El valor p de equivalencia es ${p < 0.001 ? "menor que 0.001" : fijo(p, 3)}.` };
  } },
  colinealidad: { campos: [["r", "Correlación entre las dos variables", "0.9"], ["e", "Error estándar actual", "0.103"]], opcionales: ["e"], hace: ({ r, e }) => {
    if (!(Math.abs(r) < 1)) return "La correlación va entre −1 y 1. Con 1 o −1 una variable es copia de la otra y los coeficientes no se pueden separar.";
    if (e < 0) return "El error estándar no puede ser negativo.";
    const v = 1 / (1 - r * r);
    return { valor: num(v), dice: `Es el VIF. El error estándar es ${num(Math.sqrt(v))} veces el que habría sin correlación.${Number.isFinite(e) ? ` Sin ella sería ${num(e / Math.sqrt(v))}.` : ""} Para compensarlo harían falta ${num(v)} veces los casos. Con más de dos variables, en lugar de la correlación va la raíz del R² de una contra las demás.` };
  } },
  prediccion: { campos: [["p", "Predicción", "64"], ["s", "Error típico de la regresión", "8"], ["n", "Casos", "100"], ["x", "Valor de X", "12"], ["m", "Promedio de X", "10"], ["d", "Desviación de X", "2.01"]], hace: ({ p, s, n, x, m, d }) => {
    if (!(n >= 3)) return "Hacen falta al menos tres casos.";
    if (!(s >= 0 && d > 0)) return "El error no puede ser negativo y la desviación de X debe ser mayor que cero.";
    const h = 1 / n + (x - m) ** 2 / ((n - 1) * d * d), t = critico(n - 2), a = t * s * Math.sqrt(h), b = t * s * Math.sqrt(1 + h);
    return { valor: `${num(p - b)} a ${num(p + b)}`, dice: `Es el intervalo al 95 % para una persona. Para el promedio de quienes tienen ese valor de X va de ${num(p - a)} a ${num(p + a)}.${Math.abs(x - m) > 3 * d ? " Ese valor de X está a más de 3 desviaciones del promedio. Puede quedar fuera del rango de los datos, y ahí la recta no está comprobada." : ""}` };
  } },
  "regresion-conteos": { campos: [["a", "Hechos con X = 1", "120"], ["s", "Personas o tiempo con X = 1", "60000"], ["b", "Hechos con X = 0", "180"], ["t", "Personas o tiempo con X = 0", "60000"], ["f", "Dispersión", "4"]], opcionales: ["f"], hace: ({ a, s, b, t, f }) => {
    if (!(a > 0 && b > 0)) return "Hace falta al menos un hecho en cada grupo.";
    if (!(s > 0 && t > 0)) return "La exposición de cada grupo debe ser mayor que cero.";
    if (f <= 0) return "La dispersión debe ser mayor que cero. En una Poisson es 1.";
    const r = a / s / (b / t), k = Number.isFinite(f) ? f : 1, e = Math.sqrt(k * (1 / a + 1 / b));
    return { valor: num(r), dice: `Es la razón de tasas. El intervalo al 95 % va de ${num(r * Math.exp(-Z * e))} a ${num(r * Math.exp(Z * e))}, con un error de ${num(e)} en el logaritmo.${k === 1 ? " Supone que la varianza es igual a la media. Con distritos o personas casi nunca se cumple." : ""}${Math.min(a, b) < 10 ? " Con menos de 10 hechos en un grupo, el intervalo es poco confiable." : ""}` };
  } },
  "imputacion-multiple": { campos: [["q", "Resultado en cada base", "4.2 5.1 4.6 5.4 4.7"], ["e", "Error estándar en cada base", "1 1 1 1 1"]], listas: ["q", "e"], hace: (_, { q, e }) => {
    if (q.length < 2 || q.length !== e.length) return "Escribe la misma cantidad de valores en las dos listas, al menos dos.";
    if (e.some((v) => !(v > 0))) return "Cada error estándar debe ser mayor que cero.";
    const m = q.length, U = media(e.map((v) => v * v)), B = S2(q), T = U + (1 + 1 / m) * B;
    return { valor: num(media(q)), dice: `El error estándar es ${num(Math.sqrt(T))}. Sin contar los vacíos sería ${num(Math.sqrt(U))}. El ${num((100 * (T - U)) / T)} % de la varianza viene de los datos que faltan.` };
  } },
  clasificacion: { campos: [["a", "Sensibilidad", "0.80"], ["b", "Especificidad", "0.90"], ["p", "Proporción que cumple", "0.20"]], hace: ({ a, b, p }) => {
    if ([a, b, p].some((v) => !(v >= 0 && v <= 1))) return "Las tres son proporciones: van de 0 a 1.";
    const s = a * p + (1 - b) * (1 - p);
    if (s === 0 || s === 1) return "Con esos valores todos quedan del mismo lado del corte y no hay nada que comparar.";
    return { valor: num((a * p) / s), dice: `De los elegidos, esa parte cumple de verdad. De los no elegidos, no cumple el ${num((100 * b * (1 - p)) / (1 - s))} %. Se elige al ${num(100 * s)} % de la población.` };
  } },
  "ajuste-edad": { campos: [["d", "Hechos en cada edad", "160 400"], ["n", "Habitantes de cada edad", "80000 20000"], ["w", "Población estándar en cada edad", "130000 70000"]], listas: ["d", "n", "w"], hace: (_, { d, n, w }) => {
    if (d.length !== n.length || d.length !== w.length) return "Escribe la misma cantidad de edades en las tres listas.";
    if (d.some((v, i) => v < 0 || !(n[i] > 0) || v > n[i]) || w.some((v) => v < 0) || !w.some((v) => v > 0)) return "En cada edad, los hechos van de cero hasta los habitantes. La población estándar no puede ser negativa.";
    const W = w.reduce((a, v) => a + v, 0), D = d.reduce((a, v) => a + v, 0), t = d.reduce((a, v, i) => a + ((w[i] / W) * v) / n[i], 0), e = Math.sqrt(d.reduce((a, v, i) => a + ((w[i] / W) ** 2 * v) / n[i] ** 2, 0));
    return { valor: num(1000 * t), dice: `Es la tasa ajustada, por mil. Sin ajustar es ${num((1000 * D) / n.reduce((a, v) => a + v, 0))}. El error estándar es ${num(1000 * e)}.${D < 25 ? " Con menos de 25 hechos en total, es poco confiable." : ""}` };
  } },
  "razon-estandarizada": { campos: [["o", "Observados", "136"], ["e", "Esperados", "160"]], hace: ({ o, e }) => {
    if (!(e > 0) || o < 0) return "Los esperados deben ser más de cero y los observados no pueden ser negativos.";
    if (o === 0) return "Con cero observados la razón es 0 y este intervalo no se puede calcular. Se usa uno exacto de Poisson.";
    const r = o / e, k = Math.exp(Z / Math.sqrt(o));
    return { valor: num(r), dice: `El intervalo al 95 % va de ${num(r / k)} a ${num(r * k)}. ${r / k > 1 ? "Hay más de lo esperado." : r * k < 1 ? "Hay menos de lo esperado." : "Incluye el 1: la diferencia puede ser azar."}` };
  } },
  crecimiento: { campos: [["p", "Población inicial", "20000"], ["q", "Población final", "26000"], ["t", "Años entre las dos", "8"]], hace: ({ p, q, t }) => {
    if (!(p > 0 && q > 0 && t > 0)) return "Las dos poblaciones y los años deben ser mayores que cero.";
    const r = Math.log(q / p) / t;
    return { valor: `${num(100 * r)} %`, dice: Math.abs(r) < 1e-12 ? "La población no cambió." : `Es el ${r > 0 ? "crecimiento" : "cambio"} por año. A ese ritmo, la población ${r > 0 ? "se duplica" : "baja a la mitad"} en ${num(Math.LN2 / Math.abs(r))} años.` };
  } },
  kitagawa: { campos: [["c", "Lugar A: % de cada grupo", "40 60"], ["t", "Lugar A: tasa de cada grupo", "20 55"], ["k", "Lugar B: % de cada grupo", "80 20"], ["u", "Lugar B: tasa de cada grupo", "15 45"]], listas: ["c", "t", "k", "u"], hace: (_, { c, t, k, u }) => {
    if ([t, k, u].some((l) => l.length !== c.length)) return "Escribe la misma cantidad de grupos en las cuatro listas.";
    if ([c, k].some((l) => l.some((v) => v < 0) || Math.abs(l.reduce((a, v) => a + v, 0) - 100) > 0.5)) return "Los porcentajes de cada lugar deben sumar 100.";
    const a = c.reduce((s, v, i) => s + ((v + k[i]) / 200) * (t[i] - u[i]), 0), b = c.reduce((s, v, i) => s + ((t[i] + u[i]) / 2) * ((v - k[i]) / 100), 0);
    return { valor: num(a + b), dice: `Es la diferencia entre los dos lugares. ${num(a)} por tasas distintas dentro de los grupos y ${num(b)} por tener otra mezcla de gente.` };
  } },
  "media-bayes": { campos: [["m", "Lo que sabías", "120"], ["s", "Su error", "10"], ["y", "Lo que mediste", "150"], ["e", "Su error estándar", "20"], ["k", "Valor de interés", "110"]], opcionales: ["k"], hace: ({ m, s, y, e, k }) => {
    if (!(s > 0 && e > 0)) return "Los dos errores deben ser mayores que cero.";
    const a = 1 / s ** 2, b = 1 / e ** 2, c = (m * a + y * b) / (a + b), d = 1 / Math.sqrt(a + b), lejos = Math.abs(m - y) / Math.hypot(s, e);
    return { valor: num(c), dice: `Su error es ${num(d)} y el intervalo creíble al 95 % va de ${num(c - Z * d)} a ${num(c + Z * d)}. Lo que sabías pesa ${num((100 * a) / (a + b))} %.${Number.isFinite(k) ? ` La probabilidad de que pase de ${cant(k)} es ${num(Phi((c - k) / d))}.` : ""}${lejos > 2 ? " Las dos fuentes están muy lejos una de otra. Conviene saber por qué antes de mezclarlas." : ""}` };
  } },
  "comparar-bayes": { campos: [["a", "Casos con la opción A", "40"], ["n", "Personas con la opción A", "200"], ["b", "Casos con la opción B", "56"], ["m", "Personas con la opción B", "200"]], hace: ({ a, n, b, m }) => {
    if ([a, n, b, m].some((v) => !Number.isInteger(v) || v < 0) || !(n > 0 && m > 0) || a > n || b > m) return "Son cantidades enteras, y los casos no pueden pasar de las personas.";
    const lb = (x: number, y: number) => lnGamma(x) + lnGamma(y) - lnGamma(x + y), A = a + 1, B = n - a + 1, C = b + 1, D = m - b + 1;
    let p = 0;
    for (let i = 0; i < C; i++) p += Math.exp(lb(A + i, B + D) - Math.log(D + i) - lb(1 + i, D) - lb(A, B));
    return { valor: num(Math.min(1, p)), dice: `Es la probabilidad de que B sea mejor, con previas planas. En los datos, A tiene ${num((100 * a) / n)} % y B, ${num((100 * b) / m)} %.` };
  } },
  "factor-bayes": { campos: [["k", "Casos a favor", "60"], ["n", "Casos en total", "100"], ["q", "Lo que creías: probabilidad de que haya diferencia", "0.5"]], hace: ({ k, n, q }) => {
    if (!Number.isInteger(k) || !Number.isInteger(n) || k < 0 || !(n > 0) || k > n) return "Son cantidades enteras, y los casos a favor no pueden pasar del total.";
    if (!(q > 0 && q < 1)) return "La probabilidad de antes va entre 0 y 1, sin llegar a ninguno de los dos.";
    const l = lnGamma(n + 1) - lnGamma(k + 1) - lnGamma(n - k + 1) - n * Math.LN2 + Math.log(n + 1), d = l > 0, f = Math.exp(Math.abs(l)), p = 1 / (1 + ((1 - q) / q) * Math.exp(l));
    return { valor: f >= 1e6 ? "más de un millón" : num(f), dice: `a favor de que ${d ? "da igual (50 %)" : "hay una diferencia"}, con previa plana para la alternativa. ${f < 3 ? "Está cerca de 1: los datos casi no distinguen. " : ""}La probabilidad de que haya diferencia pasa de ${num(q)} a ${num(p)}.` };
  } },
  deflactar: { campos: [["m", "Monto", "1500"], ["a", "Índice de la fecha del monto", "95"], ["b", "Índice de la fecha de referencia", "114"], ["r", "Monto en la fecha de referencia", "1650"]], opcionales: ["r"], hace: ({ m, a, b, r }) => {
    if (!(a > 0 && b > 0 && m > 0)) return "El monto y los dos índices deben ser mayores que cero.";
    const x = (m * b) / a;
    return { valor: num(x), dice: `Es el monto en soles de la fecha de referencia. Los precios cambiaron ${num(100 * (b / a - 1))} % entre las dos.${Number.isFinite(r) ? ` En esos soles, el cambio de un monto al otro es de ${num(100 * (r / x - 1))} %.` : ""}` };
  } },
  suavizamiento: { campos: [["y", "Datos, del más antiguo al más reciente", "50 47 55 52 60"], ["a", "Alfa", "0.3"], ["h", "Periodos adelante", "1"]], listas: ["y"], hace: ({ a, h }, { y }) => {
    if (y.length < 3) return "Hacen falta al menos tres datos.";
    if (!(a >= 0 && a <= 1)) return "Alfa va de 0 a 1.";
    if (!Number.isInteger(h) || h < 1) return "Los periodos adelante son un número entero, desde 1.";
    let l = y[0], e = 0;
    y.slice(1).forEach((v) => { e += (v - l) ** 2; l += a * (v - l); });
    const s = Math.sqrt(e / (y.length - 1)) * Math.sqrt(1 + (h - 1) * a * a);
    return { valor: num(l), dice: `Parte del primer dato. La desviación del pronóstico es ${num(s)} y su margen al 95 %, ${num(Z * s)}.${y.length < 20 ? " Con tan pocos datos, el margen es solo una idea." : ""}` };
  } },
  "error-pronostico": { campos: [["y", "Datos reales, en orden", "100 110 90 120"], ["f", "Pronósticos, en el mismo orden", "104 105 98 110"], ["b", "Error medio de repetir el dato anterior", "9"]], listas: ["y", "f"], opcionales: ["b"], hace: ({ b }, { y, f }) => {
    if (y.length !== f.length || !y.length) return "Escribe un pronóstico por cada dato.";
    const e = y.map((v, i) => v - f[i]), n = e.length, prom = (d: number[]) => d.reduce((s, v) => s + v, 0) / n, mae = prom(e.map(Math.abs)), sesgo = prom(e);
    if (Number.isFinite(b) && !(b > 0)) return "El error medio de repetir el dato anterior debe ser mayor que cero.";
    return { valor: num(mae), dice: `Es el error medio sin signo. El RMSE es ${num(Math.sqrt(prom(e.map((v) => v * v))))}${y.every((v) => v > 0) ? ` y el MAPE, ${num(100 * prom(e.map((v, i) => Math.abs(v / y[i]))))} %` : ""}.${sesgo === 0 ? "" : ` En promedio, el pronóstico queda ${num(Math.abs(sesgo))} ${sesgo > 0 ? "por debajo" : "por encima"} del dato.`}${Number.isFinite(b) ? ` El MASE es ${num(mae / b)}: ${mae < b ? "falla menos" : mae > b ? "falla más" : "falla lo mismo"} que repetir el dato anterior.` : ""}` };
  } },
  coordenadas: { campos: [["a", "Latitud del primer punto", "-12.05"], ["b", "Longitud del primer punto", "-77.04"], ["c", "Latitud del segundo punto", "-12.08"], ["d", "Longitud del segundo punto", "-77.08"], ["f", "Cuántas veces la línea recta es el camino", "1.4"]], opcionales: ["f"], hace: ({ a, b, c, d, f }) => {
    if (Math.abs(a) > 90 || Math.abs(c) > 90) return "La latitud va de -90 a 90. Revisa si está cambiada con la longitud.";
    if (Math.abs(b) > 180 || Math.abs(d) > 180) return "La longitud va de -180 a 180.";
    const g = Math.PI / 180, h = Math.sin(((c - a) * g) / 2) ** 2 + Math.cos(a * g) * Math.cos(c * g) * Math.sin(((d - b) * g) / 2) ** 2, km = 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
    if (Number.isFinite(f) && f < 1) return "El camino no puede ser más corto que la línea recta.";
    return { valor: `${num(km)} km`, dice: `En línea recta.${Number.isFinite(f) ? ` Por el camino serían unos ${num(km * f)} km, y ${Math.round(km * f * 15)} minutos a pie a 4 km por hora.` : ""}` };
  } },
  interpolar: { campos: [["y", "Valores medidos", "10 20 40"], ["d", "Distancia a cada uno, en km", "1 2 4"], ["p", "Potencia", "2"]], listas: ["y", "d"], hace: ({ p }, { y, d }) => {
    if (y.length !== d.length || !y.length) return "Escribe una distancia por cada valor.";
    if (d.some((v) => !(v > 0))) return "Las distancias deben ser mayores que cero. Donde hay una medida, se usa esa medida.";
    if (!(p >= 0)) return "La potencia es cero o más.";
    const w = d.map((v) => (Math.min(...d) / v) ** p), T = w.reduce((s, v) => s + v, 0), k = w.indexOf(Math.max(...w));
    return { valor: num(w.reduce((s, v, i) => s + v * y[i], 0) / T), dice: `El punto más cercano pesa ${num((100 * w[k]) / T)} %. El promedio simple sería ${num(y.reduce((s, v) => s + v, 0) / y.length)}.` };
  } },
  duplicados: { campos: [["n", "Personas en la base", "2000"], ["D", "Combinaciones posibles", "43800"]], hace: ({ n, D }) => {
    if (!(n >= 2) || !Number.isInteger(n)) return "Escribe un número entero de personas, de 2 en adelante.";
    if (!(D >= 1)) return "Debe haber al menos una combinación posible.";
    const v = (n * (n - 1)) / 2 / D;
    return { valor: num(v), dice: `Parejas que coinciden por azar, sin que nadie esté repetido. La probabilidad de que haya al menos una es de cerca de ${num(-100 * Math.expm1(-v))} %.` };
  } },
  "enlazar-registros": { campos: [["V", "Parejas verdaderas", "100"], ["N", "Parejas posibles", "100000"], ["m", "Coincide si es la misma persona", "0.95 0.96 0.99 0.90"], ["u", "Coincide si son distintas", "0.01 0.02 0.50 0.05"], ["c", "Coincide en esta pareja: 1 sí, 0 no", "1 1 1 0"]], listas: ["m", "u", "c"], hace: ({ V, N }, { m, u, c }) => {
    if (!(V > 0 && N > V)) return "Las parejas verdaderas son más de cero y menos que las posibles.";
    if (!m.length || m.length !== u.length || m.length !== c.length) return "Escribe los tres números de cada dato que se compara.";
    if ([...m, ...u].some((v) => !(v > 0 && v < 1))) return "Las probabilidades van entre 0 y 1, sin llegar a los extremos.";
    if (c.some((v) => v !== 0 && v !== 1)) return "Escribe 1 si coincide y 0 si no.";
    const o = c.reduce((s, v, i) => s * (v ? m[i] / u[i] : (1 - m[i]) / (1 - u[i])), V / (N - V));
    return { valor: `${num((100 * o) / (1 + o))} %`, dice: `Es la probabilidad de que sean la misma persona. La ventaja es de ${num(o)} a 1.` };
  } },
  "color-grafico": { campos: [["a", "Un color, en rojo, verde y azul", "255 255 255"], ["b", "El otro color", "29 74 148"]], listas: ["a", "b"], hace: (_, { a, b }) => {
    if (a.length !== 3 || b.length !== 3 || [...a, ...b].some((v) => !(v >= 0 && v <= 255))) return "Escribe tres números de 0 a 255 por color: rojo, verde y azul.";
    const luz = (c: number[]) => c.reduce((s, v, i) => { const x = v / 255; return s + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); }, 0), [q, p] = [luz(a), luz(b)].sort((x, y) => x - y), v = (p + 0.05) / (q + 0.05);
    return { valor: num(v), dice: v >= 4.5 ? "Sirve para texto y para líneas o barras." : v >= 3 ? "Sirve para líneas, barras y letra grande. Para texto normal no alcanza." : "No alcanza para texto ni para líneas." };
  } },
  "redondeo-total": { campos: [["x", "Cantidad de cada respuesta", "3 2 2"]], listas: ["x"], hace: (_, { x }) => {
    const t = x.reduce((s, v) => s + v, 0);
    if (x.length < 2 || x.some((v) => v < 0) || !(t > 0)) return "Escribe al menos dos cantidades, sin negativos.";
    const p = x.map((v) => (100 * v) / t), r = p.map((v) => Math.round(v + 1e-9)), e = p.map((v) => Math.floor(v + 1e-9)), falta = Math.round(100 - e.reduce((s, v) => s + v, 0));
    p.map((v, i) => [v - e[i], i] as const).sort((a, b) => (Math.abs(b[0] - a[0]) > 1e-9 ? b[0] - a[0] : a[1] - b[1])).slice(0, falta).forEach(([, i]) => { e[i]++; });
    return { valor: `${r.reduce((s, v) => s + v, 0)}`, dice: `Es lo que suman ${r.join(", ")}, redondeados uno por uno. Con el resto mayor quedan ${e.join(", ")}, que suman 100.` };
  } },
  "acuerdo-varios": { campos: [["a", "Marcaron sí, por respuesta", "3 2 0 0 3"], ["b", "Marcaron no, por respuesta", "0 1 3 2 0"]], listas: ["a", "b"], hace: (_, { a, b }) => {
    if (a.length < 2 || a.length !== b.length || [...a, ...b].some((v) => !(v >= 0 && Number.isInteger(v)))) return "Escribe, para cada respuesta, cuántas personas marcaron sí y cuántas no.";
    const u = a.map((v, i) => [v, b[i]]).filter(([x, y]) => x + y > 1), s = u.reduce((t, [x]) => t + x, 0), n = u.reduce((t, [x, y]) => t + x + y, 0);
    if (!(s > 0 && s < n)) return "Hace falta que haya síes y noes en respuestas que marcaron al menos dos personas.";
    const o = u.reduce((t, [x, y]) => t + (2 * x * y) / (x + y - 1), 0) / n, e = (2 * s * (n - s)) / (n * (n - 1)), v = 1 - o / e;
    return { valor: num(v), dice: `El desacuerdo que hubo es ${num(o)} y el que saldría al azar, ${num(e)}. ${v >= 0.8 ? "Alcanza el 0.80 que se suele pedir." : v >= 0.667 ? "Sirve solo para conclusiones tentativas." : "Es bajo: conviene aclarar el código y volver a marcar."}` };
  } },
  "corregir-clasificacion": { campos: [["q", "Marcó el programa, en %", "20"], ["n", "Respuestas que clasificó", "2000"], ["a", "Leídas que eran sí", "100"], ["x", "De esas, las que marcó", "80"], ["b", "Leídas que eran no", "300"], ["y", "De esas, las que marcó por error", "30"]], hace: ({ q, n, a, x, b, y }) => {
    if (!(q >= 0 && q <= 100 && n > 0 && a > 0 && b > 0 && x >= 0 && x <= a && y >= 0 && y <= b)) return "El porcentaje va de 0 a 100, y las marcadas no pasan de las leídas.";
    const Q = q / 100, se = x / a, f = y / b, J = se - f;
    if (!(J > 0)) return "El programa no distingue: marca igual o más entre las que eran no.";
    const p = (Q - f) / J, e = (Z * Math.sqrt((Q * (1 - Q)) / n + (p * p * se * (1 - se)) / a + ((1 - p) ** 2 * f * (1 - f)) / b)) / J;
    return { valor: `${num(100 * p)} %`, dice: p < 0 || p > 1 ? "Es un porcentaje imposible: las respuestas leídas no se parecen a las demás, o son muy pocas." : `El margen es de ${num(100 * e)} puntos. La sensibilidad es ${num(se)} y la especificidad, ${num(1 - f)}.` };
  } },
  "codificacion-automatica": { campos: [["q", "Dice el modelo en todas, en %", "24"], ["n", "Respuestas revisadas al azar", "400"], ["a", "El modelo no la marcó y era", "36"], ["b", "El modelo la marcó y no era", "12"]], hace: ({ q, n, a, b }) => {
    if (!(q >= 0 && q <= 100 && n > 1 && a >= 0 && b >= 0 && a + b <= n)) return "El porcentaje va de 0 a 100, y los errores no pasan de las respuestas revisadas.";
    const d = (a - b) / n, p = q + 100 * d, e = 100 * Z * Math.sqrt(((a + b) / n - d * d) / n);
    return { valor: `${num(p)} %`, dice: p < 0 || p > 100 ? "Es un porcentaje imposible: se revisaron muy pocas respuestas." : `La corrección es de ${num(100 * d)} puntos y el margen, de ${num(e)}. Coinciden en el ${num(100 * (1 - (a + b) / n))} % de las revisadas.` };
  } },
  "punto-equilibrio": { campos: [["F", "Costos fijos, en soles", "12000"], ["p", "Precio por persona", "250"], ["v", "Costo por persona", "50"], ["n", "Personas que se esperan", "90"]], hace: ({ F, p, v, n }) => {
    if (!(F > 0 && v >= 0 && n >= 0)) return "Los costos y las personas no pueden ser negativos.";
    if (!(p > v)) return "Cada persona cuesta lo mismo o más de lo que paga: no hay punto de equilibrio.";
    const e = F / (p - v), g = n * (p - v) - F;
    return { valor: `${num(Math.ceil(e - 1e-9))} personas`, dice: `Cada una deja ${num(p - v)} soles. Con ${num(n)} se ${g >= 0 ? "ganan" : "pierden"} ${num(Math.abs(g))} soles.` };
  } },
  "acierto-pronosticos": { campos: [["p", "Probabilidad que diste, de 0 a 1", "0.9 0.7 0.6 0.2"], ["y", "Ocurrió: 1 sí, 0 no", "1 1 0 0"]], listas: ["p", "y"], hace: (_, { p, y }) => {
    if (!p.length || p.length !== y.length) return "Escribe una probabilidad y un resultado por pronóstico.";
    if (p.some((v) => !(v >= 0 && v <= 1)) || y.some((v) => v !== 0 && v !== 1)) return "Las probabilidades van de 0 a 1, y el resultado es 1 o 0.";
    const n = p.length, m = y.reduce((s, v) => s + v, 0) / n, b = p.reduce((s, v, i) => s + (v - y[i]) ** 2, 0) / n, r = m * (1 - m);
    return { valor: num(b), dice: r > 0 ? `Decir siempre ${num(100 * m)} %, que es lo que ocurrió, daría ${num(r)}. ${b < r ? `Mejora ${num(100 * (1 - b / r))} %.` : "Tus pronósticos no mejoran eso."}` : "Siempre ocurrió lo mismo, así que no hay con qué compararlo." };
  } },
  theil: { campos: [["x", "Ingresos", "2 4 6 8"], ["g", "Grupo de cada uno, con números", "1 1 2 2"]], listas: ["x", "g"], hace: (_, { x, g }) => {
    if (x.length < 2 || x.length !== g.length) return "Escribe dos ingresos o más, y un grupo para cada uno.";
    if (x.some((v) => !(v > 0))) return "Los ingresos tienen que ser mayores que cero.";
    const T = x.reduce((s, v) => s + v), n = x.length, t = x.reduce((s, v) => s + (v / T) * Math.log((n * v) / T), 0);
    const e = [...new Set(g)].reduce((s, k) => { const d = x.filter((_v, i) => g[i] === k), a = d.reduce((q, v) => q + v) / T; return s + a * Math.log((a * n) / d.length); }, 0);
    return t < 1e-12 ? { valor: "0", dice: "Todos ganan igual." } : { valor: num(t), dice: `Entre los grupos hay ${num(e)}, el ${num((100 * e) / t)} %. Dentro queda ${num(Math.abs(t - e))}.` };
  } },
  "concentracion-mercado": { campos: [["s", "Ventas o cuota de cada empresa", "40 25 20 15"]], listas: ["s"], hace: (_, { s }) => {
    const T = s.reduce((a, v) => a + v, 0);
    if (!s.length || !(T > 0) || s.some((v) => v < 0)) return "Escribe las ventas de cada empresa, sin negativos.";
    const h = s.reduce((a, v) => a + ((100 * v) / T) ** 2, 0);
    return { valor: num(h), dice: `Equivale a ${num(10000 / h)} empresas iguales. La mayor tiene ${num((100 * Math.max(...s)) / T)} %.` };
  } },
  "limites-acuerdo": { campos: [["a", "Primer método", "2 4 6 8"], ["b", "Segundo método, en el mismo orden", "3 4 8 9"]], listas: ["a", "b"], hace: (_, { a, b }) => {
    if (a.length < 3 || a.length !== b.length) return "Escribe tres casos o más, con las dos medidas en el mismo orden.";
    const n = a.length, d = b.map((v, i) => v - a[i]), m = d.reduce((s, v) => s + v, 0) / n, s = Math.sqrt(d.reduce((q, v) => q + (v - m) ** 2, 0) / (n - 1));
    return { valor: `${num(m - 1.96 * s)} y ${num(m + 1.96 * s)}`, dice: `El segundo da en promedio ${num(Math.abs(m))} ${m < 0 ? "menos" : "más"}. El error de cada límite es ${num(s * Math.sqrt(2.92 / n))}.` };
  } },
  "cambio-detectable": { campos: [["s", "Desviación de los puntajes", "10"], ["r", "Fiabilidad, de 0 a 1", "0.84"], ["n", "Personas en el grupo", "100"]], hace: ({ s, r, n }) => {
    if (!(s > 0 && r >= 0 && r <= 1 && n >= 1)) return "La desviación es mayor que cero, y la fiabilidad va de 0 a 1.";
    const e = s * Math.sqrt(1 - r), c = 1.96 * Math.SQRT2 * e;
    return { valor: `${num(c)} puntos`, dice: `El error de una medición es ${num(e)}. En el promedio de ${num(n)} personas, el error de medición deja ver cambios desde ${num(c / Math.sqrt(n))}, sin contar el de la muestra.` };
  } },
  "momios-riesgo": { campos: [["r", "Razón de momios", "4"], ["p", "Probabilidad en la comparación, en %", "40"]], hace: ({ r, p }) => {
    if (!(r > 0 && p > 0 && p < 100)) return "La razón es mayor que cero, y la probabilidad va entre 0 y 100.";
    const q = p / 100, p1 = (r * q) / (1 - q + q * r);
    return { valor: `${num(p1 / q)} veces`, dice: `La probabilidad pasa de ${num(p)} % a ${num(100 * p1)} %: ${num(100 * Math.abs(p1 - q))} puntos ${p1 < q ? "menos" : "más"}.` };
  } },
  "importancia-variables": { campos: [["a", "Correlación de la primera", "0.6"], ["b", "Correlación de la segunda", "0.5"], ["c", "Correlación entre ellas", "0.5"]], hace: ({ a, b, c }) => {
    if ([a, b, c].some((v) => Math.abs(v) >= 1)) return "Las correlaciones van entre -1 y 1, sin llegar.";
    const R = (a * a + b * b - 2 * a * b * c) / (1 - c * c);
    if (R > 1) return "Esas tres correlaciones no pueden darse a la vez.";
    if (R === 0) return "Las dos correlaciones son cero: no hay nada que repartir.";
    const s = (R + a * a - b * b) / 2;
    return { valor: `${num(s)} y ${num(R - s)}`, dice: `Juntas explican ${num(R)}. A la primera le toca ${num((100 * s) / R)} % de esa parte.` };
  } },
  "bosque": { campos: [["v", "Varianza de un árbol", "40"], ["r", "Correlación entre árboles, de 0 a 1", "0.2"], ["b", "Árboles", "500"]], hace: ({ v, r, b }) => {
    if (!(v > 0 && r >= 0 && r <= 1 && b >= 1)) return "La varianza es mayor que cero, y la correlación va de 0 a 1.";
    const t = r * v + ((1 - r) * v) / b;
    return { valor: num(t), dice: `Con infinitos árboles bajaría hasta ${num(r * v)}. Ya se quitó el ${num(100 * (1 - t / v))} % de la varianza de un árbol.` };
  } },
  "intervalo-conforme": { campos: [["c", "Confianza, en %", "80"], ["e", "Errores en los casos apartados", "1 2 3 6"]], listas: ["e"], hace: ({ c }, { e }) => {
    if (!(c > 0 && c < 100) || e.length < 1) return "La confianza va entre 0 y 100, y hace falta algún error.";
    const n = e.length, k = Math.ceil(Number(((c / 100) * (n + 1)).toFixed(8))), falta = Math.ceil(Number((c / (100 - c)).toFixed(8)));
    if (k > n) return `Faltan casos: con esa confianza hacen falta ${num(falta)} o más.`;
    return { valor: `±${num(e.map(Math.abs).sort((a, b) => a - b)[k - 1])}`, dice: `Es el error número ${num(k)} de ${num(n)}, de menor a mayor. Cubre al caso siguiente el ${num((100 * k) / (n + 1))} % de las veces.` };
  } },
  "amigos-amigos": { campos: [["d", "Contactos de cada persona", "4 1 1 1 1"]], listas: ["d"], hace: (_, { d }) => {
    const t = d.reduce((a, v) => a + v, 0);
    if (d.length < 2 || d.some((v) => v < 0) || !(t > 0)) return "Hacen falta dos personas o más, y algún contacto.";
    const m = t / d.length, a = d.reduce((x, v) => x + v * v, 0) / t;
    return { valor: num(a), dice: `La persona promedio tiene ${num(m)}. Entre todos los nombres de las listas, el promedio es ${num(a)}${a > m ? `, ${num(a / m)} veces esa cifra` : ": todos tienen los mismos"}.` };
  } },
  "parecido-red": { campos: [["p", "Parte del primer grupo, en %", "80"], ["c", "Vínculos entre los dos grupos, en %", "30"]], hace: ({ p, c }) => {
    if (!(p > 0 && p < 100 && c >= 0 && c <= 100)) return "El grupo va entre 0 y 100 %, sin llegar a los extremos.";
    const e = (2 * p * (100 - p)) / 100;
    return { valor: num((2 * c) / 100 - 1), dice: `Es el índice EI. Al azar habría ${num(e)} % de vínculos mixtos y un índice de ${num((2 * e) / 100 - 1)}. Se observa ${num(c / e)} de lo esperado.` };
  } },
  "red-incompleta": { campos: [["r", "Personas que respondieron, en %", "70"], ["d", "Contactos por persona que se ven", "7"]], hace: ({ r, d }) => {
    if (!(r > 0 && r <= 100 && d >= 0)) return "La respuesta va de 0 a 100 %, y hace falta alguna.";
    return { valor: num((100 * d) / r), dice: `Son los contactos reales por persona, si falta gente al azar. Entre quienes respondieron se ve el ${num((r * r) / 100)} % de los vínculos. Con que lo diga uno, el ${num(100 - (100 - r) ** 2 / 100)} %.` };
  } },
  "cuentas-imposibles": { campos: [["m", "Promedio publicado", "3.27"], ["n", "Personas", "25"], ["d", "Decimales publicados", "2"]], hace: ({ m, n, d }) => {
    if (!(n >= 1 && Number.isInteger(n) && Number.isInteger(d) && d >= 0 && d <= 4 && m >= 0)) return "Las personas y los decimales son enteros, y los decimales no pasan de 4.";
    const a = Math.floor(Number((n * m).toFixed(8))), k = m - a / n <= (a + 1) / n - m ? a : a + 1, hay = Math.abs(k / n - m) <= 0.5 / 10 ** d + 1e-9;
    return { valor: fijo(k / n, d), dice: `${hay ? "El promedio publicado es posible" : "El promedio publicado no puede salir. Este es el más cercano que sí"}. Con respuestas enteras, los vecinos son ${fijo(a / n, d)} y ${fijo((a + 1) / n, d)}, con sumas de ${num(a)} y ${num(a + 1)}.` };
  } },
  "cambio-inicial": { campos: [["r", "Correlación entre las dos mediciones", "0.5"], ["a", "Desviación estándar inicial", "10"], ["b", "Desviación estándar final", "10"]], hace: ({ r, a, b }) => {
    if (!(r > -1 && r < 1 && a > 0 && b > 0)) return "La correlación va entre -1 y 1, y las desviaciones son mayores que cero.";
    const v = Math.sqrt(a * a + b * b - 2 * r * a * b), o = (b * b - a * a) / Math.sqrt((a * a + b * b) ** 2 - (2 * r * a * b) ** 2);
    return { valor: num((r * b - a) / v), dice: `Es la correlación entre el inicio y el cambio que sale sola de esas cifras. Contra el promedio de las dos mediciones es ${num(o)}${Math.abs(o) < 1e-9 ? ": no hay señal de que los de abajo avanzaran más" : ""}.` };
  } },
  "coincidencias": { campos: [["n", "Personas", "23"], ["N", "Valores posibles", "365"]], hace: ({ n, N }) => {
    if (!(Number.isInteger(n) && Number.isInteger(N) && n >= 2 && n <= 100000 && N >= 1)) return "Hacen falta dos personas o más, y números enteros.";
    let l = 0; for (let i = 1; i < n && l > -Infinity; i++) l += i < N ? Math.log1p(-i / N) : -Infinity;
    return { valor: `${num(100 * -Math.expm1(l))} %`, dice: `Es la probabilidad de que al menos dos coincidan. Hay ${num((n * (n - 1)) / 2)} parejas, y se espera que coincidan ${num((n * (n - 1)) / 2 / N)}.` };
  } },
  "varianza-desigual": { campos: [["a", "Primer dato", "20"], ["s", "Error estándar del primero", "2"], ["b", "Segundo dato", "30"], ["t", "Error estándar del segundo", "4"]], hace: ({ a, s, b, t }) => {
    if (!(s > 0 && t > 0)) return "Los errores estándar son mayores que cero.";
    const w = t * t / (s * s + t * t);
    return { valor: num(w * a + (1 - w) * b), dice: `Es el promedio con pesos. El primero pesa ${num(100 * w)} % y el segundo ${num(100 * (1 - w))} %. El error estándar del resultado es ${num((s * t) / Math.hypot(s, t))}.` };
  } },
  "error-en-x": { campos: [["b", "Pendiente que salió", "3"], ["e", "Su error estándar", "1"], ["r", "Fiabilidad de la variable explicativa", "0.6"]], hace: ({ b, e, r }) => {
    if (!(r > 0 && r <= 1 && e > 0)) return "La fiabilidad va de 0 a 1, sin ser 0, y el error estándar es mayor que cero.";
    return { valor: num(b / r), dice: `Es la pendiente corregida, con error estándar de ${num(e / r)}. Sigue a ${num(b / e)} errores estándar de cero. Vale con una sola variable explicativa y con error al azar.` };
  } },
  "correlacion-parcial": { campos: [["a", "Correlación entre las dos", "0.72"], ["b", "De la primera con la tercera", "0.8"], ["c", "De la segunda con la tercera", "0.6"]], hace: ({ a, b, c }) => {
    if (!(Math.abs(b) < 1 && Math.abs(c) < 1 && Math.abs(a) <= 1)) return "Las correlaciones van de -1 a 1. Las de la tercera no pueden ser -1 ni 1.";
    const p = (a - b * c) / Math.sqrt((1 - b * b) * (1 - c * c));
    if (Math.abs(p) > 1 + 1e-9) return "Esas tres correlaciones no pueden ocurrir juntas.";
    return { valor: num(p), dice: `Es la correlación que queda al quitar la tercera. Por sí sola, la tercera crearía una de ${num(b * c)}.` };
  } },
  "heckman": { campos: [["y", "Promedio de los que se ven", "2399"], ["p", "Porcentaje que se ve", "50"], ["k", "Peso de la selección (coeficiente de lambda)", "500"]], hace: ({ y, p, k }) => {
    if (!(p > 0 && p < 100)) return "El porcentaje va entre 0 y 100, sin llegar a ninguno.";
    const c = cuantil(p / 100), l = Math.exp((-c * c) / 2) / Math.sqrt(2 * Math.PI) / (p / 100);
    return { valor: num(y - k * l), dice: `Es el promedio que se esperaría si se viera a todos. Lambda vale ${num(l)} y la selección agrega ${num(k * l)}. Supone una campana.` };
  } },
  "riesgos-competidores": { campos: [["h", "Riesgo del evento, por periodo (%)", "10"], ["k", "Riesgo del otro evento, por periodo (%)", "30"], ["t", "Periodos", "5"]], hace: ({ h, k, t }) => {
    if (!(h > 0 && k >= 0 && h + k <= 100 && Number.isInteger(t) && t >= 1 && t <= 1000)) return "Los dos riesgos suman 100 % como máximo, y los periodos son un número entero.";
    const a = h / 100, q = k / 100, s = (1 - a - q) ** t, i = (a / (a + q)) * (1 - s);
    return { valor: `${num(100 * i)} %`, dice: `Es la parte que tendrá el evento, si los riesgos no cambian. El otro ocurre en el ${num((100 * (1 - s) * q) / (a + q))} %. Tratar al otro como un dato que falta daría ${num(100 * (1 - (1 - a) ** t))} %.` };
  } },
  "mcnemar": { campos: [["b", "Pasaron de no a sí", "64"], ["c", "Pasaron de sí a no", "36"], ["n", "Personas en total", "400"]], hace: ({ b, c, n }) => {
    if (!(b >= 0 && c >= 0 && b + c > 0 && n >= b + c)) return "Los que cambiaron no pueden ser más que el total, y tiene que haber alguno.";
    const d = (b - c) / n, e = Math.sqrt(b + c - n * d * d) / n, x = (b - c) ** 2 / (b + c);
    return { valor: `${num(100 * d)} puntos`, dice: `Es lo que cambió el porcentaje de síes. Su intervalo va de ${num(100 * (d - 1.96 * e))} a ${num(100 * (d + 1.96 * e))} puntos. La prueba de McNemar da ${num(x)}, con un valor p de ${num(2 * (1 - Phi(Math.sqrt(x))))}.` };
  } },
  "residuos-ajustados": { campos: [["o", "Contados en la casilla", "120"], ["r", "Total de la fila", "200"], ["c", "Total de la columna", "200"], ["n", "Total de la tabla", "400"]], hace: ({ o, r, c, n }) => {
    if (!(o >= 0 && o <= Math.min(r, c) && r > 0 && c > 0 && r < n && c < n)) return "La casilla no puede pasar de su fila ni de su columna, y las dos son menores que el total.";
    const e = (r * c) / n, k = Math.sqrt(e * (1 - r / n) * (1 - c / n));
    return { valor: num((o - e) / k), dice: `Es el residuo ajustado, en errores estándar. Se esperaban ${num(e)}, con un error estándar de ${num(k)}. Sin ajustar sería ${num((o - e) / Math.sqrt(e))}.` };
  } },
  "tendencia-proporcion": { campos: [["a", "Síes en el primer grupo", "30"], ["b", "Síes en el segundo", "39"], ["c", "Síes en el tercero", "45"], ["n", "Personas en cada grupo", "100"]], hace: ({ a, b, c, n }) => {
    const s = a + b + c;
    if (!(a >= 0 && b >= 0 && c >= 0 && n > 0 && Math.max(a, b, c) <= n && s > 0 && s < 3 * n)) return "Los síes de cada grupo no pueden pasar de sus personas, y no pueden ser todos ni ninguno.";
    const p = s / (3 * n), v = p * (1 - p), m = (c - a) / (2 * n), t = (2 * n * m * m) / v, x = [a, b, c].reduce((q, k) => q + n * (k / n - p) ** 2, 0) / v;
    return { valor: num(t), dice: `Es el chi cuadrado de tendencia, y su corte es 3.84. El porcentaje cambia ${num(100 * m)} puntos por grupo. El chi cuadrado común da ${num(x)}, con un corte de 5.99.` };
  } },
  "comparar-grupos": { campos: [["g", "Grupos", "4"], ["k", "Puesto del valor p, de menor a mayor", "2"]], hace: ({ g, k }) => {
    const m = (g * (g - 1)) / 2;
    if (!(Number.isInteger(g) && Number.isInteger(k) && g >= 2 && g <= 1000 && k >= 1 && k <= m)) return "Los grupos son dos o más, y el puesto no pasa del número de parejas.";
    return { valor: num(0.05 / (m - k + 1)), dice: `Es el corte de Holm para ese puesto, con 5 % para el conjunto. Hay ${num(m)} parejas. Bonferroni usaría ${num(0.05 / m)} en todas.` };
  } },
  "arbol-grupos": { campos: [["a", "Casos del primer grupo", "3"], ["x", "Su promedio", "2.33"], ["b", "Casos del segundo grupo", "1"], ["y", "Su promedio", "9"]], hace: ({ a, x, b, y }) => {
    if (!(a > 0 && b > 0)) return "Los dos grupos necesitan al menos un caso.";
    const m = (a * x + b * y) / (a + b);
    return { valor: num(((a * b) / (a + b)) * (x - y) ** 2), dice: `Es lo que sube la variación dentro al unirlos, con el método de Ward. El grupo unido tendría un promedio de ${num(m)}. El primero se mueve ${num(Math.abs(x - m))} y el segundo, ${num(Math.abs(y - m))}.` };
  } },
  "mahalanobis": { campos: [["x", "Primera variable, estandarizada", "1.5"], ["y", "Segunda variable, estandarizada", "-1.5"], ["r", "Correlación", "0.8"]], hace: ({ x, y, r }) => {
    if (!(r > -1 && r < 1)) return "La correlación va entre -1 y 1, sin llegar a ninguno.";
    const d = (x * x - 2 * r * x * y + y * y) / (1 - r * r);
    return { valor: num(d), dice: `Es la distancia de Mahalanobis al cuadrado. Sin mirar la correlación sería ${num(x * x + y * y)}. Si las variables son normales, pasa de ese valor el ${num(100 * Math.exp(-d / 2))} % de la gente.` };
  } },
  "discriminante": { campos: [["a", "Diferencia en la primera variable", "1"], ["b", "Diferencia en la segunda", "0"], ["r", "Correlación entre las dos", "0.6"]], hace: ({ a, b, r }) => {
    if (!(r > -1 && r < 1)) return "La correlación va entre -1 y 1, sin llegar a ninguno.";
    if (a === 0 && b === 0) return "Si los promedios son iguales en las dos variables, ningún puntaje separa a los grupos.";
    const u = (a - r * b) / (1 - r * r), v = (b - r * a) / (1 - r * r), d = Math.sqrt(u * a + v * b);
    return { valor: num(d), dice: `Es la separación del mejor puntaje, en desviaciones. Sus pesos son ${num(u)} y ${num(v)}. Con grupos del mismo tamaño se equivoca en ${num(100 * Phi(-d / 2))} % de los casos.` };
  } },
  "chebyshev": { campos: [["m", "Promedio", "40"], ["s", "Desviación", "8"], ["d", "Distancia al promedio", "16"]], hace: ({ m, s, d }) => {
    if (!(s > 0 && d > 0)) return "La desviación y la distancia son mayores que cero.";
    const k = d / s;
    return { valor: `${num(100 * Math.max(0, 1 - 1 / (k * k)))} %`, dice: `Es lo que hay, por lo menos, entre ${num(m - d)} y ${num(m + d)}, con cualquier forma. Son ${num(k)} desviaciones. Si fuera una campana, habría ${num(100 * (2 * Phi(k) - 1))} %.` };
  } },
  "intentos": { campos: [["p", "Aceptan, en porcentaje", "20"], ["n", "Intentos", "14"]], hace: ({ p, n }) => {
    if (!(p > 0 && p < 100 && n >= 1 && Number.isInteger(n))) return "El porcentaje va entre 0 y 100, y los intentos son un número entero.";
    const q = 1 - p / 100;
    return { valor: `${num(100 * (1 - q ** n))} %`, dice: `Es la probabilidad de conseguir al menos uno en esos intentos. En promedio hacen falta ${num(100 / p)}. Para llegar a 95 % se necesitan ${num(Math.ceil(Math.log(0.05) / Math.log(q) - 1e-9))}.` };
  } },
  "suma-azar": { campos: [["n", "Casos, en promedio", "20"], ["v", "Varianza de los casos", "20"], ["m", "Monto promedio", "50"], ["s", "Desviación del monto", "30"]], hace: ({ n, v, m, s }) => {
    if (!(n > 0 && v >= 0 && s >= 0 && v + s > 0)) return "Los casos son más que cero, y las variaciones no pueden ser negativas ni las dos cero.";
    const a = n * s * s, b = v * m * m;
    return { valor: num(Math.sqrt(a + b)), dice: `Es la desviación del total, que en promedio vale ${num(n * m)}. Viene de la cantidad de casos el ${num((100 * b) / (a + b))} % de la varianza. Con la cantidad fija sería ${num(Math.sqrt(a))}.` };
  } },
  "normal-dos": { campos: [["z", "Puesto de la primera, en desviaciones", "2"], ["r", "Correlación", "0.6"], ["m", "Promedio de la segunda", "60"], ["s", "Desviación de la segunda", "8"]], hace: ({ z, r, m, s }) => {
    if (!(r > -1 && r < 1 && s > 0)) return "La correlación va entre -1 y 1, y la desviación es mayor que cero.";
    const c = m + r * s * z, d = s * Math.sqrt(1 - r * r);
    return { valor: num(c), dice: `Es lo que se espera en la segunda. Alrededor queda una desviación de ${num(d)}. El 95 % estará entre ${num(c - 1.96 * d)} y ${num(c + 1.96 * d)}.` };
  } },
  "inspeccion": { campos: [["m", "Duración promedio", "8"], ["s", "Desviación", "6"]], hace: ({ m, s }) => {
    if (!(m > 0 && s >= 0)) return "El promedio es mayor que cero y la desviación no puede ser negativa.";
    const v = m + (s * s) / m;
    return { valor: num(v), dice: `Es lo que dura, en promedio, lo que se encuentra en una visita. Desde la visita hasta que termina faltan ${num(v / 2)}. Si todo durara lo mismo, faltarían ${num(m / 2)}.` };
  } },
  "periodo-retorno": { campos: [["t", "Periodo de retorno, en años", "100"], ["n", "Años de uso", "30"], ["r", "Riesgo que se acepta, en porcentaje", "10"]], hace: ({ t, n, r }) => {
    if (!(t > 1 && n >= 1 && r > 0 && r < 100)) return "El periodo es mayor que 1 año, el uso es de 1 año o más y el riesgo va entre 0 y 100.";
    return { valor: `${num(100 * (1 - (1 - 1 / t) ** n))} %`, dice: `Es la probabilidad de que ocurra al menos una vez en esos años. Para que sea de ${num(r)} % hay que diseñar para ${num(1 / (1 - (1 - r / 100) ** (1 / n)))} años.` };
  } },
  "maximos-anuales": { campos: [["m", "Promedio de los máximos", "80"], ["s", "Desviación de los máximos", "20"], ["t", "Periodo de retorno, en años", "50"]], hace: ({ m, s, t }) => {
    if (!(s > 0 && t > 1)) return "La desviación es mayor que cero y el periodo, mayor que 1 año.";
    const k = (-Math.sqrt(6) / Math.PI) * (0.5772156649 + Math.log(-Math.log(1 - 1 / t)));
    return { valor: num(m + k * s), dice: `Es el nivel que se pasa, en promedio, una vez en ese periodo. El factor es ${num(k)}. Cada año hay ${num(100 / t)} % de pasarlo.` };
  } },
  "muestra-correlacion": { campos: [["r", "Correlación esperada, sin signo", "0.3"], ["n", "Casos disponibles", "200"]], hace: ({ r, n }) => {
    if (!(r > 0 && r < 1 && n > 3)) return "La correlación va entre 0 y 1, sin signo, y hacen falta más de 3 casos.";
    const z = Math.atanh(r), e = Z / Math.sqrt(n - 3);
    return { valor: cant(Math.ceil(((Z + Z80) / z) ** 2 + 3)), dice: `Son los casos para detectarla con 80 % de poder. Con ${cant(n)}, si sale ${num(r)}, el intervalo de 95 % va de ${num(Math.tanh(z - e))} a ${num(Math.tanh(z + e))}.` };
  } },
  "muestra-regresion": { campos: [["b", "Efecto por unidad", "30"], ["s", "Desviación que no se explica", "600"], ["x", "Desviación de la variable", "4"], ["r", "Parte que anticipan las otras, en porcentaje", "30"]], hace: ({ b, s, x, r }) => {
    if (!(b > 0 && s > 0 && x > 0 && r >= 0 && r < 100)) return "El efecto y las desviaciones son mayores que cero. La parte anticipada va de 0 a menos de 100.";
    const n = ((Z + Z80) * s / (b * x)) ** 2;
    return { valor: cant(Math.ceil(n / (1 - r / 100))), dice: `Son los casos para detectar ese efecto con 80 % de poder. Si las otras variables no se parecieran a esta, bastarían ${cant(Math.ceil(n))}.` };
  } },
  "reparto-grupos": { campos: [["a", "Costo por participante", "400"], ["b", "Costo por control", "100"], ["p", "Presupuesto", "100000"], ["k", "Desviación en el programa, veces la del control", "1"]], hace: ({ a, b, p, k }) => {
    if (!(a > 0 && b > 0 && p > 0 && k > 0)) return "Los costos, el presupuesto y la desviación son mayores que cero.";
    const q = Math.sqrt(a / b) / k, n = p / (a + q * b), g = 1 - (k * Math.sqrt(a) + Math.sqrt(b)) ** 2 / ((k * k + 1) * (a + b));
    return { valor: num(q), dice: `Son los controles por cada participante. El presupuesto alcanza para ${cant(Math.floor(n))} participantes y ${cant(Math.floor(n * q))} controles. La varianza baja ${num(100 * g)} % frente a dos mitades que cuestan lo mismo.` };
  } },
  "ningun-caso": { campos: [["n", "Casos revisados, sin ninguno", "60"], ["m", "Porcentaje que se quiere descartar", "1"]], hace: ({ n, m }) => {
    if (!(n >= 1 && m > 0 && m < 100)) return "Hace falta al menos un caso revisado y un porcentaje entre 0 y 100.";
    return { valor: `${num(100 * (1 - 0.05 ** (1 / n)))} %`, dice: `Es el porcentaje más alto que todavía es creíble, con 95 % de confianza. Para descartar que sea ${num(m)} % o más hay que revisar ${cant(Math.ceil(Math.log(0.05) / Math.log(1 - m / 100)))} sin encontrar ninguno.` };
  } },
  "crece-porcentaje": { campos: [["v", "Valor inicial", "100000"], ["r", "Crece por periodo, en porcentaje", "5"], ["t", "Periodos", "14"]], hace: ({ v, r, t }) => {
    if (!(v > 0 && r > -100 && r !== 0 && t >= 0)) return "El valor inicial es mayor que cero. El crecimiento no puede ser cero ni bajar 100 % o más.";
    const f = 1 + r / 100, d = Math.log(r > 0 ? 2 : 0.5) / Math.log(f);
    if (v * f ** t > 1e15) return "El valor final es demasiado grande. Prueba con menos periodos o un crecimiento menor.";
    return { valor: num(v * f ** t), dice: `Es el valor al final. En total cambia ${num(100 * (f ** t - 1))} %. ${r > 0 ? "Se duplica" : "Se reduce a la mitad"} cada ${num(d)} periodos, sin importar de dónde parta.` };
  } },
  "tres-medias": { campos: [["a", "Primer número", "40"], ["b", "Segundo número", "60"]], hace: ({ a, b }) => {
    if (!(a > 0 && b > 0)) return "Los dos números son mayores que cero. Para un crecimiento de -40 % se escribe 0.6.";
    return { valor: num((2 * a * b) / (a + b)), dice: `Es la media armónica, para dos velocidades con el mismo recorrido. La geométrica es ${num(Math.sqrt(a * b))}, para lo que se multiplica. La aritmética es ${num((a + b) / 2)}, para lo que se suma.` };
  } },
};

/** Calculadoras que admiten valores negativos. El teclado decimal del iPhone no tiene el signo menos. */
export const NEGATIVOS = /^(error-estandar|intervalo|covarianza|omitida|log|pesos-regresion|si-no|did|prohibidas|aguanta|rd|filtraciones|iv|debil|emparejar|mal-elegidos|areas|multinivel|dos-maneras|combinacion|matriz|determinante|rango|sistemas|inversa|var-combinacion|altura|minimo|parcial|taylor|correlacion|dos-medias|equivalencia|colinealidad|prediccion|imputacion-multiple|kitagawa|media-bayes|suavizamiento|error-pronostico|coordenadas|interpolar|varianza-desigual|error-en-x|correlacion-parcial|heckman|arbol-grupos|mahalanobis|discriminante|chebyshev|normal-dos|maximos-anuales|crece-porcentaje)$/;
/** Un campo que ya pide porcentaje o puntos lee "40 %" como 40, uno de porcentaje lee 0.4 como 40, y uno que cuenta personas o casos lee "1.200" como 1200. */
export const comoSeLee = (rotulo: string) => ({
  enPorcentaje: /%|^porcentaje|en puntos/i.test(rotulo),
  proporcion: /%|^porcentaje$/i.test(rotulo),
  conteo: /^(muestra|población|entrevistas|encuestas|respuestas|casos|personas|hogares|participantes|no participantes|unidades|grupos|tamaño del grupo|número de|presupuesto|peso total|total|mujeres|hombres|alumnos en total|mínimo por región|grupo \d, (sí|no)$)/i.test(rotulo),
});
export const inicio = (cual: string, datos: Record<string, string> = {}): Record<string, string> => Object.fromEntries(CUENTAS[cual].campos.map(([k, , v]) => [k, datos[k] ?? v]));
/** Los números de los campos. Uno vacío es NaN. */
export const numeros = (cual: string, x: Record<string, string>): Record<string, number> => Object.fromEntries(CUENTAS[cual].campos.map(([k, r]) => [k, lee(x[k], comoSeLee(r))]));

/** Lo que da una calculadora con esos textos en sus campos: el resultado, o lo que falta o está mal escrito. */
export function resultado(cual: string, x: Record<string, string>) {
  const c = CUENTAS[cual], v = numeros(cual, x), es = (k: string) => c.listas?.includes(k), listas = Object.fromEntries((c.listas ?? []).map((k) => [k, leeLista(x[k], comoSeLee(c.campos.find(([z]) => z === k)![1]))]));
  const malo = c.campos.find(([k]) => x[k].trim() && (es(k) ? listas[k].some(Number.isNaN) : Number.isNaN(v[k]))), falta = c.campos.find(([k]) => !x[k].trim() && !c.opcionales?.includes(k));
  const r = malo ? (es(malo[0]) ? `En "${malo[1]}" hay un valor que no es un número.` : `"${x[malo[0]]}" no es un número.`) : falta ? `Falta: ${falta[1]}.` : c.hace(v, listas);
  return { r, v, listas, malo };
}
