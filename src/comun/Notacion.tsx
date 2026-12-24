import type { Seccion } from "../tipos";
import { Html } from "./piezas";

const Renglones = ({ filas }: { filas: [string, string, string][] }) => <dl className="nota">{filas.map((x, i) => <div key={i}><Html html={x[0]} como="dt" clase="" /><Html html={x[1]} como="dd" clase="" /><Html html={x[2]} como="dd" clase="" /></div>)}</dl>;

/** Los símbolos de una ficha. Los que ya explicó una ficha anterior van al final y cerrados. */
export const Notacion = ({ s }: { s: Seccion }) => <>
  {s.filas && <Renglones filas={s.filas} />}
  {s.previas && <details className="previas"><summary>Símbolos de fichas anteriores ({s.previas.length})</summary><Renglones filas={s.previas} /></details>}
</>;
