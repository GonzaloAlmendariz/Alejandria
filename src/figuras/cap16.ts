import { azar, fijo, media, normal, num, S2, suma, Sxy } from "../comun/numeros";
import { anima, apunta, arrastra, boton, C, circ, dice, el, elige, FIGURA, fila, filete, flecha, lin, mando, montana, NOMBRE, pol, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { AZUL, det, ejes, espacio3d, hoja, largo, menos, pun, ROJO, type Camara, type Matriz, type V3 } from "./espacio";
import { apuntaClaro } from "./cap15";

const halo = { halo: "var(--escena)" }, UNO: V3 = [1, 1, 1], PER = [1, 2, 3];
const mas = (a: readonly number[], b: readonly number[], k = 1) => a.map((v, i) => v + k * b[i]);
const por = (a: readonly number[], k: number) => a.map((v) => v * k);
/** Cuadradito de ángulo recto en el punto o, entre las direcciones a y b. */
const recto = (P: (v: readonly number[]) => P2, o: readonly number[], a: readonly number[], b: readonly number[], t: number) => { const u = por(a, t / (largo(a) || 1)), v = por(b, t / (largo(b) || 1)); return largo(b) < 1e-6 ? "" : pol([o, mas(o, u), mas(mas(o, u), v), mas(o, v)].map(P), "none", `stroke="${C.tinta}" stroke-width="2"`); };

/** Un ángulo entre dos flechas y la nube que le corresponde. */
export const punto: Figura = (c) => {
  let g = 60;
  const r = azar(16), n = 70, cen = (v: number[]) => { const m = media(v); return v.map((x) => x - m); }, a0 = cen([...Array(n)].map(() => normal(r))), ea = por(a0, 1 / largo(a0)), b0 = cen([...Array(n)].map(() => normal(r))), b1 = mas(b0, ea, -pun(b0, ea)), eb = por(b1, 1 / largo(b1));
  const s = svg(c.raiz, "Dos flechas con un ángulo y la nube de puntos con esa correlación"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Ángulo entre las dos flechas", min: 0, max: 180, paso: 5, valor: g, formato: (v) => `${v}°`, alMover: (v) => { g = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), w = (W - 24) / 2, H = Math.min(260, w + 40), t = (g * Math.PI) / 180, k = Math.cos(t), R = Math.min(w * 0.44, H * 0.66 - 32), O: P2 = [w * 0.5, H * 0.66], X: P2 = [O[0] + R, O[1]], Y: P2 = [O[0] + R * k, O[1] - R * Math.sin(t)], y = ea.map((v, i) => v * k + eb[i] * Math.sin(t)), e = Math.min(w / 2 - 8, H / 2 - 4) / 0.42, cx = w + 24 + w / 2, cy = H / 2, q = 24;
    s.pon(W, H, `<path d="M${O[0] + q * 1.4},${O[1]} A${q * 1.4},${q * 1.4} 0 0 0 ${O[0] + q * 1.4 * k},${O[1] - q * 1.4 * Math.sin(t)}" fill="none" stroke="${C.tinta}" stroke-width="2"/>` + lin([O[0], O[1] + 11], [Y[0], O[1] + 11], AZUL, 8) + lin(Y, [Y[0], O[1]], C.tinta, 1.6, 'stroke-dasharray="3 6"') + flecha(O, X, C.muestra, 7) + flecha(O, Y, AZUL, 7) + txt(X[0], X[1] - 12, "x", { a: "end", t: 20, w: 600, lectura: true }) + txt(Math.max(12, Math.min(w - 8, Y[0] + 14 * k)), Y[1] - 12, "y", { a: "middle", t: 20, w: 600, lectura: true, color: AZUL }) +
      lin([w + 24, cy], [W, cy], C.tinta, 1.2, 'opacity=".5"') + lin([cx, 6], [cx, H - 6], C.tinta, 1.2, 'opacity=".5"') + ea.map((v, i) => circ(cx + v * e, cy - y[i] * e, 4.5, C.muestra)).join("") +
      (Math.abs(k) > 0.1 ? apunta([O[0], H - 6], [O[0] + (R * k) / 2, O[1] + 20], [W < 560 ? "la sombra" : "la sombra de y sobre x"], { debajo: true }) : "") + (W >= 560 && g > 44 && g < 136 ? apunta([w, 18], [O[0] + q * 1.7 * Math.cos(t / 2), O[1] - q * 1.7 * Math.sin(t / 2)], ["el ángulo"], { a: "end" }) : ""));
    nota.textContent = `El coseno de ${g} grados es ${fijo(Math.abs(k) < 1e-9 ? 0 : k, 2)}. A la derecha, 70 personas con esa misma correlación entre x e y. La barra azul es la sombra de y sobre x: ${g < 90 ? "apunta al mismo lado." : g === 90 ? "no hay sombra, y la nube no se inclina." : "apunta al lado contrario."}`;
  };
  c.dibuja(pinta);
};

/** Pitágoras se cumple solo con ángulo recto. */
export const perpendicular: Figura = (c) => {
  const X = [3, 1], Y = [1, 2];
  let u = 40, O: P2 = [0, 0];
  const s = svg(c.raiz, "Dos flechas que se arrastran y el triángulo que forman", "corta"), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Ponerlas en ángulo recto", () => { Y[0] = -X[1]; Y[1] = X[0]; pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), H = 320; u = Math.min(W / 9, 48); O = [W * 0.42, H * 0.72];
    const E = (v: readonly number[]): P2 => [O[0] + v[0] * u, O[1] - v[1] * u], z = mas(X, Y), p = pun(X, Y), a = pun(X, X), b = pun(Y, Y), n = Math.ceil(W / u);
    let g = ""; for (let i = -n; i <= n; i++) g += lin(E([i, -n]), E([i, n]), C.tinta, 1, 'opacity=".2"') + lin(E([-n, i]), E([n, i]), C.tinta, 1, 'opacity=".2"');
    s.pon(W, H, g + pol([E([0, 0]), E(X), E(z)], "#fff", 'opacity=".45"') + (p === 0 && a && b ? recto(E, X, por(X, -1), Y, 0.4) : "") + flecha(E(X), E(z), AZUL, 4) + flecha(E([0, 0]), E(z), C.tinta, 5) + flecha(E([0, 0]), E(X), ROJO, 7) + flecha(E([0, 0]), E(Y), AZUL, 7) + [X, Y].map((v, j) => `<circle cx="${E(v)[0]}" cy="${E(v)[1]}" r="26" fill="transparent" tabindex="0" role="button" data-asa="${j}" style="cursor:grab;touch-action:none" aria-label="Punta de la flecha ${j ? "azul" : "roja"}"/>`).join("") +
      (largo(z) > 1 ? apuntaClaro([10, 24], [E(por(z, 0.5))[0] - 6, E(por(z, 0.5))[1] - 6], ["la suma"], { a: "start" }) : "") + (a && b ? apuntaClaro([W - 10, H - 14], [E(X)[0] + 6, E(X)[1] + 14], [p === 0 ? "ángulo recto" : W < 560 ? "no es recto" : "este ángulo no es recto"], { a: "end", debajo: true }) : ""));
    nota.textContent = `(${X.join(", ")}) por (${Y.join(", ")}): ${num(X[0] * Y[0])} + ${num(X[1] * Y[1])} = ${num(p)}. Los cuadrados de los lados suman ${a} + ${b} = ${a + b}, y el de la suma es ${pun(z, z)}. ${p === 0 ? "Coinciden: es un ángulo recto." : `La diferencia, ${num(2 * p)}, es dos veces el producto.`}`;
  };
  const r = (v: number) => Math.max(-3, Math.min(3, Math.round(v)));
  arrastra(s.s, (j, p) => { const v = j ? Y : X; v[0] = r((p[0] - O[0]) / u); v[1] = r((O[1] - p[1]) / u); pinta(); }, (j, dx, dy) => { const v = j ? Y : X; v[0] = r(v[0] + dx); v[1] = r(v[1] + dy); pinta(); });
  c.dibuja(pinta);
};

