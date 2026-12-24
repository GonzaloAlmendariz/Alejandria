import { useMemo } from "react";
import { SeccionSiguiente } from "../comun/FichaSiguiente";
import { Boton, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import { Figura } from "../figuras";
import type { Ficha as F, Seccion } from "../tipos";
import { Notas } from "./Notas";
import { UnaSeccion } from "./Secciones";

/** El mismo contenido, de a un paso: apuesta, figura, teoría, problemas y contarlo con tus palabras. */
export function Estudiar({ f, modos, migas }: { f: F; modos: React.ReactNode; migas: React.ReactNode }) {
  const [i, pon] = useRecuerdo("paso", 0), [voto, ponVoto] = useRecuerdo("voto", -1);
  const pasos = useMemo(() => {
    const S = (...t: string[]) => f.secciones.filter((x) => t.includes(x.tipo));
    return [f.apuesta && { t: "Apuesta", s: [] as Seccion[] }, f.figura && { t: "Figura", s: [] }, { t: "Idea y notación", s: S("idea", "notacion", "figura") }, { t: "Supuestos y teorema", s: S("supuestos", "teorema") }, { t: "Demostración", s: S("demostracion", "amano") }, { t: "Ejemplo", s: S("ejemplo") }, { t: "Problemas", s: S("problemas") }, { t: "Explicación propia", s: S("explica") }]
      .filter((x): x is { t: string; s: Seccion[] } => Boolean(x) && (["Apuesta", "Figura", "Explicación propia"].includes((x as { t: string }).t) || (x as { s: Seccion[] }).s.length > 0));
  }, [f]);
  const p = pasos[i], pasa = (n: number) => { pon(n); window.scrollTo({ top: 0 }); };
  const orden = useMemo(() => (f.apuesta?.o ?? []).map((_, k) => k).sort((a, b) => ((a + f.id.length) % 3) - ((b + f.id.length) % 3)), [f]);
  return <article data-ficha={f.id} data-modo="estudiar">
    <div className="banda" style={{ paddingBottom: 24 }}><div className="ancho">{migas}{modos}<h1>{f.titulo}</h1><p className="menor" style={{ margin: "16px 0 8px" }}>Paso {i + 1} de {pasos.length}: {p.t}</p><div className="pasos-estudio" aria-hidden="true">{pasos.map((_, k) => <i key={k} className={k <= i ? "hecho" : ""} />)}</div>
      {p.t === "Apuesta" && <><Html html={f.apuesta!.p} clase="entrada" /><div className="opciones">{orden.map((k) => <button key={k} type="button" className="b dos" disabled={voto >= 0} aria-pressed={voto === k} onClick={() => ponVoto(k)} dangerouslySetInnerHTML={{ __html: f.apuesta!.o[k] }} />)}</div><div aria-live="polite">{voto >= 0 && <div className="dicho" style={{ maxWidth: 592 }}><b>{voto === 0 ? "Bien" : "No es esa"}</b><Html html={`${voto === 0 ? "" : `La respuesta: ${f.apuesta!.o[0]}. `}${f.apuesta!.x}`} clase="aviso" /></div>}</div></>}
      {p.t === "Explicación propia" && <><p className="leer" style={{ marginBottom: 16 }}>Escribe la explicación sin mirar la ficha, como para alguien del trabajo que no conoce el tema.</p><Notas ficha={f.id} clase="explicacion" /></>}
    </div></div>
    {p.t === "Figura" && <div className="escena"><div className="banda"><div className="ancho"><Figura nombre={f.figura!} cap={f.cap} /></div></div></div>}
    {p.s.map((s, k) => <UnaSeccion key={k} s={s} f={f} />)}
    {i === pasos.length - 1 && <SeccionSiguiente id={f.id} />}
    <div className="banda" style={{ paddingTop: 16 }}><div className="ancho fila">{i > 0 && <Boton onClick={() => pasa(i - 1)}>Paso anterior</Boton>}{i < pasos.length - 1 && <Boton principal disabled={p.t === "Apuesta" && voto < 0} onClick={() => pasa(i + 1)}>{p.t === "Apuesta" && voto < 0 ? "Elige una respuesta para seguir" : `Seguir: ${pasos[i + 1].t}`}</Boton>}</div></div>
  </article>;
}
