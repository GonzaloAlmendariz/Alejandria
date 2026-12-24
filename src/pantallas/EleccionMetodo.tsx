import { useMemo, useState } from "react";
import casos from "../../contenido/casos.json";
import { useAvance } from "../avance/almacen";
import { mezcla } from "../comun/numeros";
import { Boton, ve } from "../comun/piezas";
import { useFoco } from "../comun/ritmo";
import { Marca } from "./Problemas";
import { nombre } from "./Secciones";

type Caso = (typeof casos)[number];

/** El caso con el dato que decide entre corchetes. El fondo aparece al responder. */
function Enunciado({ x, visto }: { x: Caso; visto: boolean }) {
  const [antes, dato, sigue] = x.caso.split(/[[\]]/);
  return <p className="leer caso-metodo">{antes}{visto ? <mark>{dato}</mark> : dato}{sigue}</p>;
}

function UnCaso({ x, alResponder }: { x: Caso; alResponder: (bien: boolean) => void }) {
  const [toca, pon] = useState(-1), orden = useMemo(() => mezcla(1 + x.otros.length), [x]), visto = toca >= 0;
  return <><Enunciado x={x} visto={visto} />
    <div className="opciones">{orden.map((k) => <button key={k} type="button" className={`b dos ${visto && k === 0 ? "buena" : ""}`} disabled={visto} aria-pressed={toca === k} onClick={() => { pon(k); alResponder(k === 0); }}><span className="o">{k ? x.otros[k - 1].metodo : x.metodo}</span>{visto && (k === 0 || k === toca) && <Marca bien={k === 0} />}</button>)}</div>
    <div aria-live="polite">{visto && <div className="dicho"><b>{toca === 0 ? "Correcto" : "Incorrecto"}</b>{toca > 0 && <p className="aviso">{x.otros[toca - 1].metodo}: {minuscula(x.otros[toca - 1].dice)}</p>}<p className="aviso">{toca > 0 && `${x.metodo}: `}{toca > 0 ? minuscula(x.porque) : x.porque}</p></div>}</div></>;
}
const minuscula = (t: string) => t[0].toLowerCase() + t.slice(1);

/** Casos cortos y parecidos entre sí: el ejercicio es elegir el método. No se anotan en el avance.
 *  En un capítulo van los suyos. En el Repaso, los que salen de fichas ya abiertas. */
export function EleccionMetodo({ cap }: { cap?: number }) {
  const { eventos } = useAvance(), [cola, ponCola] = useState<Caso[]>([]), [vuelta, ponVuelta] = useState(0), [i, ponI] = useState(0), [hecho, ponHecho] = useState(false), [bien, ponBien] = useState(0);
  const suyos = useMemo(() => {
    if (cap) return casos.filter((c) => c.caps.includes(cap));
    const vistas = new Set(eventos.flatMap((e) => (e.tipo === "abrio" ? [e.ficha] : [])));
    return casos.filter((c) => vistas.has(c.ficha));
  }, [cap, eventos]);
  const foco = useFoco<HTMLParagraphElement>(cola.length ? `${vuelta}-${i}` : "");
  if (!suyos.length && !cola.length) return null;
  const x = cola[i], empieza = () => { ponCola(mezcla(suyos.length).map((k) => suyos[k])); ponVuelta(vuelta + 1); ponI(0); ponHecho(false); ponBien(0); };
  const cuerpo = <><h2>Elección del método</h2>
    {!cola.length ? <><p className="leer" style={{ marginTop: 12 }}>{suyos.length === 1 ? "Un caso corto" : `${suyos.length} casos cortos`}. Al responder se señala el dato que decide el método.</p><div className="fila"><Boton principal onClick={empieza}>Empezar los casos</Boton></div></>
      : x ? <><p ref={foco} className="menor" style={{ marginTop: 24 }}>Caso {i + 1} de {cola.length}</p><UnCaso key={`${vuelta}-${x.id}`} x={x} alResponder={(b) => { ponHecho(true); if (b) ponBien(bien + 1); }} />
        {hecho && <div className="fila"><Boton principal onClick={() => { ponI(i + 1); ponHecho(false); }}>{i + 1 < cola.length ? "Caso siguiente" : "Terminar"}</Boton><Boton onClick={() => ve(`/ficha/${x.ficha}`)}>Ficha: {nombre(x.ficha)}</Boton></div>}</>
        : <><p ref={foco} className="leer" style={{ marginTop: 24 }}>Aciertos: {bien} de {cola.length}</p><div className="fila"><Boton principal onClick={empieza}>Repetir los casos</Boton><Boton onClick={() => ve("/guia/funciono")}>Guía: Evaluación de un programa</Boton></div></>}</>;
  return cap ? <section className="prob" id="metodo"><div className="banda"><div className="ancho">{cuerpo}</div></div></section> : <section id="metodo" style={{ marginTop: 64 }}>{cuerpo}</section>;
}