/** La recta y la soga: la misma regresión en dos vistas. */
const E1 = por(UNO, 1 / Math.sqrt(3)), E2 = [-Math.SQRT1_2, 0, Math.SQRT1_2], EN = por([1, -2, 1], 1 / Math.sqrt(6));
/** Coordenadas con el plano de las rectas como piso y el promedio en el centro. */
const piso = (v: readonly number[]): V3 => [pun(v, E2), pun(menos(v, [8, 8, 8]), E1), pun(v, EN)];
const CANTO: Camara = { y: 0, p: 0.03 }, LIBRE: Camara = { y: -0.5, p: 0.5 };
export const proyeccion: Figura = (c) => {
  const y = [6, 6, 12];
  let a = 6, b = 1, para = () => {};
  const p2 = svg(c.raiz, "Tres hogares, una recta y sus tres errores"), v3 = espacio3d(c, c.raiz, "El gasto real, el plano de las rectas posibles y la distancia entre ambos.", { vistas: [[NOMBRE.vista, LIBRE], ["Ver de canto", CANTO]], centro: [1.6, 0, 0], alcance: 6, H: 320 }), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "a, inicio de la recta", min: -4, max: 14, paso: 0.5, valor: a, formato: num, alMover: (v) => { para(); a = v; pinta(); } }), mb = mando(g, { rotulo: "b, pendiente", min: -1, max: 7, paso: 0.5, valor: b, formato: num, alMover: (v) => { para(); b = v; pinta(); } });
  boton(fila(c.raiz), "Llevar la distancia a su mínimo", () => { const A = a, B = b; para(); para = anima(FIGURA, (t) => { a = A + (2 - A) * t; b = B + (3 - B) * t; ma.pon(Math.round(a * 2) / 2); mb.pon(Math.round(b * 2) / 2); pinta(); }); }, true);
  const pinta = () => {
    const f = PER.map((x) => a + b * x), e = menos(y, f), q = pun(e, e), W = p2.ancho(), H = 200, X = (v: number) => 30 + ((v - 0.5) / 3) * (W - 60), Y = (v: number) => H - 26 - (Math.max(-1, Math.min(15, v)) / 15) * (H - 36);
    p2.pon(W, H, lin([X(0.5), Y(0)], [X(3.5), Y(0)], C.tinta, 1.6) + [1, 2, 3].map((v) => txt(X(v), H - 6, `${v} ${v === 1 ? "persona" : "personas"}`, { a: "middle", t: 14 })).join("") + lin([X(0.5), Y(a + b * 0.5)], [X(3.5), Y(a + b * 3.5)], AZUL, 4) + y.map((v, i) => lin([X(i + 1), Y(v)], [X(i + 1), Y(f[i])], C.tinta, 3) + circ(X(i + 1), Y(v), 8, C.muestra) + circ(X(i + 1), Y(f[i]), 5, AZUL)).join("") + (Math.abs(e[2]) > 0.4 && Math.abs(f[2] - 7) < 8 ? apunta([X(0.5) + 6, 18], [X(3) - 7, Y((y[2] + f[2]) / 2)], ["un error"], { a: "start", curva: -0.07 }) : ""));
    v3.pon((V) => {
      const P = (v: readonly number[]) => V.P(piso(v)), M: V3 = [8, 8, 8], pl = [[-4, -4], [7, -4], [7, 4], [-4, 4]].map(([x, z]) => V.P([x, z, 0])), best = q < 6.001, fi = menos(f, M), lejos = Math.max(...fi.map(Math.abs)) > 9;
      return pol(pl, "#fff", `opacity=".6" stroke="${C.tinta}" stroke-width="1.5"`) + [-4, -2, 0, 2, 4, 6].map((x) => lin(V.P([x, -4, 0]), V.P([x, 4, 0]), C.tinta, 1, 'opacity=".25"')).join("") + [-4, -2, 0, 2, 4].map((z) => lin(V.P([-4, z, 0]), V.P([7, z, 0]), C.tinta, 1, 'opacity=".25"')).join("") + flecha(P(M), P(y), C.muestra, 6) + (lejos ? "" : lin(P(f), P(y), C.tinta, 3, 'stroke-dasharray="7 5"') + flecha(P(M), P(f), AZUL, 6) + (best ? recto(P, f, menos(M, f), e, 0.7) : "")) + circ(...P(M), 5, C.tinta) + txt(P(y)[0] + 8, P(y)[1] - 10, "gasto real", { w: 600, ...halo }) + (lejos ? "" : txt(P(f)[0] + 10, P(f)[1] + 20, "recta", { w: 600, color: AZUL, halo: "#fff" }) + (largo(e) > 1 ? apunta([V.W - 6, 20], [(P(f)[0] + P(y)[0]) / 2 + 8, (P(f)[1] + P(y)[1]) / 2], ["la distancia"], { a: "end" }) : "")) + apunta([6, V.H - 6], V.P([-3, -3, 0]), [V.W < 560 ? "todas las rectas" : "el plano: todas las rectas posibles"], { a: "start", debajo: true });
    }, { alcance: W < 560 ? 7 : 6 });
    nota.textContent = `Errores ${e.map((v) => fijo(v, 1).replace(/\.0$/, "")).join(", ")}. La distancia al cuadrado mide ${fijo(q, 1).replace(/\.0$/, "")}. ${q < 6.001 ? "No se puede acortar más: queda en ángulo recto con el plano. El R² es 18/24 = 0.75." : "El plano son todas las rectas posibles, vistas desde el promedio. La distancia va de la recta elegida al gasto real."}`;
  };
  c.dibuja(pinta);
};

