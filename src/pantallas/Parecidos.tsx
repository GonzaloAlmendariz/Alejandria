import { useState } from "react";
import { Boton, EnOtraVentana, Html, ve } from "../comun/piezas";
import type { Ficha } from "../tipos";
import { nombre } from "./Secciones";

const A_LA_VISTA = 2;

/** Con qué se confunde esta ficha, y qué dicen de ella las fichas que se comparan con ella. */
export function Parecidos({ f }: { f: Ficha }) {
  const [todas, pon] = useState(false), faltan = f.comparada.length - A_LA_VISTA;
  const una = (con: string, dice: string) => <div key={con}><Html html={dice} /><div className="fila" style={{ marginTop: 8 }}><Boton onClick={() => ve(`/ficha/${con}`)}>{nombre(con)}</Boton><EnOtraVentana id={con} /></div></div>;
  if (!f.confunde.length && !f.comparada.length) return null;
  return <section><h2>Conceptos parecidos</h2>
    {f.confunde.length > 0 && <div className="liga">{f.confunde.map((x) => una(x.con, x.dice))}</div>}
    {f.comparada.length > 0 && <><h3 className="comparada">Comparada en otras fichas</h3><div className="liga">
      {(todas || faltan === 1 ? f.comparada : f.comparada.slice(0, A_LA_VISTA)).map((x) => <div key={x.de}><div className="fila" style={{ marginBottom: 8 }}><Boton onClick={() => ve(`/ficha/${x.de}`)}>{nombre(x.de)}</Boton><EnOtraVentana id={x.de} /></div><Html html={x.dice} /></div>)}
      {!todas && faltan > 1 && <div><Boton onClick={() => pon(true)}>Ver las otras {faltan}</Boton></div>}
    </div></>}
  </section>;
}
