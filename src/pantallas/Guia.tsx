import { useEffect } from "react";
import { anota, avanceActual } from "../avance/almacen";
import { DE_GUIA } from "../avance/inicio";
import { guias } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { Copiable, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import type { Guia as GuiaT } from "../tipos";
import { MODELOS } from "../guias";
import { Calculadora } from "./Calculadora";
import { PasosConDatos } from "./PanelGuia";
import { alAbrir, textoDe, type Valores } from "./textoGuia";

export function Guia({ id }: { id: string }) {
  const g = guias.find((x) => x.id === id);
  // La guía abierta queda entre las consultas de la Portada.
  useEffect(() => { const ficha = DE_GUIA + id, u = avanceActual().eventos.findLast((e) => e.tipo === "abrio"); if (g && (u?.tipo !== "abrio" || u.ficha !== ficha)) anota({ tipo: "abrio", ficha }); }, [g, id]);
  return g ? <article className="banda"><div className="ancho"><h1>{g.titulo}</h1><div className="intro" style={{ marginTop: 16 }}><Html html={g.html} /></div>{MODELOS[g.id] ? <PasosConDatos g={g} /> : <Pasos g={g} />}</div></article> : <NoEncontrada titulo="Guía no encontrada" causa="Ninguna guía de trabajo tiene esta dirección." />;
}

function Pasos({ g }: { g: GuiaT }) {
  const [v, pon] = useRecuerdo<Valores>("calculadoras", alAbrir(g));
  return <div className="pasos-guia">{g.pasos.map((p, i) => { const copia = p.copia && textoDe(g.id, p.copia, v); return <section className="paso" key={i}><div><h3>{i + 1}. {p.titulo}</h3><Html html={p.html} />{copia ? <><p className="codigo copia">{copia}</p><Copiable key={copia} rotulo="Copiar el texto" texto={copia} /></> : copia === null && <p className="aviso">Falta corregir un dato en las calculadoras de esta guía.</p>}</div>{p.calculadora && <div><Calculadora cual={p.calculadora.cual} x={v[p.calculadora.cual]} alCambiar={(x) => pon({ ...v, [p.calculadora!.cual]: x })} /></div>}</section>; })}</div>;
}