/** Tres columnas que caben, o no, en un plano. */
export const rango: Figura = (c) => {
  const T = { sur: [0, 0, 1], cel: [0, 1, 1], casi: [0, 0.12, 1] };
  let k: keyof typeof T = "sur", t = 0;
  elige(c.raiz, [["sur", "Sur"], ["cel", "Tiene celular"], ["casi", "Casi sur"]] as const, k, (v) => { k = v; pinta(); }, "Tercera columna");
  const e = espacio3d(c, c.raiz, "Tres columnas como flechas y el plano que forman.", { vistas: [[NOMBRE.vista, { y: 1.7, p: 0.4 }], ["Ver de canto", { y: 0.785, p: 0 }]], centro: [0.5, 0.5, 0.5], alcance: 1.25, H: 300 }), nota = dice(c.raiz), g = el("div", "", "", c.raiz);
  mando(g, { rotulo: "Coeficiente de la tercera columna", min: 0, max: 20, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const N: V3 = [1, 1, 0], z = T[k], d = det([UNO, N, z] as unknown as Matriz);
    g.hidden = k !== "sur";
    e.pon((V) => {
      const { P } = V, O = [0, 0, 0], fl = (v: readonly number[], n: string, col: string) => flecha(P(O), P(v), col, 6) + txt(P(v)[0] + (P(v)[0] < V.W / 2 ? -8 : 8), P(v)[1] + (P(v)[1] > V.H / 2 ? 20 : -8), n, { a: P(v)[0] < V.W / 2 ? "end" : "start", w: 600, ...halo }), q = Math.SQRT1_2, plano = [[-0.35, -0.3], [1.75, -0.3], [1.75, 1.35], [-0.35, 1.35]].map(([a, b]) => P([a * q, a * q, b])), cub = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => mas(mas(por(UNO, i & 1), N, (i >> 1) & 1), z, (i >> 2) & 1));
      let s = ejes(V, 1.35, ["1", "2", "3"]);
      if (Math.abs(d) < 0.5) s += pol(plano, "#fff", `opacity="${d === 0 ? 0.6 : 0.4}" stroke="${C.tinta}" stroke-width="1.5"`);
      else for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) s += lin(P(cub[i]), P(cub[i | b]), C.tinta, 1.6, 'stroke-dasharray="4 5"');
      return s + fl(UNO, "constante", C.tinta) + fl(N, "norte", ROJO) + fl(z, k === "sur" ? "sur" : k === "cel" ? "celular" : "casi sur", AZUL) + (Math.abs(d) < 0.5 ? apunta([6, 20], (([a, b]: P2): P2 => [Math.max(a, 14) + 6, b + 12])(plano.slice().sort((a, b) => a[0] + a[1] - b[0] - b[1])[0]), [k === "sur" ? "las tres caben aquí" : "casi caben"], { a: "start", curva: 0.08 }) : apunta([V.W - 6, 20], P(mas(UNO, z, 0.2)), ["abren un volumen"], { a: "end", curva: 0.02 }));
    });
    nota.textContent = k === "sur" ? `Rango 2: las tres caben en un plano. Constante ${20 - t}, norte ${num(-8 + t)}, sur ${t}: la predicción es 12, 12 y 20. Al mover la regla cambian los coeficientes y la predicción sigue igual.` : k === "cel" ? "Rango 3: ninguna se arma con las otras. Las tres flechas abren un volumen, y hay una sola combinación de coeficientes." : "Rango 3, por muy poco. Casi están en el mismo plano. R no da ningún aviso, pero los coeficientes varían mucho con cualquier cambio en los datos.";
  };
  pinta();
};

