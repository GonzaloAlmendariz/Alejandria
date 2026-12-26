import { useEffect, useMemo, useRef, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { apuestaGuardada, claveDeApuesta, claveDelPaso, escribePaso, pasoGuardado } from "../avance/estudio";
import { DinamicaAntes } from "../comun/DinamicaAntes";
import { ContinuacionDeFicha } from "../comun/Continuacion";
import { SeccionSiguiente } from "../comun/FichaSiguiente";
import { Boton, Html } from "../comun/piezas";
import { useFoco, useRecuerdo } from "../comun/ritmo";
import { Figura } from "../figuras";
import type { Ficha as F, Seccion } from "../tipos";
import { Cierre } from "./Cierre";
import { DemostracionPorPasos } from "./DemostracionPorPasos";
import { Explicacion } from "./Explicacion";
import { Notas } from "./Notas";
import { Marca } from "./Problemas";
import { UnaSeccion } from "./Secciones";

/** Los nombres se guardan en el avance: no se cambian. */
export const TITULO_DE_PASO: Record<string, string> = { apuesta: "Apuesta", figura: "Figura", idea: "Idea y notación", teorema: "Supuestos y teorema", demostracion: "Demostración", ejemplo: "Ejemplo", problemas: "Problemas", explicacion: "Explicación propia", cierre: "Cierre" };
type Paso = { k: string; t: string; s: Seccion[] };
function pasosDe(f: F): Paso[] {
  const S = (...t: string[]) => f.secciones.filter((x) => t.includes(x.tipo)), con = (k: string, s: Seccion[], siempre = false) => (s.length || siempre ? [{ k, t: TITULO_DE_PASO[k], s }] : []);
  return [...con("apuesta", [], Boolean(f.apuesta)), ...con("figura", [], Boolean(f.figura)), ...con("idea", S("idea", "notacion", "figura")), ...con("teorema", S("supuestos", "teorema")), ...con("demostracion", S("demostracion", "amano")), ...con("ejemplo", S("ejemplo")), ...con("problemas", S("problemas")), ...con("explicacion", S("explica"), true), ...con("cierre", [], true)];
}
const SEMANAS = 14 * 86_400_000;

/** El mismo contenido, de a un paso: apuesta, figura, teoría, problemas, contarlo con tus palabras y cierre. */
export function Estudiar({ f, modos, migas }: { f: F; modos: React.ReactNode; migas: React.ReactNode }) {
  const { eventos, listo } = useAvance(), pasos = useMemo(() => pasosDe(f), [f]);
  // Se retoma donde quedó, por el nombre del paso: si la ficha cambia, el número llevaría a otro lugar.
  const halla = () => { const g = pasoGuardado(f.id, eventos), i = g ? pasos.findIndex((p) => p.k === g.nombre) : -1; return i > 0 ? { i, t: g!.t } : null; }, [quedo, ponQuedo] = useState(halla), leyendo = useRef(!listo);
  const [suyo, pon] = useRecuerdo("paso", -1), [voto, ponVoto] = useRecuerdo("voto", quedo ? apuestaGuardada(f.id, eventos) : -1), i = Math.min(suyo < 0 ? (quedo?.i ?? 0) : suyo, pasos.length - 1), p = pasos[i];
  // La pantalla puede abrirse antes de terminar de leer el avance: se busca otra vez mientras llega, si todavía no se tocó nada.
  useEffect(() => {
    if (!leyendo.current) return;
    leyendo.current = !listo;
    const q = !quedo && suyo < 0 && voto < 0 ? halla() : null;
    if (q) { ponQuedo(q); ponVoto(apuestaGuardada(f.id, eventos)); }
  }, [eventos, listo]);
  const [problema, ponProblema] = useState(-1), foco = useFoco<HTMLHeadingElement>(p.k);
  const pasa = (n: number) => {
    pon(n); window.scrollTo({ top: 0 });
    // Al empezar o al llegar al cierre no queda nada que retomar.
    anota({ tipo: "ajuste", clave: claveDelPaso(f.id), valor: n === 0 || pasos[n].k === "cierre" ? "" : escribePaso(n, pasos.length, pasos[n].k) });
  };
  useEffect(() => { if (problema < 0 || p.k !== "problemas") return; document.querySelectorAll("#s-problemas .pro>li>.num")[problema]?.scrollIntoView({ block: "start" }); ponProblema(-1); }, [problema, p.k]);
  const orden = useMemo(() => (f.apuesta?.o ?? []).map((_, k) => k).sort((a, b) => ((a + f.id.length) % 3) - ((b + f.id.length) % 3)), [f]);
  const modelo = p.k === "explicacion" ? p.s.find((s) => s.modelo)?.modelo : undefined;
  return <article data-ficha={f.id} data-modo="estudiar">
    <div className="banda" style={{ paddingBottom: 24 }}><div className="ancho">
      <div className={`estudio-cab ${i > 0 ? "corta" : ""}`}>{migas}{modos}<h1>{f.titulo}</h1></div>
      <h2 className="paso-actual" ref={foco}><span>Paso {i + 1} de {pasos.length}:</span> {p.t}</h2><div className="pasos-estudio" aria-hidden="true">{pasos.map((x, k) => <i key={x.k} className={k <= i ? "hecho" : ""} />)}</div>
      {suyo < 0 && quedo && <div className="retoma"><p className="menor">{Date.now() - quedo.t > SEMANAS ? `Última visita: ${new Date(quedo.t).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "America/Lima" })}.` : "Retomada donde quedó."}</p><Boton className="chico" onClick={() => { ponVoto(-1); pasa(0); }}>Empezar de nuevo</Boton></div>}
      <div className="entra" key={p.k}>
        {i === 0 && <DinamicaAntes ficha={f.id} />}
        {p.k === "apuesta" && <><Html html={f.apuesta!.p} clase="entrada" /><div className="opciones">{orden.map((k) => <button key={k} type="button" className={`b dos ${voto >= 0 && k === 0 ? "buena" : ""}`} disabled={voto >= 0} aria-pressed={voto === k} onClick={() => { ponVoto(k); anota({ tipo: "ajuste", clave: claveDeApuesta(f.id), valor: String(k) }); }}><span className="o" dangerouslySetInnerHTML={{ __html: f.apuesta!.o[k] }} />{voto >= 0 && (k === 0 || k === voto) && <Marca bien={k === 0} />}</button>)}</div><div aria-live="polite">{voto >= 0 && <div className="dicho" style={{ maxWidth: 592 }}><b>{voto === 0 ? "Correcto" : "Incorrecto"}</b><Html html={f.apuesta!.x} clase="aviso" /></div>}</div></>}
        {p.k === "explicacion" && <><p className="leer" style={{ marginBottom: 16 }}>Escribe la explicación sin mirar la ficha, como para alguien del trabajo que no conoce el tema.</p>{modelo ? <Explicacion ficha={f.id} m={modelo} /> : <Notas ficha={f.id} clase="explicacion" />}</>}
        {p.k === "cierre" && <Cierre f={f} voto={voto} alProblema={(n) => { ponProblema(n); pasa(pasos.findIndex((x) => x.k === "problemas")); }} />}
      </div>
    </div></div>
    <div className="entra" key={p.k}>
      {p.k === "figura" && <div className="escena"><div className="banda"><div className="ancho"><Figura nombre={f.figura!} cap={f.cap} /></div></div></div>}
      {p.s.map((s, k) => (s.completa ? <DemostracionPorPasos key={k} s={s} f={f} /> : <UnaSeccion key={k} s={s} f={f} />))}
    </div>
    {p.k === "cierre" && <><ContinuacionDeFicha f={f} /><SeccionSiguiente id={f.id} /></>}
    <div className="banda" style={{ paddingTop: 16 }}><div className="ancho fila">{i > 0 && <Boton onClick={() => pasa(i - 1)}>Paso anterior</Boton>}{i < pasos.length - 1 && <Boton principal disabled={p.k === "apuesta" && voto < 0} onClick={() => pasa(i + 1)}>{p.k === "apuesta" && voto < 0 ? "Elige una respuesta para seguir" : `Seguir: ${pasos[i + 1].t}`}</Boton>}</div></div>
  </article>;
}
