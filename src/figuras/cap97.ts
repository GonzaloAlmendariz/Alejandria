import { num, suma, tCuantil } from "../comun/numeros";
import { C, casos, circ, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"';

const AGENCIAS = [88, 76, 60, 92, 72, 80, 56, 76, 96, 64, 80, 72];
/** Doce agencias, su promedio y la meta. */
export const casoSatisfaccion: Figura = (c) => {
  const s = svg(c.raiz, "Porcentaje de satisfechos en doce agencias, con el intervalo y la meta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m = mando(g, { rotulo: "Agencias visitadas", min: 4, max: 60, paso: 4, valor: 12, alMover: () => pinta() }), d = mando(g, { rotulo: "Diferencias entre agencias", min: 4, max: 16, paso: 0.1, valor: 12.3, formato: (v) => `${num(v, 1)} puntos`, alMover: () => pinta() });
  casos([m, d], [["El ejemplo", [12, 12.3]], ["40 agencias", [40, 12.3]], ["Agencias parecidas", [12, 5]]]);
  const pinta = () => {
    const k = m.valor(), de = d.valor(), e = (tCuantil(0.975, k - 1) * de) / Math.sqrt(k), W = s.ancho(), H = 196, X = (v: number) => 10 + ((Math.max(40, Math.min(100, v)) - 40) / 60) * (W - 20), a = 76 - e, b = 76 + e;
    const vistos = new Map<number, number>(), puntos = AGENCIAS.map((v) => { const y = vistos.get(v) ?? 0; vistos.set(v, y + 1); return circ(X(76 + ((v - 76) * de) / 12.3), 84 - 20 * y, 7, C.muestra, BORDE); }).join("");
    const N = conNotas(W, H, rec(0, 24, W, 78, C.poblacion) + puntos + rec(0, 112, W, 42, C.poblacion) + lin([X(a), 133], [X(b), 133], C.estimacion, 6) + [a, b].map((v) => lin([X(v), 122], [X(v), 144], C.estimacion, 4)).join("") + circ(X(76), 133, 8, C.estimacion, BORDE) + lin([X(80), 24], [X(80), 154], C.tinta, 3, CORTADA) + txt(X(80), 16, "meta, 80", { a: "middle", t: 14, w: 600 }) + [40, 60, 80, 100].map((v) => txt(X(v), 172, v, { a: v === 40 ? "start" : v === 100 ? "end" : "middle", t: 14 })).join("") + txt(0, 192, "arriba, agencias; en azul, el promedio y su margen", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `76 %, con un intervalo de ${num(a, 1)} a ${num(Math.min(100, b), 1)}. ${b >= 80 ? "La meta está dentro: no se sabe si falló." : "La meta queda fuera: no se cumplió."}`;
  };
  c.dibuja(pinta);
};

/** Lo que entra y lo que queda con cada precio. */
export const casoPrecio: Figura = (c) => {
  const P = [20, 25, 30, 35], Q = [0.6, 0.48, 0.36, 0.2], s = svg(c.raiz, "Ingreso y ganancia por visita con cuatro precios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Costo de cada venta", min: 0, max: 18, paso: 1, valor: 10, formato: (v) => `S/ ${v}`, alMover: () => pinta() });
  casos([m], [["El ejemplo", [10]], ["Sin costo", [0]], ["Costo alto", [18]]]);
  const pinta = () => {
    const co = m.valor(), W = s.ancho(), H = 262, k = W / 4, Y = (v: number) => 188 - (v / 13.5) * 172, gan = P.map((p, i) => (p - co) * Q[i]), top = Math.max(...gan), mej = P.filter((_, i) => top - gan[i] < 0.005);
    const N = conNotas(W, H, rec(0, 4, W, 185, C.poblacion) + P.map((p, i) => rec(k * (i + 0.16), Y(p * Q[i]), k * 0.68, 189 - Y(p * Q[i]), C.poblacion, filete) + rec(k * (i + 0.16), Y(gan[i]), k * 0.68, 189 - Y(gan[i]), top - gan[i] < 0.005 ? C.estimacion : C.muestra) + txt(k * (i + 0.5), gan[i] > 1.9 ? 180 : Y(gan[i]) - 7, num(gan[i], 1), { a: "middle", t: 15, w: 600, color: gan[i] > 1.9 ? "#fff" : C.tinta }) + txt(k * (i + 0.5), 208, `S/ ${p}`, { a: "middle", t: 15, w: 600 }) + txt(k * (i + 0.5), 228, `${num(100 * Q[i], 0)} %`, { a: "middle", t: 14 })).join("") + txt(0, 256, "alto total, ingreso; lleno, ganancia; abajo, compran", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con un costo de S/ ${co}, la ganancia por visita es mayor a ${mej.map((p) => `S/ ${p}`).join(" y a ")}. El ingreso no cambia con el costo.`;
  };
  c.dibuja(pinta);
};

/** Grupos de riesgo y lo que deja llamar a cada uno. */
export const casoAbandono: Figura = (c) => {
  const R = [5, 15, 30, 60], n = [500, 250, 150, 100], van = [26, 36, 46, 58], s = svg(c.raiz, "Lo que deja llamar a cada grupo de riesgo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mc = mando(g, { rotulo: "Costo de la llamada", min: 2, max: 20, paso: 1, valor: 10, formato: (v) => `S/ ${v}`, alMover: () => pinta() }), me = mando(g, { rotulo: "Convence a", min: 5, max: 40, paso: 5, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mc, me], [["El ejemplo", [10, 20]], ["Llamada barata", [2, 20]], ["Casi no convence", [10, 5]]]);
  const pinta = () => {
    const co = mc.valor(), ex = me.valor() / 100, corte = (100 * co) / (ex * 200), q = van.map((v, i) => ex * 200 * v - co * n[i]), si = R.map((r, i) => r >= corte - 1e-9 && q[i] > 0), W = s.ancho(), H = 222, x0 = 74, mx = Math.max(...q.map(Math.abs), 1500), X = (v: number) => x0 + (W - x0) * (0.5 + (v / mx) * 0.32);
    const miles = (v: number) => num(Math.round(v), 0).replace(/(\d)(\d{3})$/, (t, a, b) => (Math.abs(v) >= 10000 ? `${a}\u202f${b}` : t));
    const N = conNotas(W, H, R.map((r, i) => txt(0, 12 + 50 * i + 26, `${r} %`, { t: 15, w: 600 }) + rec(x0, 12 + 50 * i, W - x0, 42, C.poblacion) + rec(Math.min(X(0), X(q[i])), 18 + 50 * i, Math.abs(X(q[i]) - X(0)), 30, si[i] ? C.estimacion : C.muestra) + txt(q[i] < 0 ? X(q[i]) - 6 : X(q[i]) + 6, 38 + 50 * i, miles(q[i]), { a: q[i] < 0 ? "end" : "start", t: 14, w: 600 })).join("") + lin([X(0), 8], [X(0), 208], C.tinta, 2.5) + txt(0, 220, "riesgo del grupo y soles que quedan al llamarlo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = !si.some(Boolean) ? `Haría falta un riesgo mayor que ${num(corte, 0)} %. No conviene llamar a nadie.` : `Conviene llamar desde un riesgo de ${num(corte, 0)} %. En azul, los grupos que se llaman: quedan ${miles(suma(q.filter((_, i) => si[i])))} soles.`;
  };
  c.dibuja(pinta);
};
