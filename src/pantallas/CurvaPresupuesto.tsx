import { useEffect, useRef } from "react";
import { numeros, presupuesto } from "../comun/cuentas";
import { fijo } from "../comun/numeros";
import { monta } from "../figuras";
import { C, circ, filete, lin, r1, rec, svg, txt } from "../figuras/kit";

/** El margen según las entrevistas por manzana, con el mismo presupuesto. La franja marca dónde sube menos de 5 %. */
export function CurvaPresupuesto({ x }: { x: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null), clave = JSON.stringify(x);
  useEffect(() => monta(ref.current!, (caja) => {
    const p = presupuesto(numeros("cuantos-manzana", x));
    if (!p) return;
    const { mejor, de, hasta } = p, tope = Math.min(p.l.at(-1)!.b, Math.max(30, Math.round(hasta * 1.4))), l = p.l.filter((d) => d.b <= tope);
    const s = svg(caja.raiz, `Margen según las entrevistas por manzana. El menor es ${fijo(mejor.margen, 1)} puntos, con ${mejor.b}.`);
    caja.dibuja(() => {
      const w = s.ancho(), h = 260, x0 = 40, mayor = Math.max(...l.map((d) => d.margen)), menor = mejor.margen * 0.85, X = (b: number) => x0 + ((b - 1) / Math.max(1, tope - 1)) * (w - x0 - 16), Y = (m: number) => 26 + ((mayor - m) / (mayor - menor || 1)) * (h - 90);
      const paso = tope > 120 ? 50 : tope > 60 ? 20 : tope > 30 ? 10 : 5, marcas = [1, ...Array.from({ length: Math.floor(tope / paso) }, (_, i) => (i + 1) * paso)];
      s.pon(w, h, rec(X(de) - 5, 26, X(hasta) - X(de) + 10, h - 78, "var(--papel-2)")
        + `<polyline points="${l.map((d) => `${r1(X(d.b))},${r1(Y(d.margen))}`).join(" ")}" fill="none" stroke="${C.estimacion}" stroke-width="3" stroke-linejoin="round"/>`
        + lin([x0, h - 52], [w - 8, h - 52], "var(--tinta)", 2) + marcas.map((b) => txt(X(b), h - 30, b, { a: "middle", color: "var(--tinta)" })).join("") + txt((x0 + w) / 2, h - 6, "Entrevistas por manzana", { a: "middle", color: "var(--tinta)" })
        + txt(0, 14, "Margen, en puntos", { color: "var(--tinta)" }) + [mejor.margen, mayor].map((m) => txt(x0 - 8, Y(m) + 5, fijo(m, 1), { a: "end", color: "var(--tinta)" })).join("")
        + circ(X(mejor.b), Y(mejor.margen), 7, C.estimacion, filete));
    });
  }), [clave]);
  return <div className="figura curva" ref={ref} />;
}