/** Corregir pesos: tres totales y tres incógnitas. */
export const sistemas: Figura = (c) => {
  let x = [0, 0, 0], para = () => {};
  const n = [[30, 10], [40, 20]], s = svg(c.raiz, "Pesos de cuatro grupos y los tres totales que deben cumplirse"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), R = ["Para todos, g", "Extra si es mujer, m", "Extra si es joven, j"], m = R.map((t, i) => mando(g, { rotulo: t, min: -8, max: 8, paso: 1, valor: 0, formato: num, alMover: (v) => { para(); x[i] = v; pinta(); } })), f = fila(c.raiz);
  boton(f, "Resolver", () => { const de = [...x], a = [0, -3, 6]; para(); para = anima(FIGURA, (t) => { x = de.map((v, i) => v + (a[i] - v) * t); m.forEach((q, i) => q.pon(Math.round(x[i]))); pinta(); }); }, true);
  const pinta = () => {
    const W = s.ancho(), H = 366, p = [0, 1].map((i) => [0, 1].map((j) => 9 + x[0] + i * x[1] + j * x[2])), T: [string, number, number][] = [["Población", suma(p.flatMap((f, i) => f.map((v, j) => v * n[i][j]))), 900], ["Mujeres", p[1][0] * 40 + p[1][1] * 20, 480], ["Jóvenes", p[0][1] * 10 + p[1][1] * 20, 390]], cw = (W - 86) / 2, B = (v: number) => Math.max(0, Math.min(W, (v / 1100) * W));
    let h = ["Mayores", "Jóvenes"].map((t, j) => txt(86 + cw * j + cw / 2, 14, t, { a: "middle" })).join("");
    [0, 1].forEach((i) => { h += txt(0, 58 + i * 64, i ? "Mujeres" : "Hombres"); [0, 1].forEach((j) => { h += rec(86 + cw * j + 2, 24 + i * 64, cw - 4, 58, p[i][j] < 0 ? "#f4d3cc" : "#fff") + txt(86 + cw * j + cw / 2, 50 + i * 64, fijo(p[i][j], 1).replace(/\.0$/, ""), { a: "middle", t: 22, w: 600, lectura: true }) + txt(86 + cw * j + cw / 2, 73 + i * 64, `${n[i][j]} entrevistas`, { a: "middle", t: 14 }); }); });
    T.forEach(([t, v, d], i) => { const y = 176 + i * 48; h += txt(0, y, `${t}: ${Math.round(v)} de ${d}`, { w: 500 }) + rec(0, y + 8, W, 14, "rgba(255,255,255,.4)") + rec(0, y + 8, B(v), 14, AZUL) + real([B(d), y + 3], [B(d), y + 27], 4); });
    h += apunta([0, H - 6], [Math.max(8, B(T[2][1]) * 0.3), 300], [W < 560 ? "la muestra" : "lo que suma la muestra"], { a: "start", debajo: true }) + apunta([W - 2, H - 6], [B(390) + 5, 304], [W < 560 ? "el censo" : "lo que dice el censo"], { a: "end", debajo: true });
    s.pon(W, H, h);
    const ok = T.filter(([, v, d]) => Math.abs(v - d) < 0.5).length;
    nota.textContent = ok === 3 ? "Se cumplen los tres totales, y no hay otros tres números que lo logren." : `Se cumplen ${ok} de 3. Al mover una regla se mueven varios totales a la vez: por eso hay que resolverlos juntos.`;
  };
  c.dibuja(pinta);
};

