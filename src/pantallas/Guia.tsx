import { useEffect } from "react";
import { anota, avanceActual } from "../avance/almacen";
import { DE_GUIA } from "../avance/inicio";
import { guias } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { Copiable, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import type { Guia as GuiaT } from "../tipos";
import { Calculadora } from "./Calculadora";
import { alAbrir, enlaza, textoDe, type Valores } from "./textoGuia";

export function Guia({ id }: { id: string }) {
  const g = guias.find((x) => x.id === id);
  return g ? <UnaGuia g={g} /> : <NoEncontrada titulo="Guía no encontrada" causa="Ninguna guía de trabajo tiene esta dirección." />;
}

function UnaGuia({ g }: { g: GuiaT }) {
  const [v, pon] = useRecuerdo<Valores>("calculadoras", alAbrir(g)), [propio, ponPropio] = useRecuerdo("entrevistas-propias", false);
  // La guía abierta queda entre las consultas de la Portada.
  useEffect(() => { const ficha = DE_GUIA + g.id, u = avanceActual().eventos.findLast((e) => e.tipo === "abrio"); if (u?.tipo !== "abrio" || u.ficha !== ficha) anota({ tipo: "abrio", ficha }); }, [g.id]);
  const cambia = (cual: string, x: Record<string, string>, campo: string) => {
    // Manda lo último que se escribió: el margen, o un número de entrevistas propio.
    const p = cual === "deff" && campo === "n" ? Boolean(x.n.trim()) : cual === "cuanta-gente" ? false : propio;
    ponPropio(p); pon(cual === "deff" && campo === "n" ? { ...v, deff: x } : enlaza(g.id, { ...v, [cual]: x }, p));
  };
  return <article className="banda"><div className="ancho"><h1>{g.titulo}</h1><div className="intro" style={{ marginTop: 16 }}><Html html={g.html} /></div><div className="pasos-guia">{g.pasos.map((p, i) => { const copia = p.copia && textoDe(g.id, p.copia, v, propio); return <section className="paso" key={i}><div><h3>{i + 1}. {p.titulo}</h3><Html html={p.html} />{copia ? <><p className="codigo copia">{copia}</p><Copiable key={copia} rotulo="Copiar el texto" texto={copia} /></> : copia === null && <p className="aviso">Falta corregir un dato en las calculadoras de esta guía.</p>}</div>{p.calculadora && <div><Calculadora cual={p.calculadora.cual} x={v[p.calculadora.cual]} alCambiar={(x, campo) => cambia(p.calculadora!.cual, x, campo)} /></div>}</section>; })}</div></div></article>;
}
