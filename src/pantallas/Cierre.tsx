import { anota, useAvance } from "../avance/almacen";
import { apuestaGuardada, claveDeError, comoVa, repetidos } from "../avance/estudio";
import { avanceDe, dia } from "../avance/eventos";
import { fichas, porId } from "../catalogo";
import { Boton, Html, ve } from "../comun/piezas";
import { DEL_BANCO, FAMILIAS } from "../ejercicios/familias.mjs";
import { plantilla, seMuestra } from "../ejercicios/variantes";
import type { Ficha } from "../tipos";

const TODAS = Object.assign({}, ...fichas.map((f) => f.familias ?? {})) as Record<string, string>;
const familiaDe = (ejercicio: string, error: string) => TODAS[`${ejercicio}:${error}`] ?? DEL_BANCO[error];
/** El título de un problema a partir de su clave: "deff-p2" o el nombre de una plantilla. */
function tituloDe(ejercicio: string) { const m = /^(.+)-p(\d+)$/.exec(ejercicio); return (m && porId.get(m[1])?.problemas[Number(m[2]) - 1]) || plantilla(ejercicio)?.titulo || "un problema"; }
const enumera = (l: string[]) => l.map((x) => `"${x}"`).join(", ").replace(/, ("[^"]*")$/, " y $1");
const fecha = (d: number) => new Date((d + 0.5) * 86_400_000).toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

/** El último paso: qué quedó hecho, qué falta y a dónde seguir. Son conteos del avance. */
export function Cierre({ f, voto, alProblema }: { f: Ficha; voto: number; alProblema: (n: number) => void }) {
  const { eventos } = useAvance(), hoy = dia(Date.now()), suya = voto >= 0 ? voto : apuestaGuardada(f.id, eventos);
  const ps = [...(f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? []).map((p, k) => ({ clave: `${f.id}-p${k + 1}`, titulo: p.titulo })), ...f.ejercicios.filter(seMuestra).map((e) => ({ clave: e, titulo: plantilla(e)!.titulo }))].map((p, n) => ({ ...p, n, va: comoVa(p.clave, eventos) }));
  const son = (va: string) => ps.filter((p) => p.va === va), falta = ps.find((p) => p.va === "mal") ?? ps.find((p) => p.va === "falta"), debe = avanceDe(f.id, eventos).debe, errores = repetidos(f.id, eventos, familiaDe);
  const cuales = (l: typeof ps) => `${l.length}: ${enumera(l.map((p) => p.titulo))}`;
  return <>
    <dl className="cierre">
      {f.apuesta && suya >= 0 && <div><dt>Apuesta inicial</dt><Html html={suya === 0 ? `Correcta: ${f.apuesta.o[0]}` : `${f.apuesta.o[suya]}. La respuesta es: ${f.apuesta.o[0]}`} como="dd" clase="" /></div>}
      <div><dt>Problemas resueltos sin ayuda</dt><dd>{son("bien").length} de {ps.length}</dd></div>
      {son("ayuda").length > 0 && <div><dt>Resueltos con pista o solución</dt><Html html={cuales(son("ayuda"))} como="dd" clase="" /></div>}
      {son("mal").length > 0 && <div><dt>Incorrectos</dt><Html html={cuales(son("mal"))} como="dd" clase="" /></div>}
      {son("falta").length > 0 && <div><dt>Sin responder</dt><Html html={cuales(son("falta"))} como="dd" clase="" /></div>}
      {debe !== null && <div><dt>Próximo repaso</dt><dd>{debe <= hoy ? "Hoy" : debe === hoy + 1 ? "Mañana" : fecha(debe)}</dd></div>}
    </dl>
    {errores.map((x) => <div className="dicho" key={x.clave}><b>Error repetido{x.familia && `: ${FAMILIAS[x.familia].nombre}`}</b>
      <div className="aviso">{x.familia && <p>{FAMILIAS[x.familia].dice}</p>}<Html html={x.familia ? `En ${enumera(x.ejercicios.map(tituloDe))}.` : `El mismo resultado equivocado, ${x.veces} veces en "${tituloDe(x.ejercicios[0])}".`} como="p" clase="" /></div>
      <Boton className="chico" style={{ marginTop: 8 }} onClick={() => anota({ tipo: "ajuste", clave: claveDeError(x.clave), valor: "si" })}>Quitar de la lista</Boton></div>)}
    <div className="fila" style={{ marginTop: 32 }}>
      {falta && <Boton onClick={() => alProblema(falta.n)}>Problema pendiente</Boton>}
      <Boton onClick={() => ve(`/capitulo/${f.cap}`)}>Volver al capítulo</Boton>
    </div>
  </>;
}
