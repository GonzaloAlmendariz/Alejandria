import { azar, fijo, normal, num, suma } from "../comun/numeros";
import { anima, boton, C, circ, dice, el, elige, fila, FIGURA, filete, flecha, lin, mando, quebrada, real, rec, svg, txt, arrastra, type Figura, type P2 } from "./kit";
import { espacio3d, type V3 } from "./espacio";
import { conNotas, encima } from "./notas";
import { lupa, nivel, plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', M = (v: string | number) => String(v).replace("-", "−"), una = (v: number) => num(v, 1);

/** Dos alcaldes: cuánto tienen y cuánto cambian. */
export const altura: Figura = (c) => {
  let t = 3;
  const A = (x: number) => 60 - 3.6 * x + 0.05 * x * x, B = (x: number) => 30 + 3.4 * x - 0.12 * x * x, dA = (x: number) => -3.6 + 0.1 * x, dB = (x: number) => 3.4 - 0.24 * x;
  const s = svg(c.raiz, "Arriba, la aprobación de dos alcaldes. Abajo, cuánto cambia por mes."), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Mes", min: 0, max: 12, paso: 0.5, valor: t, formato: una, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H1 = 210, p = plano(W, H1, { x: [0, 12], y: [15, 65], xs: [], ys: [20, 40, 60], aba: 14 }), q = plano(W, 160, { x: [0, 12], y: [-5, 5], xs: [0, 3, 6, 9, 12], ys: [-4, 0, 4], fy: (v) => M(v), rx: "meses" });
    const tan = (f: (x: number) => number, d: number) => lin([p.X(Math.max(0, t - 1.6)), p.Y(f(t) + d * (Math.max(0, t - 1.6) - t))], [p.X(Math.min(12, t + 1.6)), p.Y(f(t) + d * (Math.min(12, t + 1.6) - t))], C.estimacion, 6);
    const x = t > 8 ? t - 1.5 : t + 1.5, alta = A(x) > B(x) ? A : B, dAlta = alta === A ? dA : dB, u = conNotas(W, H1, p.marco + p.curva(A, C.tinta, 4) + p.curva(B, "#fff", 4) + tan(A, dA(t)) + tan(B, dB(t)) + circ(p.X(t), p.Y(A(t)), 8, C.tinta) + circ(p.X(t), p.Y(B(t)), 8, "#fff", filete), { ry: "Altura: % que aprueba", arriba: [{ q: [p.X(t), p.Y(alta(t))], t: "altura: cuánto tiene hoy" }, { q: [p.X(x), p.Y(alta(t) + dAlta(t) * (x - t))], t: "inclinación: cuánto cambia por mes" }] });
    const z = conNotas(W, 160, q.marco + lin([q.X(0), q.Y(0)], [q.X(12), q.Y(0)], C.tinta, 1.2) + q.curva(dA, C.tinta, 4) + q.curva(dB, "#fff", 4) + circ(q.X(t), q.Y(dA(t)), 8, C.tinta) + circ(q.X(t), q.Y(dB(t)), 8, "#fff", filete), { ry: "Pendiente: puntos por mes", arriba: [{ q: [q.X(t), q.Y(dB(t))], t: "sobre cero, está subiendo" }, { q: [q.X(t > 6 ? t - 4 : t + 4), q.Y(dA(t > 6 ? t - 4 : t + 4))], t: "bajo cero, está cayendo" }] });
    s.pon(W, u.H + 4 + z.H, `${u.s}<g transform="translate(0 ${u.H + 4})">${z.s}</g>`);
    nota.textContent = `Mes ${una(t)}. El alcalde de línea negra tiene ${fijo(A(t), 0)} % y cambia ${M(fijo(dA(t), 1))} puntos por mes. El de línea blanca tiene ${fijo(B(t), 0)} % y cambia ${M(fijo(dB(t), 1))}. ${A(t) > B(t) ? "El primero está más alto, y va peor." : "El segundo ya está más alto."}`;
  };
  c.dibuja(pinta);
};

