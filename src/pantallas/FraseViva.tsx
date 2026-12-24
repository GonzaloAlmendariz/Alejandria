import { useRef, useState } from "react";
import { CUENTAS } from "../comun/cuentas";
import { ejemplo, FRASES, mueve, partes } from "../comun/frases";
import { Boton } from "../comun/piezas";

/** El ejemplo en una frase: sus números se arrastran, y el resultado y la barra cambian con ellos. */
export function FraseViva({ cual }: { cual: string }) {
  const F = FRASES[cual], [v, pon] = useState(() => ejemplo(cual)), toca = useRef<{ x: number; v: number } | null>(null), de = ejemplo(cual);
  const cambia = (k: string, x: number) => pon((a) => ({ ...a, [k]: mueve(F.limites[k], x) }));
  return <section className="banda" id="s-frase"><div className="ancho"><h2>Relación entre los números</h2><div className="frase-viva">
    <p>{partes(cual, v).map((p, i) => {
      if (p.es === "resultado") return <output key={i}>{p.t}</output>;
      if (p.es !== "mueve") return p.t;
      const k = p.k, [min, max, paso] = F.limites[k];
      return <button key={i} role="slider" aria-label={CUENTAS[cual].campos.find(([c]) => c === k)![1]} aria-valuemin={min} aria-valuemax={max} aria-valuenow={v[k]}
        onPointerDown={(e) => { toca.current = { x: e.clientX, v: v[k] }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (toca.current) cambia(k, toca.current.v + Math.round((e.clientX - toca.current.x) / 6) * paso); }}
        onPointerUp={() => { toca.current = null; }} onPointerCancel={() => { toca.current = null; }}
        onKeyDown={(e) => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; const x = s ? v[k] + s * paso : e.key === "Home" ? min : e.key === "End" ? max : null; if (x !== null) { e.preventDefault(); cambia(k, x); } }}>{p.t}</button>;
    })}</p>
    <div className="barra-viva" aria-hidden="true"><i style={{ width: `${100 * Math.min(1, F.barra(v))}%` }} /></div>
    <p className="menor">{F.dice}. Los números subrayados se arrastran hacia los lados o se cambian con las flechas del teclado.</p>
    {Object.keys(F.limites).some((k) => v[k] !== de[k]) && <Boton onClick={() => pon(de)}>Volver al ejemplo</Boton>}
  </div></div></section>;
}
