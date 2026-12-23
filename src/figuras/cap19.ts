import { azar, fijo, normal, num } from "../comun/numeros";
import { propios as propiosDe } from "../comun/algebra";
import { anima, boton, C, circ, dice, el, elige, fila, filete, flecha, lin, mando, pol, quebrada, quieto, real, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { espacio3d, pun, type V3 } from "./espacio";
import { conNotas, encima } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', grados = (r: number) => Math.round((r * 180) / Math.PI);

/** Nube de dos confianzas, con una aguja y lo que la matriz le hace. */
export const propios: Figura = (c) => {
  let t = 20, k = 3, para = () => {};
  const r = azar(19), Z = [...Array(140)].map(() => [normal(r), normal(r)] as P2);
  const s = svg(c.raiz, "Nube de encuestados con una aguja azul y la flecha que sale de la matriz", "corta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = fila(c.raiz);
  const m = mando(g, { rotulo: "Dirección de la aguja", min: 0, max: 180, paso: 1, valor: t, formato: (v) => `${v}°`, alMover: (v) => { para(); t = v; pinta(); } });
  mando(g, { rotulo: "Covarianza", min: -4, max: 4, paso: 0.5, valor: k, formato: num, alMover: (v) => { k = v; pinta(); } });
  const va = (a: number) => { para(); const de = t; para = anima(700, (u) => { t = Math.round(de + (a - de) * u); m.pon(t); pinta(); }); };
  boton(f, "Ir a la mayor varianza", () => va(k < 0 ? 135 : 45), true); boton(f, "Ir a la menor", () => va(k < 0 ? 45 : 135));
  const pinta = () => {
    const W = s.ancho(), H = 390, h = 300, u = Math.min(W / 13, 29), O: P2 = [W / 2, 152], P = (x: number, y: number): P2 => [O[0] + x * u, O[1] - y * u], a = (t * Math.PI) / 180, v: P2 = [Math.cos(a), Math.sin(a)], S = (p: P2): P2 => [5 * p[0] + k * p[1], k * p[0] + 5 * p[1]], q = S(v), va = v[0] * q[0] + v[1] * q[1];
    // Puntos con covarianza S: raíz de S por normales estándar.
    const p1 = Math.sqrt(5 + k) / 2, p2 = Math.sqrt(5 - k) / 2, L = (x: number, y: number): P2 => [(p1 + p2) * x + (p1 - p2) * y, (p1 - p2) * x + (p1 + p2) * y];
    const ang = Math.atan2(q[1], q[0]), dif = Math.abs(((ang - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI), igual = dif < 0.012, X = (d: number) => 30 + (d / 180) * (W - 46), Y = (z: number) => H - 24 - (z / 9.5) * 62, var_ = (d: number) => 5 + k * Math.sin((2 * d * Math.PI) / 180);
    const N = conNotas(W, H, lin(P(-7, 0), P(7, 0), C.tinta, 1.2) + lin(P(0, -6), P(0, 6), C.tinta, 1.2) + Z.map((z) => circ(...P(...L(...z)), 4, C.muestra, 'opacity=".38"')).join("") + lin(P(-v[0] * 6, -v[1] * 6), P(v[0] * 6, v[1] * 6), C.estimacion, 2, CORTADA) + flecha(P(0, 0), P(q[0] * 0.6, q[1] * 0.6), igual ? C.real : C.tinta, 6) + flecha(P(0, 0), P(v[0] * 2.6, v[1] * 2.6), C.estimacion, 6) + txt(P(6.2, 0)[0], P(6.2, 0)[1] - 6, "Congreso", { a: "end", t: 14, halo: "var(--escena)" }) + txt(P(0, 0)[0] + 8, h - 18, "Poder Judicial", { t: 14, halo: "var(--escena)" }) + rec(0, h, W, H - h, "var(--escena)") + quebrada([...Array(61)].map((_, i) => [X(i * 3), Y(var_(i * 3))] as P2), C.tinta, 4) + lin([X(0), H - 24], [X(180), H - 24], C.tinta, 1.6) + circ(X(t), Y(va), 7, C.estimacion, 'stroke="#fff" stroke-width="2"') + [0, 45, 90, 135, 180].map((d) => txt(X(d), H - 6, `${d}°`, { a: d === 180 ? "end" : "middle", t: 14 })).join("") + txt(k < 0 ? X(0) : X(180), h + 16, "varianza en cada dirección", { t: 14, a: k < 0 ? "start" : "end" }), { arriba: igual ? [{ q: P(q[0] * 0.6, q[1] * 0.6), t: "sale en la misma recta: solo se estira" }] : [{ q: P(v[0] * 2.6, v[1] * 2.6), t: "azul: la dirección que eliges" }, { q: P(q[0] * 0.6, q[1] * 0.6), t: "negra: adónde la manda la matriz" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `A ${t}° la varianza es ${num(va)}. La matriz lleva la aguja a ${((grados(ang) % 360) + 360) % 360}°. ${igual ? (k === 0 ? "Sin covarianza no desvía ninguna flecha: todas las direcciones dan 5." : `Sale por la misma recta, estirada ${num(va)} veces: es una dirección propia.`) : "La desvió."}`;
  };
  c.dibuja(pinta);
};

/** Tres preguntas en una nube, y el plano que mejor la resume. */
export const componentes: Figura = (c) => {
  let ro = 0.5, m = 3, u = 0, para = () => {};
  const r = azar(7), Z = [...Array(110)].map(() => [normal(r), normal(r), normal(r)] as V3);
  elige(c.raiz, [[3, "Las tres"], [2, "Dos componentes"], [1, "Uno solo"]] as const, 3, (v) => { para(); const de = u; m = v; para = anima(quieto() ? 1 : 900, (t) => { u = de + ((v === 3 ? 0 : 1) - de) * t; pinta(); }) });
  const e = espacio3d(c, c.raiz, "Nube de hogares en tres preguntas, con sus componentes.", { vistas: [["Volver al inicio", { y: -0.6, p: 0.35 }], ["Desde la primera dirección", { y: 0.785, p: 0.61 }]], centro: [0, 0, 0], alcance: 3, H: 420 }), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Correlación entre las preguntas", min: 0, max: 0.9, paso: 0.1, valor: ro, formato: (v) => num(v, 1), alMover: (v) => { ro = v; pinta(); } });
  const pinta = () => {
    const S = [[1, ro, ro], [ro, 1, ro], [ro, ro, 1]], { l, v } = propiosDe(S), pt = Z.map((z) => { const w = l.map((x, j) => Math.sqrt(Math.max(0, x)) * z[j]); return [0, 1, 2].map((i) => w.reduce((a, x, j) => a + x * v[j][i], 0)) as unknown as V3; });
    e.pon(({ P: centro, g, W }) => {
      // La escena baja un poco para dejar sitio a las notas.
      const P = (v: readonly number[]): P2 => { const p = centro(v); return [p[0], p[1] + 34]; };
      let letras = "", s = ([[1, 0, 0], [0, 1, 0], [0, 0, 1]] as V3[]).map((a, i) => { const f = P(a.map((x) => x * 2.7)), q = P(a.map((x) => x * (i ? -2.85 : 2.95))); letras += txt(Math.max(40, Math.min(W - 40, q[0])), q[1] + 5, ["pregunta 1", "pregunta 2", "pregunta 3"][i], { a: "middle", t: 14, halo: "var(--escena)" }); return lin(P(a.map((x) => x * -2.6)), f, C.tinta, 1.6); }).join("");
      if (m === 2) s += pol([[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => P(v[0].map((x, i) => (x * a + v[1][i] * b) * 2.2))), "#fff", 'opacity=".5"');
      const som = pt.map((p) => { let q: number[] = [...p]; for (let j = m; j < 3; j++) { const k = pun(p, v[j]) * u; q = q.map((x, i) => x - k * v[j][i]); } return q; });
      s += pt.map((p, i) => (m < 3 ? lin(P(p), P(som[i]), C.tinta, 1, 'opacity=".5"') : "")).join("");
      s += som.map((q) => ({ q, z: g(q)[2] })).sort((a, b) => b.z - a.z).map(({ q }) => circ(...P(q), 4.6, C.muestra, 'stroke="#fff" stroke-width=".8"')).join("");
      for (let j = 0; j < Math.min(m, 3); j++) { const L = 1.9 * Math.sqrt(l[j]); s += j === 0 ? real(P(v[0].map((x) => -x * L)), P(v[0].map((x) => x * L)), 5) : lin(P(v[j].map((x) => -x * L)), P(v[j].map((x) => x * L)), C.estimacion, 4); }
      const pta = (j: number, z = 1): P2 => { const L = 1.9 * Math.sqrt(l[j]), a = P(v[j].map((x) => -x * L * z)), b = P(v[j].map((x) => x * L * z)); return a[1] < b[1] ? a : b; };
      return s + letras + encima(W, [{ q: pta(0), t: m === 1 ? "cada hogar cae en esta línea" : "por aquí la nube es más larga" }, m > 1 && { q: pta(1), t: m === 2 ? "la segunda, en ángulo recto" : "de costado queda poco que ver" }]);
    });
    const T = l.reduce((a, b) => a + b, 0), q = l.slice(0, m).reduce((a, b) => a + b, 0) / T;
    nota.textContent = `Valores propios: ${l.map((x) => num(x)).join(", ")}. ${m === 3 ? `La línea roja es la primera dirección: junta ${fijo((100 * l[0]) / T, 0)} % de la varianza.` : `${m === 2 ? "Los hogares cayeron en un plano" : "Cada hogar quedó en un solo número"} y se conserva ${fijo(100 * q, 0)} % de la varianza.`}${ro === 0 ? " Sin correlación, ninguna dirección es mejor: la dibujada es una entre muchas." : ""}`;
  };
  pinta();
};

/** Girar, estirar y girar de vuelta. */
export const espectral: Figura = (c) => {
  let k = 1, u = 3, para = () => {};
  const s = svg(c.raiz, "Un círculo que se convierte en elipse en tres pasos", "corta"), nota = dice(c.raiz), f = fila(c.raiz);
  const ir = (a: number) => { para(); const de = u, h = Math.abs(a - de); if (h < 0.01) return; para = anima(quieto() ? 1 : 700 * h, (t) => { u = de + (a - de) * t; pinta(); }); };
  boton(f, "Los tres pasos", () => { u = 0; ir(3); }, true); ["Gira", "Estira", "Gira de vuelta"].forEach((n, i) => boton(f, n, () => ir(i + 1))); boton(f, "Empezar de nuevo", () => ir(0));
  mando(c.raiz, { rotulo: "Covarianza", min: -1.5, max: 1.5, paso: 0.25, valor: k, formato: num, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 330, z = Math.min(W, 460) / 8.4, O: P2 = [W / 2, H / 2], a = Math.min(1, u), b = Math.max(0, Math.min(1, u - 1)), d = Math.max(0, u - 2), l1 = 1 + b * (2 + k - 1), l2 = 1 + b * (2 - k - 1), R = 1;
    const F = (x: number, y: number): P2 => { const x1 = x * Math.cos((-Math.PI / 4) * a) - y * Math.sin((-Math.PI / 4) * a), y1 = x * Math.sin((-Math.PI / 4) * a) + y * Math.cos((-Math.PI / 4) * a), x2 = x1 * l1, y2 = y1 * l2, q = (Math.PI / 4) * d; return [O[0] + (x2 * Math.cos(q) - y2 * Math.sin(q)) * z, O[1] - (x2 * Math.sin(q) + y2 * Math.cos(q)) * z]; }, i2 = Math.SQRT1_2;
    let cua = ""; for (let i = -12; i <= 12; i += 1) cua += lin([O[0] + i * z, 0], [O[0] + i * z, H], C.tinta, 1, 'opacity=".18"') + lin([0, O[1] + i * z], [W, O[1] + i * z], C.tinta, 1, 'opacity=".18"');
    const N = conNotas(W, H, cua + lin([0, O[1]], [W, O[1]], C.tinta, 1.4) + lin([O[0], 0], [O[0], H], C.tinta, 1.4) + pol([...Array(73)].map((_, i) => F(R * Math.cos((i * Math.PI) / 36), R * Math.sin((i * Math.PI) / 36))), "#fff", `opacity=".8" stroke="${C.tinta}" stroke-width="2.5"`) + flecha(O, F(i2, i2), C.real, 6) + flecha(O, F(-i2, i2), C.estimacion, 6), { arriba: u > 1.98 ? [{ q: F(i2, i2), t: `esta dirección se multiplica por ${num(2 + k)}` }, { q: F(-i2, i2), t: `y esta, por ${num(2 - k)}` }] : [{ q: F(i2, i2), t: u < 0.02 ? "las dos miden 1" : "giran juntas, en ángulo recto" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = u < 0.02 ? "Un círculo de radio 1. La flecha roja y la azul son las dos direcciones propias." : u <= 1.02 ? "Gira: las direcciones propias quedan sobre los ejes." : u <= 2.02 ? `Estira: ${num(2 + k)} veces a lo ancho y ${num(2 - k)} a lo alto. Nada más.` : `Gira de vuelta. El círculo quedó como lo deja la matriz con 2 en la diagonal y ${num(k)} afuera. Las flechas siguen en ángulo recto.`;
  };
  c.dibuja(pinta);
};

/** Cómo se reparte la chi cuadrado cuando cada dirección tiembla distinto. */
export const raoDentro: Figura = (c) => {
  let a = 2.35, b = 1.1, cor = false;
  elige(c.raiz, [["no", "Sin corregir"], ["si", "Entre el promedio"]], "no", (v) => { cor = v === "si"; pinta(); });
  const s = svg(c.raiz, "Montaña de valores de chi cuadrado sin relación en la población, con el corte de 5.99"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(1984), Z = [...Array(20000)].map(() => [normal(r) ** 2, normal(r) ** 2]);
  const f2 = (v: number) => fijo(v, 2);
  mando(g, { rotulo: "Efecto de diseño 1", min: 0.5, max: 5, paso: 0.05, valor: a, formato: f2, alMover: (v) => { a = v; pinta(); } });
  mando(g, { rotulo: "Efecto de diseño 2", min: 0.5, max: 5, paso: 0.05, valor: b, formato: f2, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const q = cor ? (a + b) / 2 : 1, X = Z.map(([x, y]) => (a * x + b * y) / q), n = 40, B = Array(n + 1).fill(0), W = s.ancho(), H = 300, base = H - 42, w = W / n, fuera = X.filter((x) => x > 5.991).length / X.length, x5 = (5.991 / 20) * W;
    X.forEach((x) => B[Math.min(n, Math.floor((x / 20) * n))]++);
    const k = (base - 24) / 4600, teo = [...Array(81)].map((_, i) => { const x = (i / 80) * 20; return [(x / 20) * W, base - 20000 * 0.5 * Math.exp(-x / 2) * 0.5 * k] as P2; }).filter((p) => p[1] > 6);
    const b2 = 9.25, alt = base - Math.min(base - 4, B[18] * k), N = conNotas(W, H, B.slice(0, n).map((v, i) => rec(i * w + 0.5, base - Math.min(base - 4, v * k), w - 1, Math.min(base - 4, v * k), (i + 0.5) * 0.5 > 5.991 ? C.estimacion : C.muestra)).join("") + quebrada(teo, "#fff", 4) + lin([x5, 20], [x5, base], C.tinta, 2.5, CORTADA) + txt(x5 + 8, 32, "corte de siempre: 5.99", { t: 14 }) + lin([0, base], [W, base], C.tinta, 2) + [0, 5, 10, 15, 20].map((v) => txt((v / 20) * W, base + 20, v, { a: v === 0 ? "start" : v === 20 ? "end" : "middle", t: 14 })).join(""), { arriba: [{ q: teo[Math.min(teo.length - 1, 3)], x: 90, t: "blanca: lo que la prueba supone" }, { q: [(b2 / 20) * W, alt], x: W - 70, curva: -0.3, t: "azul: falsas alarmas" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Sin ninguna relación real, ${fijo(100 * fuera, 1)} de cada 100 encuestas pasan el corte. Deberían ser 5. La línea blanca es lo que la prueba supone. ${cor ? (Math.abs(a - b) < 0.3 ? "Con efectos parecidos, dividir entre el promedio lo corrige." : "Al dividir entre el promedio casi se corrige: queda la diferencia de forma.") : `El promedio de los efectos es ${f2((a + b) / 2)}.`}`;
  };
  c.dibuja(pinta);
};

/** Un faro de puntos, rehecho capa por capa. */
export const svd: Figura = (c) => {
  const N = 28, img = [...Array(N)].map((_, i) => [...Array(N)].map((_, j) => {
    const x = (j - 13.5) / 14, y = i / N, a = 0.17 + y * 0.12;
    if (y > 0.9) return 0.15; if (y > 0.3 && Math.abs(x) < a) return Math.floor((y - 0.3) * 10) % 2 ? 0.95 : 0.1;
    if (y > 0.16 && y <= 0.3 && Math.abs(x) < 0.17) return 1; if (y > 0.06 && y <= 0.16 && Math.abs(x) < 0.2 * ((y - 0.03) / 0.13)) return 0.05;
    if (y > 0.16 && y < 0.3 && Math.abs(x) > 0.2 && Math.abs(y - 0.23) < 0.02 + Math.abs(x) * 0.09) return 0.9; return 0.45 + y * 0.12;
  }));
  const T = img[0].map((_, i) => img[0].map((_, j) => img.reduce((s, f) => s + f[i] * f[j], 0))), { l, v } = propiosDe(T), d = l.map((x) => Math.sqrt(Math.max(0, x))), pes = img.map((f) => v.map((w) => pun(f, w))), tot = l.reduce((a, b) => a + Math.max(0, b), 0);
  let k = 2;
  /** Las 784 casillas como una sola imagen, a 20 puntos por casilla para que los bordes queden nítidos. */
  const foto = (X: number[][]) => { const e = document.createElement("canvas"), t = e.getContext("2d")!; e.width = e.height = N * 20; X.forEach((f, i) => f.forEach((a, j) => { const g = Math.round(255 * Math.max(0, Math.min(1, a))); t.fillStyle = `rgb(${g},${g},${g})`; t.fillRect(j * 20, i * 20, 20, 20); })); return e.toDataURL(); };
  const original = foto(img), fotos = recuerda<string>();
  const s = svg(c.raiz, "Un faro hecho de 784 casillas, rehecho con unas pocas capas, y el peso de cada capa"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Capas que guardas", min: 1, max: 14, paso: 1, valor: k, alMover: (n) => { k = n; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = Math.min((W - 16) / 2, 250), cas = (foto: string, x0: number) => `<image href="${foto}" x="${x0}" y="0" width="${z}" height="${z}"/>`;
    const rehecho = fotos(String(k), () => foto(pes.map((p) => img[0].map((_, j) => { let t = 0; for (let m = 0; m < k; m++) t += p[m] * v[m][j]; return t; })))), H = z + 118, w = Math.min(2 * z + 16, W) / 14, base = z + 100;
    const D = conNotas(W, H, cas(original, 0) + cas(rehecho, z + 16) + txt(0, z + 20, "original", { t: 14 }) + txt(z + 16, z + 20, `con ${k} ${k === 1 ? "capa" : "capas"}`, { t: 14 }) + d.slice(0, 14).map((x, i) => rec(i * w + 2, base - Math.max(1.5, (x / d[0]) * 66), w - 4, Math.max(1.5, (x / d[0]) * 66), i < k ? C.estimacion : "#fff", i < k ? "" : filete)).join("") + lin([0, base], [14 * w, base], C.tinta, 2), { arriba: [{ q: [z / 2, 0], t: "el faro completo" }, { q: [z * 1.5 + 16, 0], t: k === 1 ? "una sola capa: puras rayas" : k < 5 ? "ya se reconoce con pocas capas" : "casi no se nota lo que falta" }], abajo: [{ q: [(k / 2) * w, base], t: "las capas que guardas" }, k < 13 && { q: [((k + 14) / 2) * w, base], t: "las que botas pesan poco" }] });
    s.pon(W, D.H, D.s);
    nota.textContent = `Guardas ${k * (2 * N + 1)} números en vez de 784, y conservas ${fijo((100 * l.slice(0, k).reduce((a, b) => a + b, 0)) / tot, 1)} % de la suma de cuadrados. Las barras son los valores singulares: los primeros concentran casi toda la suma.`;
  };
  c.dibuja(pinta);
};
