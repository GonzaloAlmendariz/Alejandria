import { media, num, suma, Sxy } from "../../comun/numeros";
import { apunta, arrastra, C, circ, el, elige, lin, rec, svg, txt, type Figura, type P2 } from "../kit";
import { entre, fase, recorrido, suave, turno } from "../recorrido";

const CASOS: Record<string, [string, P2[]]> = {
  sube: ["Suben juntos", [[2, 3], [4, 2], [5, 6], [7, 5], [9, 9]]],
  baja: ["Uno sube y el otro baja", [[2, 8], [4, 9], [5, 4], [7, 6], [9, 2]]],
  nada: ["Sin relación", [[2, 5], [3, 8], [5, 2], [7, 8], [8, 5]]],
};

export const figura: Figura = (c) => {
  let p = CASOS.sube[1].map((q): P2 => [q[0], q[1]]), geo = { x: 30, y: 370, u: 34 };
  const n = p.length, xs = () => p.map((q) => q[0]), ys = () => p.map((q) => q[1]), prod = () => { const a = media(xs()), b = media(ys()); return p.map((q) => (q[0] - a) * (q[1] - b)); };
  const mas = () => suma(prod().filter((v) => v > 0)), menos = () => -suma(prod().filter((v) => v < 0));

  /** Tamaños del dibujo. Las columnas caben con el área real; solo si alguien arrastra puntos a los extremos hace falta la escala `k`. */
  const medidas = () => {
    const W = s ? s.ancho() : 600, ancha = W >= 600, lado = Math.min(360, W - (ancha ? 282 : 34)), u = lado / 10, colH = ancha ? lado - 26 : 190, A = ancha ? 105 : W / 2 - 20;
    return { W, ancha, lado, u, colH, A, k: Math.min(1, (colH * A) / (Math.max(mas(), menos(), 0.01) * u * u)) };
  };
  let s: ReturnType<typeof svg> | undefined;

  const R = recorrido(c.raiz, {
    nombre: "La covarianza, armada con rectángulos",
    formula: [String.raw`s_{xy}=\parte{reparte}{\frac{1}{n-1}}\;\parte{suma}{\sum_{i=1}^{n}}\;\parte{rect}{(x_i-\parte{medias}{\bar x})\,(y_i-\parte{medias}{\bar y})}`],
    lee: "lo que se aleja en ingreso por lo que se aleja en gasto, sumado y repartido.",
    pasos: [
      { titulo: "Cinco hogares", dice: () => "Cada punto es un hogar. Más a la derecha, más ingreso; más arriba, más gasto. Puedes moverlos en cualquier paso." },
      { titulo: "Promedio de ingreso y de gasto", parte: "medias", ms: 1000, dice: () => `Las rayas pasan por el ingreso promedio, ${num(media(xs()))}, y el gasto promedio, ${num(media(ys()))}. Desde ahí se mide todo.` },
      { titulo: "Un rectángulo por hogar", parte: "rect", ms: 1500, dice: () => "El ancho es cuánto se aleja en ingreso; el alto, en gasto. Azul si se aleja hacia el mismo lado en las dos cosas. Blanco si va al revés." },
      { titulo: "Suma de las áreas", parte: "suma", ms: 2000, dice: () => `${medidas().k < 1 ? "Los rectángulos se apilan. Aquí no caben a su tamaño, así que todos se achican por igual." : "Los rectángulos cambian de forma sin cambiar de área."} Los azules suman ${num(mas())} y los blancos, ${num(menos())}.` },
      { titulo: "Resta de los blancos", parte: "suma", ms: 1300, dice: () => { const d = mas() - menos(); return `Los blancos cuentan en contra: ${num(mas())} menos ${num(menos())} deja ${num(d)}.${Math.abs(d) < 0.005 ? " Se cancelan justo." : ""}`; } },
      { titulo: "División entre n − 1", parte: "reparte", ms: 1300, dice: () => { const v = Sxy(xs(), ys()); return `${num(mas() - menos())} entre ${n - 1} es ${num(v)}. ${Math.abs(v) < 0.005 ? "Covarianza cero: saber el ingreso no te inclina a esperar más ni menos gasto en línea recta." : v > 0 ? "Es positiva: los dos suelen alejarse hacia el mismo lado." : "Es negativa: cuando uno sube, el otro suele bajar."}`; } },
    ],
    dibuja: (t) => pinta(t),
  });
  const lienzo = s = svg(R.figura, "Cinco hogares según ingreso y gasto, con un rectángulo por hogar que después se apila en una columna", "tirar");
  lienzo.s.setAttribute("role", "group");
  const pon = (i: number, x: number, y: number) => { p[i] = [Math.max(0, Math.min(10, Math.round(x))), Math.max(0, Math.min(10, Math.round(y)))]; caso.pinta(""); R.refresca(); };
  arrastra(lienzo.s, (i, q) => pon(i, (q[0] - geo.x) / geo.u, (geo.y - q[1]) / geo.u), (i, dx, dy) => pon(i, p[i][0] + dx, p[i][1] + dy));
  const caso = elige(el("div", "", "<p class='rotulo sep'>Otros cinco hogares</p>", R.mandos), Object.entries(CASOS).map(([k, v]) => [k, v[0]] as const), "sube", (v) => { p = CASOS[v][1].map((q): P2 => [q[0], q[1]]); R.refresca(); }, "Otros cinco hogares");

  const pinta = (t: number) => {
    const { W, ancha, lado, u, colH, A, k } = medidas(), x0 = 26, y0 = 14 + lado, X = (v: number) => x0 + v * u, Y = (v: number) => y0 - v * u;
    geo = { x: x0, y: y0, u };
    const base = ancha ? y0 : y0 + 60 + colH, x1 = ancha ? x0 + lado + 26 : W / 2 - A - 7, x2 = x1 + A + 14, H = base + 34;
    const mx = media(xs()), my = media(ys()), a = suave(fase(t, 0)), b = fase(t, 1), d = fase(t, 2), e = suave(fase(t, 3)), g = suave(fase(t, 4));
    const pr = prod(), M = mas(), m = menos(), alto = (v: number) => (v * u * u * k) / A, neto = M - m, gana = neto >= 0, xg = gana ? x1 : x2;
    const colorDe = (pos: boolean) => (pos ? C.estimacion : C.poblacion), borde = (pos: boolean) => `stroke="${pos ? "#fff" : C.tinta}" stroke-width="1.6"`;
    let q = lin([X(0), Y(0)], [X(10), Y(0)]) + lin([X(0), Y(0)], [X(0), Y(10)]) + txt(X(10), Y(0) + 22, "ingreso", { a: "end" }) + txt(X(0) + 8, Y(10) + 12, "gasto");
    // Huella: dónde estaba cada rectángulo antes de moverse
    if (d > 0) p.forEach(([h, v]) => { q += rec(Math.min(X(h), X(mx)), Math.min(Y(v), Y(my)), Math.abs(h - mx) * u, Math.abs(v - my) * u, "none", `stroke="${C.tinta}" stroke-width="1.2" stroke-dasharray="3 4" opacity=".6"`); });
    if (a > 0) q += lin([X(mx), Y(10)], [X(mx), entre(Y(10), Y(0), a)], C.tinta, 2, 'stroke-dasharray="7 6"') + lin([X(0), Y(my)], [entre(X(0), X(10), a), Y(my)], C.tinta, 2, 'stroke-dasharray="7 6"');
    if (d > 0.5) { q += lin([x1 - 4, base], [x2 + A + 4, base]) + txt(x1 + A / 2, base + 22, "a favor", { a: "middle" }) + txt(x2 + A / 2, base + 22, "en contra", { a: "middle" }); }
    if (e === 0) {
      const pila = { a: 0, b: 0 }, orden = pr.map((_, i) => i).filter((i) => Math.abs(pr[i]) > 1e-9).sort((i, j) => Math.abs(pr[j]) - Math.abs(pr[i]));
      orden.forEach((i, o) => {
        const [h, v] = p[i], pos = pr[i] > 0, crece = turno(b, o, orden.length, 0.5), va = turno(d, o, orden.length, 0.6), w0 = Math.abs(h - mx) * u, h0 = Math.abs(v - my) * u, area = Math.abs(pr[i]);
        const abajo = pos ? pila.a : pila.b; if (pos) pila.a += alto(area); else pila.b += alto(area);
        if (!crece) return;
        const ex = Math.min(X(h), X(mx)), ey = Math.min(Y(v), Y(my)), w = w0 ** (1 - va) * A ** va, hh = (w0 * h0 * entre(1, k, va)) / w;
        const rx = entre(ex, pos ? x1 : x2, va), ry = entre(ey, base - abajo - alto(area), va);
        // Crece desde el cruce de los promedios hasta el punto
        const cw = w * crece, ch = hh * crece, gx = va ? rx : h < mx ? X(mx) - cw : X(mx), gy = va ? ry : v > my ? Y(my) - ch : Y(my);
        q += rec(gx, gy, cw, ch, colorDe(pos), borde(pos));
        if (crece > 0.95 && cw > 34 && ch > 20 && (va === 0 || va === 1)) q += txt(gx + cw * (va || cw < 60 || !orden.some((j) => j !== i && (p[j][0] < mx) === (h < mx) && (p[j][1] < my) === (v < my)) ? 0.5 : h < mx ? 0.3 : 0.7), gy + ch / 2 + 6, num(area), { a: "middle", t: 17, w: 600, lectura: true, color: pos ? "#fff" : C.tinta });
      });
      if (d === 1) q += txt(x1 + A / 2, base - alto(M) - 8, num(M), { a: "middle", t: 19, w: 600, lectura: true }) + txt(x2 + A / 2, base - alto(m) - 8, num(m), { a: "middle", t: 19, w: 600, lectura: true });
    } else {
      const G = Math.max(M, m), P = Math.min(M, m), xp = gana ? x2 : x1, hn = alto(Math.abs(neto)), va = Math.min(1, e / 0.7), va2 = Math.max(0, (e - 0.7) / 0.3);
      // La columna chica se pone encima de la grande y tapa lo que cancela
      if (g === 0) {
        q += rec(xg, base - alto(G), A, alto(G) - hn, colorDe(gana), `${borde(gana)} opacity="${1 - va2}"`) + rec(xg, base - hn, A, hn, colorDe(gana), borde(gana));
        q += rec(entre(xp, xg, va), entre(base - alto(P), base - alto(G), va), A, alto(P), colorDe(!gana), `${borde(!gana)} opacity="${1 - va2}"`);
        if (e === 1) { q += rec(xg, base - alto(G), A, alto(G) - hn, "none", `stroke="${C.tinta}" stroke-width="1.2" stroke-dasharray="3 4"`) + txt(xg + A / 2, base - alto(G) - 8, `quedan ${num(neto)}`, { a: "middle", t: 19, w: 600, lectura: true }); }
      } else {
        const z = hn / (n - 1), sep = 7 * g;
        for (let j = 0; j < n - 1; j++) q += rec(xg, base - z * (j + 1) - sep * j, A, z, j && g > 0.6 ? "none" : colorDe(gana), j && g > 0.6 ? `stroke="${C.tinta}" stroke-width="1.2" stroke-dasharray="3 4"` : borde(gana));
        if (g === 1) q += z > 24 ? txt(xg + A / 2, base - z / 2 + 7, num(neto / (n - 1)), { a: "middle", t: 21, w: 600, lectura: true, color: gana ? "#fff" : C.tinta }) : txt(gana ? xg + A + 10 : xg - 10, base - 6, num(neto / (n - 1)), { a: gana ? "start" : "end", t: 21, w: 600, lectura: true });
        if (g === 1 && z > 24) q += apunta([gana ? x2 + A / 2 : x1 + A / 2, base - Math.min(colH - 40, z + 74)], [gana ? xg + A + 6 : xg - 6, base - z * 0.6], [`una de las`, `${n - 1} partes`], { curva: gana ? 0.2 : -0.2 });
      }
    }
    if (t >= 2.9 && t < 3.05 && ancha && k === 1) { const j = pr.indexOf(Math.max(...pr)), z = p[j]; if (pr[j] > 4) q += apunta([X(mx) - 60, Y(10) + 22], [Math.min(X(z[0]), X(mx)) + 8, Math.min(Y(z[1]), Y(my)) + 16], ["misma área,", "otra forma"], { curva: -0.2 }); }
    q += p.map(([h, v], i) => `<g data-asa="${i}" tabindex="0" role="button" aria-label="Hogar ${i + 1}: ingreso ${h}, gasto ${v}. Muévelo con las flechas." style="cursor:grab;touch-action:none">${circ(X(h), Y(v), 22, "transparent")}${circ(X(h), Y(v), 9, C.muestra, 'stroke="#fff" stroke-width="2"')}</g>`).join("");
    lienzo.pon(W, H, q);
  };
  c.dibuja(() => R.refresca());
};