/** Mover una hoja y devolverla, cada vez más aplastada. */
export const inversa: Figura = (c) => {
  let r = 0.5;
  const s = svg(c.raiz, "Una hoja que casi se aplana y la matriz que la devuelve"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Parecido entre las dos columnas, r", min: 0, max: 0.95, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), w = (W - 12) / 2, H = 316, h = 242, k = 1 / (1 - r * r), M: Matriz = [[1, r], [r, 1]], I: Matriz = [[k, -r * k], [-r * k, k]], u = Math.min(w / 4.4, 58), lado = (N: Matriz, x: number, t: string) => `<svg x="${x}" y="28" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${hoja(N, w, h, { u, area: true, faro: true, origen: [w * 0.4, 148] }).s}</svg>` + txt(x, 16, t, { w: 600, t: 14 });
    s.pon(W, H, lado(M, 0, "La matriz") + lado(I, w + 12, "Su inversa") + apunta([w / 2, H - 4], [w * 0.5, h + 33], [W < 560 ? "aplana" : "aplana el cuadrito"], { debajo: true }) + apunta([w * 1.5 + 12, H - 4], [w * 1.5 + 12, h + 33], [W < 560 ? "lo devuelve" : "lo devuelve a su lugar"], { debajo: true }));
    nota.textContent = `La hoja se encoge a ${fijo(1 - r * r, 2)} de su área. Para volver hay que multiplicarla por ${fijo(k, 2)}. Ese número es el VIF: la varianza de cada coeficiente crece ${fijo(k, 2)} veces, y su error, ${fijo(Math.sqrt(k), 2)}.${r > 0.85 ? " Las dos columnas tienen casi la misma información." : ""}`;
  };
  c.dibuja(pinta);
};

