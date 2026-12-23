import { useEffect, useMemo, useState } from "react";
import { cargas, fichas, porId } from "../catalogo";
import { azar, sortea } from "../comun/numeros";
import { Boton, ve } from "../comun/piezas";
import { seMuestra } from "../ejercicios/variantes";
import type { Problema } from "../tipos";
import { ConVariantes, UnProblema } from "./Problemas";

type Uno = { ficha: string; p?: Problema; k: number; e?: string };

/** Problemas del capítulo y de lo que ese capítulo usa, sin decir de qué tema son. Reconocer el tema es parte del ejercicio. */
export function Mezcla({ cap }: { cap: number }) {
  const [vuelta, pon] = useState(0), [cola, ponCola] = useState<Uno[]>([]), [i, ponI] = useState(0), [hecho, ponHecho] = useState(false);
  const antes = useMemo(() => [...new Set(fichas.filter((f) => f.cap === cap).flatMap((f) => [...f.necesita, ...f.mejor]))].filter((x) => porId.get(x)!.cap < cap), [cap]);
  useEffect(() => {
    if (!vuelta) return;
    let vale = true;
    const r = azar(cap * 1000 + vuelta), suyas = fichas.filter((f) => f.cap === cap && f.escrita).map((f) => f.id), de = sortea(antes, Math.min(2, antes.length), r);
    const van = sortea([...sortea(suyas, Math.min(6 - de.length, suyas.length), r), ...de], Math.min(6, suyas.length + de.length), r);
    void Promise.all(van.map(async (id): Promise<Uno[]> => {
      const f = (await cargas[id]()).default, ps = (f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? []).map((p, k) => ({ ficha: id, p, k })).filter((x) => x.p.respuesta || x.p.opciones);
      const todos: Uno[] = [...ps, ...f.ejercicios.filter(seMuestra).map((e, k) => ({ ficha: id, e, k }))];
      return todos.length ? sortea(todos, 1, r) : [];
    })).then((l) => { if (vale) { ponCola(l.flat()); ponI(0); ponHecho(false); } });
    return () => { vale = false; };
  }, [vuelta, cap, antes]);
  const x = cola[i], alResponder = () => ponHecho(true);
  return <section className="prob" id="mezcla"><div className="banda"><div className="ancho"><h2>Problemas mezclados</h2>
    <p className="leer" style={{ marginTop: 12 }}>Hasta seis problemas del capítulo{antes.length ? " y de capítulos anteriores" : ""}. La ficha de origen aparece al responder, para practicar también cómo reconocer el tema.</p>
    {!cola.length ? <Boton principal style={{ marginTop: 20 }} onClick={() => pon(1)}>Empezar los problemas</Boton>
      : x ? <><p className="menor" style={{ marginTop: 24 }}>Problema {i + 1} de {cola.length}</p><ol className="pro">{x.e ? <ConVariantes key={`${vuelta}-${i}`} id={x.e} ficha={x.ficha} n={i + 1} semilla={vuelta * 10 + i + 3} alResponder={alResponder} /> : <UnProblema key={`${vuelta}-${i}`} p={x.p!} n={i + 1} ficha={x.ficha} clave={`${x.ficha}-p${x.k + 1}`} alResponder={alResponder} />}</ol>
        {hecho && <div className="fila"><Boton principal onClick={() => { ponI(i + 1); ponHecho(false); }}>{i + 1 < cola.length ? "Siguiente problema" : "Terminar"}</Boton><Boton onClick={() => ve(`/ficha/${x.ficha}`)}>Ficha: {porId.get(x.ficha)!.titulo}</Boton></div>}</>
        : <div style={{ marginTop: 24 }}><p className="leer">Problemas terminados. Es normal acertar menos que en las fichas, porque aquí también hay que reconocer el tema.</p><div className="fila" style={{ marginTop: 16 }}><Boton principal onClick={() => { ponCola([]); pon(vuelta + 1); }}>Mezclar de nuevo</Boton></div></div>}
  </div></div></section>;
}
