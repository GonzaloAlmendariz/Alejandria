import { useState } from "react";
import { dinamicas } from "../catalogo";
import { num } from "../comun/numeros";
import { calibra, historial, type Apuesta } from "./apuestas";

/** Dónde cae una apuesta que fue `k` veces el resultado: el resultado va al centro, y diez veces más o menos, a cada lado. */
export const sitio = (k: number) => 50 + 40 * Math.max(-1.1, Math.min(1.1, Math.log10(k)));
const cifra = (x: number) => num(x, Math.abs(x) < 5 ? 2 : 1);
const cifras = (que: string, e: Apuesta) => `${que}: apuesta ${num(e.apuesta, 2)}, resultado ${cifra(e.real)}.`;

/** Cada apuesta frente a su resultado, y cuántas quedaron cerca según la seguridad. Se calcula de nuevo cada vez y no guarda nada. */
export function Historial({ hechas }: { hechas: Apuesta[] }) {
  const [abierta, abre] = useState(""), filas = historial(hechas).map((f) => ({ ...f, d: dinamicas.find((d) => d.id === f.id)! })).filter((f) => f.d && !f.d.apuesta.o), cal = calibra(hechas).filter((x) => x.n);
  return <>
    {filas.length > 0 && <section className="separada"><h2>Apuestas y resultados</h2><p className="leer">El centro es el resultado. El círculo blanco es la primera apuesta, y el negro, la última hecha con otros datos.</p>
      <div className="historial">
        <div className="escala" aria-hidden="true"><div>{([[0.1, "10 veces menos"], [1, "Resultado"], [10, "10 veces más"]] as const).map(([k, t]) => <span key={k} style={{ left: `${sitio(k)}%` }}>{t}</span>)}</div></div>
        {filas.map(({ id, d, a, z, va, vz }) => <button key={id} type="button" aria-expanded={abierta === id} onClick={() => abre(abierta === id ? "" : id)}>
          <b>{d.titulo}</b>
          <span className="pista" aria-hidden="true"><i className="cerca" style={{ left: `${sitio(0.8)}%`, right: `${100 - sitio(1.25)}%` }} /><i className="valor" />
            {va !== null && vz !== null && <i className="une" style={{ left: `${Math.min(sitio(va), sitio(vz))}%`, right: `${100 - Math.max(sitio(va), sitio(vz))}%` }} />}
            {va !== null && <i className="punto" style={{ left: `${sitio(va)}%` }} />}{vz !== null && <i className="punto ultima" style={{ left: `${sitio(vz)}%` }} />}</span>
          {va === null && a.real !== 0 && <span className="menor">{a.apuesta === 0 ? "Primera apuesta: 0" : "Primera apuesta: signo contrario"}</span>}
          {z && vz === null && <span className="menor">{z.apuesta === 0 ? "Última apuesta: 0" : "Última apuesta: signo contrario"}</span>}
          {abierta === id && <span className="cifras">{cifras(z ? "Primera" : "Única", a)}{z && ` ${cifras("Última", z)}`}</span>}
        </button>)}
      </div></section>}
    {cal.length > 0 && <section className="separada"><h2>Aciertos según la seguridad</h2><p className="leer">Cuenta solo la primera apuesta de cada pregunta. Un cuadrado negro es una apuesta que quedó cerca del resultado.</p>
      <ul className="lista">{cal.map((x) => <li key={x.k}><div className="item"><b>{x.dice}</b><span className="cuadros" aria-hidden="true">{Array.from({ length: x.n }, (_, i) => <i key={i} className={i < x.bien ? "si" : ""} />)}</span><span className="menor">{x.bien} de {x.n} cerca</span></div></li>)}</ul></section>}
  </>;
}
