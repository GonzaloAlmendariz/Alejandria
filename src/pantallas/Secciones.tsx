import { useEffect, useRef } from "react";
import { parteDe, porId } from "../catalogo";
import { Notacion } from "../comun/Notacion";
import { Boton, Html, llano, ve } from "../comun/piezas";
import { seMuestra } from "../ejercicios/variantes";
import { esRecorrido, Figura } from "../figuras";
import type { Ficha as F, Lado, Parte, Seccion } from "../tipos";
import { NotaPaso } from "./NotaPaso";
import { Repite } from "./Repite";
import { ConVariantes, UnProblema } from "./Problemas";
import { Pasos } from "./Significado";

export const nombre = (id: string) => porId.get(id)?.titulo ?? id;

const Lados = ({ l, children }: { l: Lado[]; children?: React.ReactNode }) => <aside>{l.map((x, i) => <div key={i} className={`lado l-${x.tipo}`}><Html html={x.titulo} como="h4" clase="" /><Html html={x.html} clase="" />{x.ficha && (x.que === "ficha" ? <Boton onClick={() => ve(`/ficha/${x.ficha}`)}>{nombre(x.ficha)}</Boton> : <Boton data-regla={x.ficha} data-cita={x.que} aria-label={`${nombre(x.ficha)}, ver la regla`}>{nombre(x.ficha)}</Boton>)}</div>)}{children}</aside>;
const Paso = ({ p, en, ficha }: { p: Parte; en: string; ficha: string }) => { const titulo = llano(p.titulo); return <section className="paso" data-titulo-paso={titulo}><div><Html html={p.titulo} como="h3" clase="" /><Html html={p.html} /></div><Lados l={p.lados}><NotaPaso key={`${ficha} ${titulo}`} ficha={ficha} paso={{ en, titulo }} /></Lados></section>; };
const Libre = ({ s }: { s: Seccion }) => (s.html || s.lados?.length ? <div className="paso libre"><Html html={s.html} /><Lados l={s.lados ?? []} /></div> : null);

/** Las partes de un teorema, en columnas. La que lleva una fórmula larga se ensancha y las demás ceden sitio. Si aun así no caben, hay menos columnas. */
function Tres({ partes }: { partes: Parte[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = ref.current!;
    let ancho = 0;
    const reparte = () => {
      t.style.gridTemplateColumns = "";
      const n = getComputedStyle(t).gridTemplateColumns.split(" ").length, cols = [...t.children] as HTMLElement[];
      for (let k = Math.min(n, cols.length); k > 0; k--) {
        if (k < n) t.style.gridTemplateColumns = `repeat(${k},minmax(0,1fr))`;
        // Lo que mide la fórmula más ancha de cada columna.
        const mide = Array<number>(k).fill(0);
        cols.forEach((c, i) => c.querySelectorAll(".katex-display .katex-html").forEach((e) => { const b = [...e.children].map((x) => x.getBoundingClientRect()); mide[i % k] = Math.max(mide[i % k], Math.ceil(Math.max(...b.map((x) => x.right)) - Math.min(...b.map((x) => x.left))) + 6); }));
        const sitio = t.clientWidth - parseFloat(getComputedStyle(t).columnGap) * (k - 1), fijas = new Set<number>();
        const resto = () => (sitio - [...fijas].reduce((a, i) => a + mide[i], 0)) / (k - fijas.size);
        // Al ensanchar una, las demás se angostan y otra puede dejar de caber: se repasa hasta que no cambie.
        for (let i = 0; i < k; i++) if (!fijas.has(i) && mide[i] > resto()) { fijas.add(i); i = -1; }
        if (!fijas.size) return;
        // Ninguna columna queda más angosta que 220 px, para que su texto se pueda leer.
        if (fijas.size < k && resto() >= 220) { t.style.gridTemplateColumns = mide.map((x, i) => (fijas.has(i) ? `${x}px` : "minmax(0,1fr)")).join(" "); return; }
      }
    };
    const mira = new ResizeObserver(() => { if (Math.abs(t.clientWidth - ancho) > 1) { ancho = t.clientWidth; reparte(); } });
    mira.observe(t);
    document.fonts.addEventListener("loadingdone", reparte);
    return () => { mira.disconnect(); document.fonts.removeEventListener("loadingdone", reparte); };
  }, [partes]);
  return <div ref={ref} className="tres">{partes.map((p, i) => <div key={i}><Html html={p.titulo} como="h3" clase="" /><Html html={p.html} /></div>)}</div>;
}

export function UnaSeccion({ s, f }: { s: Seccion; f: F }) {
  const id = `s-${s.tipo}`;
  if (s.tipo === "figura" && esRecorrido(s.figura!)) return <section className="recorrido"><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /></div></div><Figura nombre={s.figura!} cap={f.cap} /></section>;
  if (s.tipo === "figura") return <section className="escena"><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /><Figura nombre={s.figura!} cap={f.cap} /></div></div></section>;
  if (s.tipo === "teorema") {
    const letra = /^[a-e]\. /, dentro = (s.partes ?? []).filter((p) => letra.test(p.titulo)), fuera = (s.partes ?? []).filter((p) => !letra.test(p.titulo));
    return <section id={id}><div className={`teorema ${parteDe(f.cap).clave}`}><div className="banda"><div className="ancho"><h2>Teorema</h2><Html html={s.html} />{dentro.length > 0 && <Tres partes={dentro} />}</div></div></div>
      {(fuera.length > 0 || (s.lados?.length ?? 0) > 0) && <div className="banda"><div className="ancho">{(s.lados?.length ?? 0) > 0 && <Lados l={s.lados!} />}{fuera.map((p, i) => <Paso key={i} p={p} en={s.tipo} ficha={f.id} />)}</div></div>}</section>;
  }
  if (s.tipo === "problemas") {
    const varia = f.ejercicios.filter(seMuestra), base = s.problemas!.length;
    return <section id={id} className="prob"><div className="banda"><div className="ancho"><h2>Problemas</h2><Html html={s.html} /><ol className="pro">{s.problemas!.map((p, i) => <UnProblema key={i} p={p} n={i + 1} ficha={f.id} clave={`${f.id}-p${i + 1}`} />)}{varia.map((e, i) => <ConVariantes key={e} id={e} ficha={f.id} n={base + i + 1} />)}</ol></div></div></section>;
  }
  return <section id={id} className="banda"><div className="ancho"><h2>{s.titulo}</h2>
    {s.tipo === "notacion" ? <><div style={{ marginTop: 16 }}><Html html={s.html} /></div><Notacion s={s} /><p className="menor" style={{ marginTop: 16 }}>Al tocar un símbolo en cualquier fórmula se ve su significado.</p></>
      : s.lados?.length ? <Libre s={s} /> : <div style={{ marginTop: 16 }}><Html html={s.html} /></div>}
    {s.partes?.map((p, i) => <Paso key={i} p={p} en={s.tipo} ficha={f.id} />)}{s.tipo === "demostracion" && (s.partes?.length ?? 0) > 1 && <Pasos titulos={s.partes!.map((p) => p.titulo)} />}
    {s.repite && <Repite key={f.id} c={s.repite} ficha={f.id} />}</div></section>;
}