/** Caminar dentro de un cubo sin que cambie el total. */
export const nucleo: Figura = (c) => {
  const DOS = [2 / 3, 2 / 3, 2 / 3], D: Record<string, number[]> = { a: [1, -1, 0], b: [0, 1, -1], c: [1, 1, 1] }, r = azar(161);
  let p = [...DOS], cam = [p], para = () => {};
  const cuenta = new Map<string, number>(), e = espacio3d(c, c.raiz, "Cubo cuyas esquinas son todas las muestras de tres hogares, con el plano de las que tienen dos.", { vistas: [[NOMBRE.vista, { y: 0.45, p: 0.35 }], ["Ver el corte de frente", { y: 3.927, p: 0.615 }]], centro: [0.5, 0.5, 0.5], alcance: 1.15, H: 310 }), nota = dice(c.raiz), f = fila(c.raiz);
  const pared = (u: number[], g: number) => Math.min(...u.map((v, i) => (Math.abs(v) < 1e-9 ? Infinity : g * v > 0 ? (1 - p[i]) / Math.abs(v) : p[i] / Math.abs(v)))), libre = (i: number) => p[i] > 1e-6 && p[i] < 1 - 1e-6;
  const anda = (u: number[]) => { const a = pared(u, 1), b = pared(u, -1); if (a + b < 1e-9) return; const k = r() < b / (a + b) ? a : -b, de = p, q = mas(p, u, k).map((v) => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v)); cam.push(q); para(); para = anima(FIGURA, (t) => { p = t === 1 ? q : mas(de, menos(q, de), t); pinta(); }); };
  const cero = () => { para(); p = [...DOS]; cam = [p]; pinta(); };
  boton(f, "Dar un paso", () => { p = cam[cam.length - 1]; const l = [0, 1, 2].filter(libre); if (l.length < 2) { cero(); return; } const u = [0, 0, 0]; if (l.length === 3) { const t = r() * Math.PI, m = mas(por([1, -1, 0], Math.cos(t) / Math.SQRT2), [1, 1, -2], Math.sin(t) / Math.sqrt(6)); m.forEach((v, i) => (u[i] = v)); } else { u[l[0]] = 1; u[l[1]] = -1; } anda(u); const q = cam[cam.length - 1]; if (q.every((v) => v === 0 || v === 1)) cuenta.set(q.join(""), (cuenta.get(q.join("")) ?? 0) + 1); }, true);
  boton(f, "Salir del corte", () => { p = cam[cam.length - 1]; if (suma(p) < 2.01 && [0, 1, 2].every(libre)) anda(D.c); else { cero(); anda(D.c); } });
  boton(f, "Volver al centro", cero);
  const pinta = () => {
    e.pon((V) => {
      const { P } = V, V8 = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1]);
      let s = "";
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) s += lin(P(V8[i]), P(V8[i | b]), C.tinta, 1.6);
      s += pol([[1, 1, 0], [1, 0, 1], [0, 1, 1]].map(P), "#fff", `opacity=".7" stroke="${C.tinta}" stroke-width="1.5"`);
      s += V8.map((v) => { const ok = suma(v) === 2, q = P(v), n = cuenta.get(v.join("")); return circ(...q, ok ? 10 : 6, ok ? AZUL : C.poblacion, filete) + (ok ? txt(Math.max(30, Math.min(V.W - 30, q[0])), q[1] + (q[1] > V.H / 2 ? 28 : -16), `${v.join(", ")}${n ? ` (${n})` : ""}`, { a: "middle", t: 14, ...halo }) : ""); }).join("");
      const K = [...cam.slice(0, -1), p];
      for (let i = 1; i < K.length; i++) s += lin(P(K[i - 1]), P(K[i]), C.tinta, 4);
      const m = P([0.55, 0.9, 0.55]);
      return s + circ(...P(p), 9, C.tinta, 'stroke="#fff" stroke-width="2.5"') + apunta([6, V.H - 6], m, ["aquí suman 2"], { a: "start", debajo: true }) + apunta([V.W - 6, V.H - 6], [P(p)[0] + 11, P(p)[1] + 8], ["estás aquí"], { a: "end", debajo: true });
    });
    const t = suma(p), fin = p.every((v) => v < 1e-6 || v > 1 - 1e-6), tot = suma([...cuenta.values()]);
    nota.textContent = `Estás en (${p.map((v) => fijo(v, 2).replace(/\.00$/, "")).join(", ")}). Suman ${fijo(t, 2).replace(/\.00$/, "")}. ${Math.abs(t - 2) > 0.005 ? "El punto salió del corte: esa dirección no está en el núcleo, y la muestra ya no tiene dos hogares." : fin ? `Es una muestra de dos hogares.${tot > 5 ? " Cada una sale más o menos un tercio de las veces." : " Da otro paso para empezar de nuevo."}` : "Cada paso sigue una dirección del núcleo: cambia todo menos la suma."}`;
  };
  pinta();
};