/** El margen de error, con una lupa que se acerca. */
export const derivada: Figura = (c) => {
  let n = 400, z = 0;
  const f = (x: number) => 98 / Math.sqrt(x), d = (x: number) => -49 / x ** 1.5, Z = [1, 4, 20, 100], s = svg(c.raiz, "Curva del margen de error con una lupa sobre un punto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Encuestas", min: 100, max: 1600, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  mando(g, { rotulo: "Aumento de la lupa", min: 0, max: 3, paso: 1, valor: z, formato: (v) => `${Z[v]} ${Z[v] === 1 ? "vez" : "veces"}`, alMover: (v) => { z = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 330, p = plano(W, H, { x: [0, 1800], y: [0, 11], xs: [400, 900, 1600], ys: [0, 5, 10], rx: "encuestas" }), k = Z[z], a = (0.85 * n) / k, r = Math.min(92, W * 0.2), cx = W - r - 10, cy = r + 8, o = d(n), sec = (f(n + a) - f(n - a)) / (2 * a), L = Math.min(300, n - 60);
    const N = conNotas(W, H, p.marco + lin([p.X(n - L), p.Y(f(n) - o * L)], [p.X(n + 400), p.Y(f(n) + o * 400)], C.estimacion, 3) + p.curva(f, C.tinta, 4, "", 80) + lin([p.X(n), p.Y(f(n))], [cx - r * 0.72, cy + r * 0.72], C.tinta, 1.6, CORTADA) + circ(p.X(n), p.Y(f(n)), 8, C.tinta, 'stroke="#fff" stroke-width="2"') + lupa(cx, cy, r, f, n, a, Math.max(-o * a * 1.5, 1e-9), o), { ry: "margen, en puntos", arriba: [p.X(n) < cx - r - 12 && { q: [p.X(n), p.Y(f(n))], t: "la recta azul toca la curva aquí" }, { q: [cx, cy - r], t: k < 20 ? "la lupa: curva y recta se separan en los bordes" : "de cerca, curva y recta son casi lo mismo" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${n} encuestas el margen es de ${fijo(f(n), 1)} puntos y la derivada, de ${M(fijo(o * 100, 2))} por cada 100 encuestas. ${k === 1 ? "Sin aumento, la curva se despega de la recta azul." : k < 100 ? `De un borde a otro de la lupa la pendiente promedio es ${M(fijo(sec * 100, 2))}.` : "Con este aumento, la curva y su tangente ya no se distinguen."}`;
  };
  c.dibuja(pinta);
};

/** Un rectángulo que crece: la regla del producto. */
export const reglas: Figura = (c) => {
  let a = 1, b = 0.6;
  const s = svg(c.raiz, "Rectángulo de 6 por 4 que crece un poco a lo ancho y a lo alto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Crece u", min: 0, max: 2, paso: 0.1, valor: a, formato: una, alMover: (v) => { a = v; pinta(); } });
  mando(g, { rotulo: "Crece v", min: 0, max: 2, paso: 0.1, valor: b, formato: una, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = Math.min((W - 40) / 8.2, 46), H = 6.1 * u + 34, x = 30, y = H - 26, R = (i: number, j: number, w: number, h: number, col: string) => rec(x + i * u, y - (j + h) * u, w * u, h * u, col, `stroke="${C.tinta}" stroke-width="1.5"`);
    const N = conNotas(W, H, R(0, 0, 6, 4, "#fff") + (a ? R(6, 0, a, 4, C.estimacion) : "") + (b ? R(0, 4, 6, b, C.estimacion) : "") + (a && b ? R(6, 4, a, b, C.tinta) : "") + txt(x + 3 * u, y + 20, "u = 6", { a: "middle" }) + txt(x - 6, y - 2 * u, "v = 4", { a: "middle", halo: "var(--escena)" }).replace("<text", `<text transform="rotate(-90 ${x - 12} ${y - 2 * u})"`) + txt(x + 3 * u, y - 2 * u + 6, "24", { a: "middle", t: 24, lectura: true }), { arriba: [b > 0 && { q: [x + 2.5 * u, y - (4 + b) * u], t: "u, por lo que creció v" }, a > 0 && b > 0 && { q: [x + (6 + a / 2) * u, y - (4 + b) * u], t: "la esquina desaparece con pasos chicos" }], abajo: [a > 0 && { q: [x + (6 + a / 2) * u, y], t: "v, por lo que creció u" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `El área crece ${num((6 + a) * (4 + b) - 24)}: las franjas azules suman ${num(4 * a + 6 * b)}, que es v por lo que creció u más u por lo que creció v. La esquina negra es ${num(a * b)}${a && b && a * b < 0.1 ? " y casi no cuenta." : ". Con pasos chicos desaparece."}`;
  };
  c.dibuja(pinta);
};

/** Lo que ahorra la siguiente entrevista. */
export const siguiente: Figura = (c) => {
  let n = 4;
  const s = svg(c.raiz, "Curva de la varianza con escalones de una entrevista"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Entrevistas hechas", min: 1, max: 20, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 320, a = Math.max(0.4, n - 2.5), b = n + 4.5, yM = 1 / Math.max(0.7, n - 1.2), p = plano(W, H, { x: [a, b], y: [0, yM], xs: [n, n + 1], ys: [], rx: "entrevistas" }), f = (x: number) => 1 / x, d = 1 / n ** 2, e = 1 / (n * (n + 1));
    const N = conNotas(W, H, p.marco + rec(p.X(n), p.Y(1 / n), p.X(n + 1) - p.X(n), p.Y(1 / (n + 1)) - p.Y(1 / n), "#fff", 'opacity=".5"') + p.curva(f, C.tinta, 4) + p.curva((x) => 1 / n - d * (x - n), C.estimacion, 4, "", Math.max(a, n - 0.6), n + 1.6) + lin([p.X(n), p.Y(1 / n)], [p.X(n + 1), p.Y(1 / n)], C.tinta, 1.6, CORTADA) + real([p.X(n + 1), p.Y(1 / n)], [p.X(n + 1), p.Y(1 / (n + 1))], 5) + lin([p.X(n + 1) + 14, p.Y(1 / n)], [p.X(n + 1) + 14, p.Y(1 / n - d)], C.estimacion, 6) + circ(p.X(n), p.Y(1 / n), 8, C.tinta) + circ(p.X(n + 1), p.Y(1 / (n + 1)), 8, C.tinta), { ry: "varianza del promedio", arriba: [{ q: [p.X(n + 1) - 2, p.Y(1 / n)], x: p.X(n + 1) - 70, t: "rojo: el ahorro real" }, { q: [p.X(n + 1) + 15, p.Y(1 / n)], t: "azul: el que da la recta" }, { q: [p.X(n + 3.7), p.Y(f(n + 3.7))], t: "cada una ahorra menos" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `En rojo, lo que ahorra en realidad la entrevista ${n + 1}: ${fijo(e, 4)} veces S². En azul, lo que da la derivada: ${fijo(d, 4)}. El exceso es de ${fijo(100 / n, 0)} %. ${n >= 15 ? "Con cientos de entrevistas la diferencia es mínima." : "Con más entrevistas, los dos valores se acercan."}`;
  };
  c.dibuja(pinta);
};

/** El mejor resumen de cuatro casas. */
export const minimo: Figura = (c) => {
  let k = 3, ult = 8, modo = "cua";
  elige(c.raiz, [["cua", "Error al cuadrado"], ["abs", "Error sin elevar"]], modo, (v) => { modo = v; pinta(); });
  const s = svg(c.raiz, "Cuatro casas con sus errores y la curva de la suma"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Resumen, c", min: 0, max: 12, paso: 0.5, valor: k, formato: una, alMover: (v) => { k = v; pinta(); } });
  mando(g, { rotulo: "Gasto de la última casa", min: 6, max: 12, paso: 1, valor: ult, alMover: (v) => { ult = v; pinta(); } });
  const pinta = () => {
    const X = [2, 4, 6, ult], W = s.ancho(), cu = modo === "cua", f = (v: number) => suma(X.map((x) => (cu ? (x - v) ** 2 : Math.abs(x - v)))), d = cu ? -2 * suma(X.map((x) => x - k)) : suma(X.map((x) => Math.sign(k - x))), h1 = 170, u = 150 / 13, w = (W - 10) / 4, Y = (v: number) => h1 - v * u, m = suma(X) / 4, yM = cu ? 160 : 40, p = plano(W, 200, { x: [0, 12], y: [0, yM], xs: [0, 4, 8, 12], ys: cu ? [0, 50, 100, 150] : [0, 20, 40], rx: "c" }), L = 2;
    const q = X.map((x, i) => { const a = 5 + i * w, l = Math.abs(x - k) * u; return rec(a + w * 0.1, Y(x), w * 0.36, x * u, C.muestra) + (cu && l > 1 ? rec(a + w * 0.46, Math.min(Y(x), Y(k)), Math.min(l, w * 0.54), l, "#fff", `stroke="${C.estimacion}" stroke-width="2"`) : "") + lin([a + w * 0.46, Y(x)], [a + w * 0.46, Y(k)], C.estimacion, 4) + txt(a + w * 0.28, h1 + 18, x, { a: "middle" }); }).join("");
    const lej = X.reduce((a, x, i) => (Math.abs(x - k) > Math.abs(X[a] - k) ? i : a), 0), lado = Math.abs(X[lej] - k) * u, xl = 5 + (lej + 0.46) * w, fondo = cu ? m : 5, lejos = Math.abs(k - fondo) > 1.6 && f(k) <= yM;
    const A = conNotas(W, h1 + 24, q + lin([0, h1], [W, h1], C.tinta, 1.6) + lin([0, Y(k)], [W, Y(k)], C.tinta, 3), { arriba: [{ q: [cu ? xl + Math.min(lado, w * 0.54) / 2 : xl, Math.min(Y(X[lej]), Y(k))], t: cu ? "su error al cuadrado: el más lejano pesa más" : "su error es solo esta distancia" }] });
    const B = conNotas(W, 200, p.marco + p.curva(f, C.tinta, 4) + p.curva((v) => f(k) + d * (v - k), C.estimacion, 4, "", Math.max(0, k - L), Math.min(12, k + L)) + (f(k) <= yM ? circ(p.X(k), p.Y(f(k)), 8, C.tinta, 'stroke="#fff" stroke-width="2"') : ""), { ry: cu ? "suma de cuadrados" : "suma de errores", arriba: [{ q: [p.X(fondo), p.Y(f(fondo))], t: cu ? "el fondo: la suma más chica" : "fondo plano: de 4 a 6 da lo mismo" }, lejos && { q: [p.X(k), p.Y(f(k))], t: "el resumen" }] });
    s.pon(W, A.H + B.H, `${A.s}<g transform="translate(0 ${A.H})">${B.s}</g>`);
    nota.textContent = `Suma: ${num(f(k))}. Pendiente: ${num(d)}. ${d < 0 ? "Conviene subir la línea." : d > 0 ? "Conviene bajarla." : cu ? `Pendiente cero: es el promedio, ${num(m)}, y ningún otro valor da una suma menor.` : "Aquí da lo mismo moverse un poco: estás en la mediana, entre 4 y 6."}`;
  };
  c.dibuja(pinta);
};

/** Soles por encuesta efectiva según cuántas haces por manzana. */
export const optimoManzana: Figura = (c) => {
  let b = 20, ro = 0.1, c1 = 90;
  const s = svg(c.raiz, "Costo por encuesta efectiva y sus dos partes, según las encuestas por manzana"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Encuestas por manzana", min: 1, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  mando(g, { rotulo: "Llegar a una manzana, en soles", min: 10, max: 200, paso: 10, valor: c1, alMover: (v) => { c1 = v; pinta(); } });
  mando(g, { rotulo: "Parecido entre vecinos", min: 0.02, max: 0.4, paso: 0.02, valor: ro, formato: (v) => fijo(v, 2), alMover: (v) => { ro = v; pinta(); } });
  const pinta = () => {
    const A = c1 * (1 - ro), B = 10 * ro, K = c1 * ro + 10 * (1 - ro), f = (x: number) => K + A / x + B * x, o = Math.sqrt(A / B), oe = Math.max(1, Math.min(30, o)), W = s.ancho(), H = 330, yM = Math.max(80, f(oe) * 2.3), p = plano(W, H, { x: [0, 31], y: [0, yM], xs: [1, 10, 20, 30], ys: [0, Math.round(yM / 20) * 10], rx: "encuestas por manzana" }), d = -A / (b * b) + B;
    const N = conNotas(W, H, p.marco + p.curva((x) => A / x, C.tinta, 2, CORTADA, 0.5) + p.curva((x) => B * x, C.tinta, 2, CORTADA) + p.curva(f, C.tinta, 5, "", 0.5) + (o <= 30 ? real([p.X(o), p.Y(f(o))], [p.X(o), p.Y(0)], 3) : "") + p.curva((x) => f(b) + d * (x - b), C.estimacion, 4, "", Math.max(0.5, b - 4), Math.min(31, b + 4)) + (f(b) < yM ? circ(p.X(b), p.Y(f(b)), 8, C.tinta, 'stroke="#fff" stroke-width="2"') : "") + txt(p.X(30), p.Y(B * 30) - 8, "vecinos parecidos", { a: "end", t: 14 }) + txt(p.X(30), p.Y(A / 30) + (B * 30 < A / 30 + yM * 0.08 && B * 30 > A / 30 ? 16 : -8), "viajes", { a: "end", t: 14 }), { ry: "soles por encuesta efectiva", arriba: [{ q: [p.X(oe), p.Y(f(oe))], t: o <= 30 ? "el punto más barato" : "sigue bajando: conviene agregar" }, oe < 20 && f(28) < yM && { q: [p.X(28), p.Y(f(28))], t: "muchas: los vecinos repiten la respuesta" }, oe > 4 && f(Math.max(1, oe / 4)) < yM && { q: [p.X(Math.max(1, oe / 4)), p.Y(f(Math.max(1, oe / 4)))], t: "pocas: casi todo el gasto es viaje" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${b} por manzana, cada encuesta efectiva cuesta ${fijo(f(b) + 1e-9, 1)} soles y la pendiente es ${M(fijo(d, 2))}: ${Math.abs(d) < 0.03 ? "estás en el fondo." : d < 0 ? "conviene agregar." : "conviene quitar."} Lo mejor es ${fijo(o, 1)}, a ${fijo(f(o), 1)} soles. Ahí las dos curvas finas se cruzan.`;
  };
  c.dibuja(pinta);
};

/** Una superficie cortada en una dirección. */
export const parcial: Figura = (c) => {
  let x = 8, z = 30, k = 1.5;
  const f = (a: number, b: number) => 500 + 80 * a + 20 * b + k * a * b, E = (a: number, b: number): V3 => [(a / 16) * 4 - 2, ((b - 20) / 40) * 4 - 2, ((f(a, b) - 500) / 4200) * 3.2 - 1.2];
  const e = espacio3d(c, c.raiz, "Superficie del ingreso según estudios y edad, con un corte a edad constante.", { vistas: [["Volver al inicio", { y: -0.6, p: 0.3 }], ["Mirar el corte de frente", { y: 0, p: 0.12 }]], centro: [0, 0, 0.35], alcance: 3.5, H: 370 }), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Años de estudio", min: 0, max: 16, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  mando(g, { rotulo: "Edad", min: 20, max: 60, paso: 5, valor: z, alMover: (v) => { z = v; pinta(); } });
  mando(g, { rotulo: "Interacción", min: -1, max: 3, paso: 0.5, valor: k, formato: num, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    e.pon(({ P, W }) => {
      const lam = (q: V3[]) => `<polygon points="${q.map((v) => P(v).map((n) => n.toFixed(1)).join(",")).join(" ")}" fill="#fff" opacity=".62"/>`, piso = (a: number, b: number): V3 => { const v = E(a, b); return [v[0], v[1], -1.2]; };
      let s = lin(P(piso(0, 20)), P(piso(16, 20)), C.tinta, 2) + lin(P(piso(0, 20)), P(piso(0, 60)), C.tinta, 2) + txt(P(piso(16, 20))[0], P(piso(16, 20))[1] + 18, "estudios", { a: "end", t: 14 }) + txt(P(piso(0, 26))[0] - 10, P(piso(0, 26))[1] + 4, "edad", { a: "end", t: 14 });
      for (let i = 0; i < 8; i++) for (let j = 7; j >= 0; j--) s += lam([E(i * 2, 20 + j * 5), E(i * 2 + 2, 20 + j * 5), E(i * 2 + 2, 25 + j * 5), E(i * 2, 25 + j * 5)]);
      for (let i = 0; i <= 8; i++) s += lin(P(E(i * 2, 20)), P(E(i * 2, 60)), C.tinta, 1, 'opacity=".45"') + lin(P(E(0, 20 + i * 5)), P(E(16, 20 + i * 5)), C.tinta, 1, 'opacity=".45"');
      return s + `<polygon points="${[piso(0, z), piso(16, z), E(16, z), E(0, z)].map((v) => P(v).map((n) => n.toFixed(1)).join(",")).join(" ")}" fill="${C.estimacion}" opacity=".25"/>` + lin(P(E(0, z)), P(E(16, z)), C.estimacion, 6) + lin(P(piso(x, z)), P(E(x, z)), C.tinta, 2, CORTADA) + circ(...P(E(x, z)), 9, C.tinta, 'stroke="#fff" stroke-width="2"') + encima(W, [{ q: P(E(x, z)), t: "estás aquí" }, { q: P(E(x > 8 ? 2 : 14, z)), t: "cambian los estudios, la edad queda quieta" }]);
    });
    nota.textContent = `A los ${z} años, un año más de estudios suma 80 + ${num(k)} × ${z} = ${num(80 + k * z)} soles. La línea azul es el corte: la edad no se mueve. ${k ? "A otra edad la línea tiene otra pendiente." : "Sin interacción, todas las líneas del corte son paralelas."} Con ${x} años de estudio, el ingreso es de ${num(f(x, z))}.`;
  };
  pinta();
};

/** Mapa de rectas posibles y su valle. */
export const dosMandos: Figura = (c) => {
  let a = 6, b = 1, camino: P2[] = [[6, 1]], para = () => {};
  const Y = [6, 6, 12], sce = (p: number, q: number) => suma(Y.map((y, i) => (y - p - q * (i + 1)) ** 2)), g = (p: number, q: number): P2 => [-2 * suma(Y.map((y, i) => y - p - q * (i + 1))), -2 * suma(Y.map((y, i) => (i + 1) * (y - p - q * (i + 1))))];
  const s = svg(c.raiz, "A la izquierda, tres hogares y una recta. A la derecha, el mapa de todas las rectas."), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Bajar por el valle", () => { para(); let n = 0; const K = [[a, b]] as P2[]; while (n++ < 60) { const [p, q] = K[K.length - 1], [u, v] = g(p, q), l = (u * u + v * v) / (6 * u * u + 24 * u * v + 28 * v * v || 1); K.push([p - l * u, q - l * v]); if (Math.hypot(u, v) < 0.05) break; } camino = [[a, b]]; para = anima(FIGURA, (t) => { const i = Math.min(K.length - 1, Math.round(t * (K.length - 1))); [a, b] = K[i]; camino = K.slice(0, i + 1); pinta(); }); }, true);
  boton(f, "Empezar de nuevo", () => { para(); a = 6; b = 1; camino = [[6, 1]]; pinta(); });
  let mapa = { x: (v: number) => v, y: (v: number) => v }, ox = 0;
  const ponlo = (p: number, q: number) => { para(); a = Math.max(-4, Math.min(10, p)); b = Math.max(-1, Math.min(6, q)); camino = [[a, b]]; pinta(); };
  const pinta = () => {
    const W = s.ancho(), an = W > 520, w = an ? (W - 20) / 2 : W, h = an ? 270 : 180; ox = an ? w + 20 : 0; const hm = 270;
    const p = plano(w, h, { x: [0.5, 3.5], y: [0, 14], xs: [1, 2, 3], ys: [0, 6, 12], izq: 30, rx: "personas" }), q = plano(w, hm, { x: [-4, 10], y: [-1, 6], xs: [-2, 2, 6, 10], ys: [0, 3, 6], izq: 26, fx: (v) => M(v), rx: "a" });
    const d = g(a, b);
    const peor = Y.reduce((m, y, i) => (Math.abs(y - a - b * (i + 1)) > Math.abs(Y[m] - a - b * (m + 1)) ? i : m), 0), fin = Math.hypot(a - 2, b - 3) < 1.2;
    const I = conNotas(w, h, p.marco + p.curva((x) => a + b * x, C.estimacion, 4) + Y.map((y, i) => lin([p.X(i + 1), p.Y(y)], [p.X(i + 1), p.Y(Math.max(0, Math.min(14, a + b * (i + 1))))], C.tinta, 2.5) + circ(p.X(i + 1), p.Y(y), 7, C.muestra)).join(""), { ry: "gasto", izq: 30, alto: an ? 88 : 0, arriba: [{ q: [p.X(peor + 1), p.Y(Math.max(Y[peor], Math.min(14, a + b * (peor + 1))))], t: "error de la recta" }] });
    const D = conNotas(w, hm, `${[8, 14, 24, 44, 80, 140].map((v) => nivel(sce, v, [-4, 10], [-1, 6], (x, y) => [q.X(x), q.Y(y)], C.tinta, 1.6)).join("")}${q.marco}${circ(q.X(2), q.Y(3), 6, C.real, 'stroke="#fff" stroke-width="2"')}${camino.length > 1 ? quebrada(camino.map((v) => [q.X(v[0]), q.Y(v[1])]), C.estimacion, 3) : ""}<circle data-asa="0" tabindex="0" role="button" aria-label="Tu recta en el mapa" cx="${q.X(a)}" cy="${q.Y(b)}" r="11" fill="${C.estimacion}" stroke="#fff" stroke-width="2.5" style="cursor:grab;touch-action:none"/>`, { ry: "b", izq: 26, alto: an ? 88 : 0, arriba: [{ q: [q.X(2), q.Y(3)], t: "la mejor recta: el fondo del valle" }, !fin && { q: [q.X(a), q.Y(b)], t: "la recta elegida" }] }), oy = an ? 0 : I.H + 12;
    mapa = { x: (v) => q.x(v - ox), y: (v) => q.y(v - oy - D.dy) };
    s.pon(W, an ? Math.max(I.H, D.H) : oy + D.H, `${I.s}<g transform="translate(${ox} ${oy})">${D.s}</g>`);
    nota.textContent = `Recta ${una(a)} ${b < 0 ? "−" : "+"} ${una(Math.abs(b))}x. Suma de cuadrados: ${fijo(sce(a, b), 1)}. Pendientes: ${M(fijo(d[0], 1).replace("-0.0", "0.0"))} hacia a, ${M(fijo(d[1], 1).replace("-0.0", "0.0"))} hacia b. ${Math.hypot(...d) < 0.3 ? "Las dos son casi cero: es el fondo." : "Cada curva une rectas con la misma suma. Arrastra el punto azul."}`;
  };
  arrastra(s.s, (_, p) => ponlo(Math.round(mapa.x(p[0]) * 10) / 10, Math.round(mapa.y(p[1]) * 10) / 10), (_, x, y) => ponlo(a + x * 0.5, b + y * 0.25));
  c.dibuja(pinta);
};

/** Un cerro visto en un mapa, con su flecha de mayor subida. */
export const gradiente: Figura = (c) => {
  const f = (x: number, z: number) => 100 * Math.exp(-((x - 6.5) ** 2 + (z - 5.5) ** 2) / 9) + 62 * Math.exp(-((x - 2) ** 2 + (z - 2.2) ** 2) / 4), d = (x: number, z: number): P2 => [(f(x + 1e-4, z) - f(x - 1e-4, z)) / 2e-4, (f(x, z + 1e-4) - f(x, z - 1e-4)) / 2e-4];
  let p: P2 = [4.4, 6.2], cam: P2[] = [p], para = () => {}, inv: (q: P2) => P2 = (q) => q;
  const s = svg(c.raiz, "Mapa de curvas de nivel de dos cerros, con una flecha"), nota = dice(c.raiz), b = fila(c.raiz);
  const va = (q: P2) => { para(); p = [Math.max(0, Math.min(10, q[0])), Math.max(0, Math.min(8, q[1]))]; cam = [p]; pinta(); };
  boton(b, "Subir siguiendo la flecha", () => { para(); const K = [p]; for (let i = 0; i < 400; i++) { const q = K[K.length - 1], g = d(...q), L = Math.hypot(...g); if (L < 0.4) break; const m = Math.min(0.06, L * 0.02); K.push([q[0] + (g[0] / L) * m, q[1] + (g[1] / L) * m]); } para = anima(FIGURA, (t) => { const i = Math.round(t * (K.length - 1)); p = K[i]; cam = K.slice(0, i + 1); pinta(); }); }, true);
  boton(b, "Otro punto de partida", () => va(p[0] > 3.5 || p[1] > 4 ? [1.2, 4] : [4.4, 6.2]));
  const pinta = () => {
    const W = s.ancho(), H = Math.min(360, W * 0.8), X = (v: number) => (v / 10) * W, Y = (v: number) => H - (v / 8) * H, g = d(...p), L = Math.hypot(...g), k = Math.min(2.2, L / 14) / (L || 1), P = (x: number, y: number): P2 => [X(x), Y(y)];
    // Un punto de tu misma altura, caminando de costado a la flecha.
    let lado: P2 = [...p]; for (let i = 0; i < 34 && L > 1; i++) { const h = d(...lado), m = Math.hypot(...h) || 1, z = p[0] < 3.5 ? -1 : 1; lado = [lado[0] - (z * h[1] / m) * 0.05, lado[1] + (z * h[0] / m) * 0.05]; }
    const N = conNotas(W, H, rec(0, 0, W, H, "rgba(255,255,255,.35)") + [10, 20, 30, 40, 50, 60, 70, 80, 90, 98].map((v) => nivel(f, v, [0, 10], [0, 8], P, C.tinta, 1.6, 60)).join("") + nivel(f, f(...p), [0, 10], [0, 8], P, "#fff", 4, 60) + (cam.length > 1 ? quebrada(cam.map((v) => P(...v)), C.estimacion, 4) : "") + (L > 1 ? flecha(P(...p), P(p[0] + g[0] * k, p[1] + (g[1] * k)), C.estimacion, 6) : "") + `<circle data-asa="0" tabindex="0" role="button" aria-label="Punto en el mapa" cx="${X(p[0])}" cy="${Y(p[1])}" r="11" fill="${C.tinta}" stroke="#fff" stroke-width="2.5" style="cursor:grab;touch-action:none"/>`, { arriba: L < 1 ? [{ q: P(...p), t: "una cima: ya no hay hacia dónde subir" }] : [{ q: P(p[0] + g[0] * k, p[1] + g[1] * k), t: "por aquí se sube más rápido" }, { q: P(...lado), t: "la línea blanca: todo a tu misma altura" }] });
    inv = (q) => [(q[0] / W) * 10, ((H + N.dy - q[1]) / H) * 8];
    s.pon(W, N.H, N.s);
    nota.textContent = L < 1 ? `Altura ${fijo(f(...p), 0)}. El gradiente es casi cero: es una cima. ${f(...p) < 80 ? "No es la más alta del mapa." : ""}` : `Altura ${fijo(f(...p), 0)}. Hacia donde apunta la flecha se sube ${fijo(L, 1)} por paso. La curva blanca une los puntos de la misma altura: la flecha la cruza en ángulo recto.`;
  };
  arrastra(s.s, (_, q) => va(inv(q)), (_, x, y) => va([p[0] + x * 0.2, p[1] + y * 0.2]));
  c.dibuja(pinta);
};

/** Curvas de igual varianza y la recta del presupuesto. */
export const lagrange: Figura = (c) => {
  let n1 = 110, c2 = 40, B = 3000;
  const s = svg(c.raiz, "Mapa de repartos entre dos zonas con curvas de igual varianza y la recta del presupuesto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), VA = 64 / 9, VB = 256 / 9;
  const m1 = mando(g, { rotulo: "Entrevistas en Centro, a 10 soles", min: 10, max: 280, paso: 5, valor: n1, alMover: (v) => { n1 = v; pinta(); } });
  mando(g, { rotulo: "Costo en Periferia, en soles", min: 10, max: 90, paso: 10, valor: c2, alMover: (v) => { c2 = v; pinta(); } });
  mando(g, { rotulo: "Presupuesto, en soles", min: 2000, max: 6000, paso: 500, valor: B, alMover: (v) => { B = v; pinta(); } });
  const pinta = () => {
    const tope = B / 10 - 10; if (n1 > tope) { n1 = Math.floor(tope / 5) * 5; m1.pon(n1); }
    const W = s.ancho(), H = 340, V = (a: number, b: number) => VA / a + VB / b, K = Math.sqrt(VA * 10) + Math.sqrt(VB * c2), o1 = (B * Math.sqrt(VA / 10)) / K, o2 = (B * Math.sqrt(VB / c2)) / K, vo = (K * K) / B, xM = 300, yM = 220, p = plano(W, H, { x: [0, xM], y: [0, yM], xs: [0, 100, 200, 300], ys: [0, 100, 200], rx: "Centro" }), n2 = (B - 10 * n1) / c2, v = V(n1, n2), cv = (k: number, col: string, w: number, ex = "") => p.curva((x) => (x > VA / k ? VB / (k - VA / x) : NaN), col, w, ex, 1), por1 = VA / (n1 * n1) / 10, por2 = VB / (n2 * n2) / c2;
    const N = conNotas(W, H, [0.25, 0.4, 0.6, 0.9, 1.4].map((k) => cv(k, C.tinta, 1.4, 'opacity=".45"')).join("") + cv(vo, C.real, 3) + (v < 3 ? cv(v, C.estimacion, 3) : "") + p.curva((x) => (B - 10 * x) / c2, C.tinta, 5) + p.marco + circ(p.X(o1), p.Y(Math.min(yM, o2)), 7, C.real, 'stroke="#fff" stroke-width="2"') + (n2 <= yM ? circ(p.X(n1), p.Y(n2), 9, C.estimacion, 'stroke="#fff" stroke-width="2.5"') : ""), { ry: "Periferia", arriba: [{ q: [p.X(o1), p.Y(Math.min(yM, o2))], t: "el mejor reparto: la recta solo toca la curva" }, v > vo * 1.02 && n2 <= yM && { q: [p.X(n1), p.Y(n2)], t: "tu reparto: la recta cruza, se puede mejorar" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `${n1} en Centro y ${fijo(n2, 0)} en Periferia: varianza ${fijo(v, 3)}. Lo mejor es ${fijo(o1, 0)} y ${fijo(o2, 0)}, con ${fijo(vo, 3)}. ${v < vo * 1.004 ? "Aquí el último sol reduce lo mismo la varianza en las dos zonas, y la recta es tangente a la curva." : `El siguiente sol reduce la varianza ${fijo(Math.max(por1, por2) / Math.min(por1, por2), 1)} veces más en ${por1 > por2 ? "Centro" : "Periferia"}.`}`;
  };
  c.dibuja(pinta);
};

/** Recta y parábola que imitan una curva. */
export const taylor: Figura = (c) => {
  const T = {
    raiz: { n: "1/√n", f: (x: number) => 1 / Math.sqrt(x), d: (x: number) => -0.5 * x ** -1.5, s: (x: number) => 0.75 * x ** -2.5, x: [20, 300], y: [0, 0.24], x0: 100, xs: [100, 200, 300], ys: [0, 0.1, 0.2], h: 200, p: 1, q: 4, lejos: 285, dice: "la parábola dobla y se aguanta un poco más" },
    exp: { n: "eˣ", f: Math.exp, d: Math.exp, s: Math.exp, x: [-2, 2], y: [-1.2, 7], x0: 0, xs: [-2, 0, 2], ys: [0, 3, 6], h: 1, p: 0.05, q: 3, lejos: -1.8, dice: "la parábola se va por arriba" },
    log: { n: "ln x", f: Math.log, d: (x: number) => 1 / x, s: (x: number) => -1 / (x * x), x: [0.1, 4], y: [-2.4, 2.6], x0: 1, xs: [1, 2, 3, 4], ys: [-2, 0, 2], h: 1.5, p: 0.05, q: 3, lejos: 2.4, dice: "la recta sigue de largo" },
  } as const;
  let k: keyof typeof T = "raiz", x: number = T.raiz.h;
  elige(c.raiz, (Object.keys(T) as (keyof typeof T)[]).map((v) => [v, T[v].n] as const), k, (v) => { k = v; x = T[v].h; haz(); pinta(); });
  const s = svg(c.raiz, "Una curva, su recta y su parábola de Taylor"), nota = dice(c.raiz), g = el("div", "", "", c.raiz);
  const haz = () => { g.innerHTML = ""; const t = T[k]; mando(g, { rotulo: "Punto de comparación", min: t.x[0], max: t.x[1], paso: t.p, valor: x, formato: num, alMover: (v) => { x = v; pinta(); } }); };
  const pinta = () => {
    const t = T[k], h = x - t.x0, a = t.f(t.x0), r = a + t.d(t.x0) * h, q = r + (t.s(t.x0) * h * h) / 2, v = t.f(x), W = s.ancho(), H = 320, p = plano(W, H, { x: t.x, y: t.y, xs: [...t.xs], ys: [...t.ys], fx: (z) => M(num(z)), fy: (z) => M(num(z)) }), pt = (y: number, col: string) => (p.dentro(x, y) ? circ(p.X(x), p.Y(y), 7, col, 'stroke="#fff" stroke-width="2"') : "");
    const le = t.lejos - t.x0, yl = a + t.d(t.x0) * le + (k === "log" ? 0 : (t.s(t.x0) * le * le) / 2), N = conNotas(W, H, p.marco + p.curva((z) => a + t.d(t.x0) * (z - t.x0), C.estimacion, 4) + p.curva((z) => a + t.d(t.x0) * (z - t.x0) + (t.s(t.x0) * (z - t.x0) ** 2) / 2, C.estimacion, 4, CORTADA) + p.curva(t.f, C.tinta, 5) + circ(p.X(t.x0), p.Y(a), 8, C.tinta) + pt(r, C.estimacion) + pt(q, C.estimacion) + pt(v, C.real), { arriba: [{ q: [p.X(t.x0), p.Y(a)], t: "aquí se copian: misma altura, misma inclinación" }, { q: [p.X(t.lejos), p.Y(yl)], t: t.dice }] });
    s.pon(W, N.H, N.s);
    const m = (z: number) => M(fijo(z, t.q));
    nota.textContent = `En ${M(num(x))} el valor es ${m(v)}. La recta azul da ${m(r)} y la parábola cortada, ${m(q)}. ${Math.abs(h) < 1e-9 ? "Es el punto de contacto: los tres valores coinciden." : Math.abs(q - v) < Math.abs(r - v) ? "La parábola se acerca más." : "Tan lejos, tampoco la parábola se acerca."}`;
  };
  haz(); c.dibuja(pinta);
};

/** Una montaña de estimaciones que pasa por una curva. */
export const delta: Figura = (c) => {
  const T = { logit: { n: "Logit", f: (p: number) => Math.log(p / (1 - p)), d: (p: number) => 1 / (p * (1 - p)), y: [-4, 4] }, var: { n: "p(1 − p)", f: (p: number) => p * (1 - p), d: (p: number) => 1 - 2 * p, y: [0, 0.3] } } as const, NN = [20, 50, 100, 300, 600, 1500];
  let k: keyof typeof T = "logit", p0 = 0.3, i = 2;
  elige(c.raiz, [["logit", "Logit"], ["var", "p(1 − p)"]] as const, k, (v) => { k = v; pinta(); });
  const s = svg(c.raiz, "Montaña de proporciones, la curva que las transforma y la montaña que resulta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(171), Z = [...Array(3000)].map(() => normal(r)), U = [...Array(3000)].map(() => r());
  mando(g, { rotulo: "Proporción real", min: 0.05, max: 0.95, paso: 0.05, valor: p0, formato: (v) => fijo(v, 2), alMover: (v) => { p0 = v; pinta(); } });
  mando(g, { rotulo: "Tamaño de la muestra", min: 0, max: 5, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  const pinta = () => {
    const n = NN[i], t = T[k], ee = Math.sqrt((p0 * (1 - p0)) / n), W = s.ancho(), a = Math.min(110, W * 0.28), H = 360, hb = 84, w = W - a, h = H - hb, X = (v: number) => a + v * w, Y = (v: number) => h - ((v - t.y[0]) / (t.y[1] - t.y[0])) * h;
    // Muestras binomiales exactas, por la acumulada inversa.
    const F: number[] = []; let q = 0, l = n * Math.log(1 - p0); for (let x = 0; x <= n; x++) { q += Math.exp(l); F.push(q); l += Math.log((n - x) / (x + 1)) + Math.log(p0 / (1 - p0)); }
    const P = U.map((u) => { let b = 0, e = n; while (b < e) { const m = (b + e) >> 1; if (F[m] < u) b = m + 1; else e = m; } return b / n; }), ok = P.filter((v) => v > 0 && v < 1), G = (k === "logit" ? ok : P).map(t.f), mg = suma(G) / G.length, sg = Math.sqrt(suma(G.map((v) => (v - mg) ** 2)) / G.length), dl = Math.abs(t.d(p0)) * ee;
    const curva: P2[] = [...Array(121)].map((_, j) => { const v = 0.01 + (j / 120) * 0.98; return [X(v), Y(t.f(v))] as P2; }).filter((v) => v[1] >= 0 && v[1] <= h), tan = [Math.max(0, p0 - 0.22), Math.min(1, p0 + 0.22)].map((v) => [X(v), Y(t.f(p0) + t.d(p0) * (v - p0))] as P2), cas = 36, b1 = Array(cas).fill(0), b2 = Array(cas).fill(0);
    P.forEach((v, j) => { b1[Math.min(cas - 1, Math.floor((v + ((Z[j] % 1) * 0.4) / n) * cas))]++; }); G.forEach((v, j) => { const u = Math.floor(((v - t.y[0]) / (t.y[1] - t.y[0]) + (Z[j] % 1) * 0.004) * cas); if (u >= 0 && u < cas) b2[u]++; });
    const m1 = Math.max(...b1), m2 = Math.max(...b2);
    const N = conNotas(W, H, b1.map((v, j) => rec(X(j / cas) + 0.5, h + 8, w / cas - 1, (v / m1) * (hb - 28), C.estimacion)).join("") + b2.map((v, j) => rec(a - 8 - (v / m2) * (a - 14), h - ((j + 1) / cas) * h + 0.5, (v / m2) * (a - 14), h / cas - 1, C.estimacion)).join("") + `${lin([a, 0], [a, h], C.tinta, 1.6)}${lin([a, h], [W, h], C.tinta, 1.6)}` + lin([X(p0), h], [X(p0), Y(t.f(p0))], C.tinta, 1.6, CORTADA) + lin([a, Y(t.f(p0))], [X(p0), Y(t.f(p0))], C.tinta, 1.6, CORTADA) + quebrada(curva, C.tinta, 5) + (tan.every((v) => v[1] > -40 && v[1] < h + 40) ? lin(tan[0], tan[1], C.estimacion, 3) : "") + circ(X(p0), Y(t.f(p0)), 7, C.real, 'stroke="#fff" stroke-width="2"') + [0, 0.5, 1].map((v) => txt(X(v), H - 2, v, { a: v === 0 ? "start" : v === 1 ? "end" : "middle", t: 14 })).join(""), { arriba: [{ q: [a - 34, Math.max(6, Y(mg + 2.4 * sg))], t: "la montaña que sale" }, { q: [X(p0), Y(t.f(p0))], x: Math.max(X(p0) + 60, W * 0.62), t: "de cerca la curva es casi una recta" }] });
    s.pon(W, N.H, N.s);
    const sin = P.length - ok.length;
    nota.textContent = `Abajo, 3000 encuestas de ${n}. A la izquierda, lo mismo después de pasar por la curva. Método delta: ${fijo(dl, 4)}. En estas muestras: ${fijo(sg, 4)}. ${k === "logit" && sin ? `Además, ${sin} muestras dieron 0 o 100 %, que no tienen logit.` : k === "var" && Math.abs(p0 - 0.5) < 0.01 ? "La recta es plana y dice cero. No es correcto: todas las estimaciones caen hacia abajo." : Math.abs(dl / sg - 1) < 0.05 ? "Casi iguales." : "Con pocos casos, la curva se dobla dentro de la montaña y la recta no la aproxima bien."}`;
  };
  c.dibuja(pinta);
};

