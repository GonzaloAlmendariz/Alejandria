import { useState } from "react";
import { anota } from "../avance/almacen";
import { Boton, Html } from "../comun/piezas";
import { useBorrador, useFoco } from "../comun/ritmo";
import type { Modelo } from "../tipos";
import { Borrador, Notas } from "./Notas";

/** Se escribe primero y el modelo aparece al lado después. La comparación la hace quien estudia: la app no califica el texto. */
export function Explicacion({ ficha, m }: { ficha: string; m: Modelo }) {
  const [texto, pon] = useBorrador(`${ficha}:modelo`), [compara, ponCompara] = useState(false), [estan, ponEstan] = useState<number[]>([]), [guardada, ponGuardada] = useState(false), foco = useFoco<HTMLHeadingElement>(compara);
  const guarda = () => { anota({ tipo: "nota", ficha, clase: "explicacion", texto: texto.trim() }); pon(""); ponCompara(false); ponEstan([]); ponGuardada(true); };
  return <div className="explicacion">
    <Html html={m.pregunta} como="h3" clase="" />
    <div className={compara ? "dos-textos" : ""}>
      <div>{compara ? <><h4>Explicación propia</h4><p className="propia">{texto}</p></> : <><textarea aria-label="Explicación propia" value={texto} onChange={(e) => { pon(e.target.value); ponGuardada(false); }} /><Boton principal disabled={!texto.trim()} style={{ marginTop: 8 }} onClick={() => ponCompara(true)}>Comparar con el modelo</Boton><Borrador texto={texto} /></>}</div>
      {compara && <div><h4 ref={foco}>Modelo</h4><Html html={m.html} /></div>}
    </div>
    {compara && <><p className="rotulo" style={{ marginTop: 24 }}>Ideas del modelo que están en la explicación propia</p>
      <div className="opciones">{m.ideas.map((x, i) => <button key={i} type="button" className="b dos" aria-pressed={estan.includes(i)} onClick={() => ponEstan(estan.includes(i) ? estan.filter((y) => y !== i) : [...estan, i])} dangerouslySetInnerHTML={{ __html: x }} />)}</div>
      <p className="rotulo" style={{ marginTop: 24 }}>Omisión frecuente</p><Html html={m.falta} />
      <div className="fila" style={{ marginTop: 24 }}><Boton principal onClick={guarda}>Guardar la explicación</Boton><Boton onClick={() => ponCompara(false)}>Corregir la explicación</Boton></div></>}
    <p className="menor" role="status" style={{ marginTop: 8 }}>{guardada && "Explicación guardada."}</p>
    <Notas ficha={ficha} clase="explicacion" lista />
  </div>;
}