/** Varianza de una combinación de dos respuestas. */
export const varCombinacion: Figura = (c) => {
  let cov = 3, k = "dif";
  const T: Record<string, [string, number[]]> = { suma: ["Suma", [1, 1]], dif: ["Diferencia", [1, -1]], prom: ["Promedio", [0.5, 0.5]], uno: ["Solo la primera", [1, 0]] }, r = azar(26), n = 900, z1 = [...Array(n)].map(() => normal(r)), z2 = [...Array(n)].map(() => normal(r)), nor = (v: number[]) => { const m = media(v), d = Math.sqrt(S2(v)); return v.map((x) => (x - m) / d); }, A = nor(z1), B1 = nor(z2), q = Sxy(A, B1), B = nor(B1.map((v, i) => v - q * A[i]));
  elige(c.raiz, Object.entries(T).map(([v, t]) => [v, t[0]] as const), k, (v) => { k = v; pinta(); });
  const s = svg(c.raiz, "Nube de dos respuestas y distribución de su combinación"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Covarianza entre las dos", min: -4, max: 4, paso: 1, valor: cov, formato: num, alMover: (v) => { cov = v; pinta(); } });
  const pinta = () => {
    const rho = cov / 5, a = T[k][1], x = A.map((v) => v * Math.sqrt(5)), y = A.map((v, i) => (rho * v + Math.sqrt(1 - rho * rho) * B[i]) * Math.sqrt(5)), W = s.ancho(), w = Math.min(220, W * 0.42), H = 230, X = (v: number) => w / 2 + (v / 8) * (w / 2), Y = (v: number) => H / 2 - (v / 8) * (w / 2), V = 5 * (a[0] ** 2 + a[1] ** 2) + 2 * a[0] * a[1] * cov, z = x.map((v, i) => a[0] * v + a[1] * y[i]), g = W - w - 24, L = Math.hypot(...a), u = [a[0] / L, a[1] / L];
    s.pon(W, H + 40, x.slice(0, 260).map((v, i) => circ(X(v), Y(y[i]), 3, C.muestra, 'opacity=".7"')).join("") + flecha([X(-6.5 * u[0]), Y(-6.5 * u[1])], [X(6.5 * u[0]), Y(6.5 * u[1])], AZUL, 5) + `<g transform="translate(${w + 24} 0)">${montana(z.filter((v) => Math.abs(v) < 13), { w: g, h: H - 26, lo: -13, hi: 13, casillas: 26, minimo: 130 })}${lin([0, H - 52], [g, H - 52])}${[-10, 0, 10].map((v) => txt(g / 2 + (v / 13) * (g / 2), H - 30, String(v).replace("-", "−"), { a: "middle", t: 14 })).join("")}</g>` + apunta([4, H + 34], u[1] < 0 ? [X(6.5 * u[0]) - 3, Y(6.5 * u[1]) + 9] : [X(-6.5 * u[0]) + 2, Y(-6.5 * u[1]) + 9], [W < 560 ? "se mide por aquí" : "la combinación se mide en esta dirección"], { a: "start", debajo: true }) + apunta([W - 4, H + 34], [w + 24 + g * 0.62, H - 47], [W < 560 ? "ancho: varía más" : "más ancho, más varianza"], { a: "end", debajo: true }));
    nota.textContent = `Varianza de ${k === "uno" ? "la primera" : `la ${T[k][0].toLowerCase()}`.replace("la promedio", "el promedio")}: ${num(a[0] ** 2 * 5)} + ${num(a[1] ** 2 * 5)} ${a[0] * a[1] * cov < 0 ? "−" : "+"} ${num(Math.abs(2 * a[0] * a[1] * cov))} = ${num(V)}. ${cov === 0 ? "Sin covarianza, sumar y restar dan lo mismo." : k === "dif" ? (cov > 0 ? "Lo que comparten se cancela al restar." : "Se mueven al revés, y restar suma sus errores.") : k === "suma" ? (cov > 0 ? "Suben juntas, y la suma se dispersa más." : "Se compensan, y la suma se dispersa menos.") : ""}`;
  };
  c.dibuja(pinta);
};

/** La luz a plomo: el piso es el plano de las columnas. */
export const regresionSombra: Figura = (c) => {
  const y = [6, 6, 12];
  let cual = 2, antes = [...y];
  const e = espacio3d(c, c.raiz, "El gasto, su sombra sobre el piso de las rectas posibles y la altura que falta.", { vistas: [[NOMBRE.vista, { y: 0.5, p: 0.45 }], ["De frente", { y: 0, p: 0.04 }]], centro: [0.4, 0.6, 0], alcance: 8.4, H: 380 }), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(g, [[0, "Hogar de 1"], [1, "Hogar de 2"], [2, "Hogar de 3"]], cual, (v) => { cual = v; antes = [...y]; m.pon(y[v]); m.rotulo(`Gasto del hogar de ${v + 1}`); pinta(); });
  const m = mando(g, { rotulo: "Gasto del hogar de 3", min: 0, max: 16, paso: 1, valor: y[2], alMover: (v) => { y[cual] = v; pinta(); } });
  const aj = (v: number[]) => { const b = (v[2] - v[0]) / 2, a = media(v) - 2 * b; return { a, b, f: PER.map((x) => a + b * x) }; };
  const pinta = () => {
    const { a, b, f } = aj(y), er = menos(y, f), d = y[cual] - antes[cual], h = [5 / 6, 1 / 3, 5 / 6][cual];
    e.pon(({ P, W, H }) => {
      const Y = piso(y), S: V3 = [Y[0], Y[1], 0], O = [0, 0, 0], bajo = P(Y)[0] > W - 150 && P(Y)[1] < 50; // si "gasto" llega a la esquina de arriba, la nota va abajo
      let s = pol([[-7, -7, 0], [9, -7, 0], [9, 8, 0], [-7, 8, 0]].map(P), "#fff", 'opacity=".55"');
      for (let i = -7; i <= 9; i += 2) s += lin(P([i, -7, 0]), P([i, 8, 0]), C.tinta, 1, 'opacity=".25"');
      for (let i = -7; i <= 8; i += 3) s += lin(P([-7, i, 0]), P([9, i, 0]), C.tinta, 1, 'opacity=".25"');
      for (const [dx, dy] of [[-1.2, 0], [1.2, 0], [0, 0]]) s += lin(P([Y[0] + dx, Y[1] + dy, 6.2]), P([Y[0] + dx, Y[1] + dy, Math.max(Y[2], 0) + 0.4]), "#fff", 2, 'stroke-dasharray="3 5"');
      return s + flecha(P(O), P(S), AZUL, 6) + (Math.abs(Y[2]) > 0.05 ? lin(P(S), P(Y), C.tinta, 3, 'stroke-dasharray="7 5"') + recto(P, S, menos(O, S), [0, 0, Y[2]], 0.7) : "") + flecha(P(O), P(Y), C.muestra, 6) + circ(...P(O), 5, C.tinta) + txt(P(Y)[0] + 10, P(Y)[1] - 8, "gasto", { w: 600, ...halo }) + txt(P(S)[0] + 10, P(S)[1] + 18, "sombra", { w: 600, color: AZUL, halo: "#fff" }) + (Math.abs(Y[2]) > 1 ? apunta([W - 6, bajo ? H - 8 : 20], [(P(S)[0] + P(Y)[0]) / 2 + 7, (P(S)[1] + P(Y)[1]) / 2], ["lo que falta"], { a: "end", debajo: bajo }) : "") + apunta([6, 20], P([-4, 5, 0]), W < 560 ? ["todas las rectas", "posibles"] : ["el piso: todas las rectas posibles"], { a: "start" });
    });
    nota.textContent = `La sombra es la recta ${num(a)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} × personas. Altura al cuadrado: ${num(pun(er, er))}. ${d ? `Moviste ${num(d)} el gasto del hogar de ${cual + 1}, y su propia predicción se movió ${num(d * h)}: su palanca es ${fijo(h, 2)}.` : "Al mover un gasto se ve cuánto cambia su propia predicción."}`;
  };
  pinta();
};

