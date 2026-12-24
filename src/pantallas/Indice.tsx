import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useAvance } from "../avance/almacen";
import { avanceDe } from "../avance/eventos";
import { creaBuscador } from "../buscador/buscar";
import { creaCoincide, creaFiltro, filtraSimbolos, type Simbolo } from "../buscador/filtro";
import { cargaSimbolos, fichas, guias, historias } from "../catalogo";
import { Aviso, Espera } from "../comun/Aviso";
import { Boton } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import { Capitulos, Letras, Lohr, Parecidas, seccionesLohr, Simbolos } from "./ListasIndice";

const LISTAS = [["capitulos", "Capítulos"], ["letras", "De la A a la Z"], ["simbolos", "Símbolos"], ["libro", "Secciones de Lohr"], ["hacer", "Guías de trabajo"], ["historias", "Historias"]] as const;
type Lista = (typeof LISTAS)[number][0];

const filtra = creaFiltro(fichas);
/** Se arma la primera vez que hace falta: solo si ninguna ficha tiene todas las palabras. */
let busca: ReturnType<typeof creaBuscador> | undefined;
const parecidas = (q: string) => (busca ??= creaBuscador(fichas))(q).hallazgos.slice(0, 7);

export function Indice() {
  const [ver, pon] = useRecuerdo<Lista>("orden", "capitulos", true), [filtro, ponFiltro] = useRecuerdo("filtro", ""), q = useDeferredValue(filtro).trim();
  const { eventos } = useAvance(), estados = useMemo(() => new Map(fichas.map((f) => [f.id, avanceDe(f.id, eventos, f.clases).estado])), [eventos]);
  const [signos, ponSignos] = useState<Simbolo[] | null>(null), [falla, ponFalla] = useState(0), pide = ver === "simbolos" || q !== "";
  useEffect(() => { if (pide && !signos) void cargaSimbolos().then((m) => ponSignos(m.default), () => ponFalla((n) => Math.max(1, n))); }, [pide, signos, falla]);
  const r = useMemo(() => {
    if (!q) return null;
    const firmes = filtra(q), coincide = creaCoincide(q), l = firmes.length ? firmes : parecidas(q);
    return { l, cercanas: !firmes.length && l.length > 0, hallo: new Map((firmes.length ? firmes : []).map((x) => [x.id, x.motivo])), coincide, guias: guias.filter((g) => coincide(g.titulo, ...g.preguntas)), historias: historias.filter((h) => coincide(h.titulo, h.linea, h.lugar)) };
  }, [q]);
  const simbolos = useMemo(() => (signos && q ? filtraSimbolos(signos, q) : signos ?? []), [signos, q]), secciones = useMemo(() => (r ? seccionesLohr(r.hallo, r.coincide) : seccionesLohr(null, () => true)), [r]);
  const cuantos: Record<Lista, number> | null = r && { capitulos: r.l.length, letras: r.l.length, simbolos: simbolos.length, libro: secciones.length, hacer: r.guias.length, historias: r.historias.length };
  const [dice, ponDice] = useState(""), n = cuantos?.[ver], rotulo = LISTAS.find(([k]) => k === ver)![1];
  // El lector de pantalla lo dice al dejar de escribir, no en cada letra.
  useEffect(() => { const t = setTimeout(() => ponDice(n === undefined ? "" : `${rotulo}: ${n} ${n === 1 ? "resultado" : "resultados"}`), 600); return () => clearTimeout(t); }, [n, rotulo, q]);
  const alPrimero = (e: React.KeyboardEvent) => { if (e.key !== "ArrowDown") return; const a = document.querySelector<HTMLElement>("#lista-indice a"); if (a) { e.preventDefault(); a.focus(); } };
  const conFichas = ver === "capitulos" || ver === "letras", gs = r ? r.guias : guias, hs = r ? r.historias : historias;
  return <div className="banda indice"><div className="ancho"><h1>Índice</h1>
    <label className="etiqueta">Filtrar<input className="campo" type="search" value={filtro} onChange={(e) => ponFiltro(e.target.value)} onKeyDown={alPrimero} /></label>
    <div className="fila listas" role="group" aria-label="Listas del índice">{LISTAS.map(([k, t]) => <Boton key={k} aria-pressed={ver === k} onClick={() => pon(k)}>{t}{cuantos && <span className="cuenta">{k === "simbolos" && !signos ? "" : cuantos[k]}</span>}</Boton>)}</div>
    <p className="oculto" role="status">{dice}</p>
    <div id="lista-indice">
      {n === 0 && (ver !== "simbolos" || signos) ? <Aviso titulo={`No hay resultados para "${q}"`} causa={LISTAS.some(([k]) => cuantos![k] > 0) ? "El texto aparece en otras listas." : "El texto tampoco aparece en las demás listas."}>{LISTAS.map(([k, t]) => cuantos![k] > 0 && <Boton key={k} onClick={() => pon(k)}>{t}: {cuantos![k]}</Boton>)}<Boton onClick={() => ponFiltro("")}>Quitar el filtro</Boton></Aviso>
        : r?.cercanas && conFichas ? <Parecidas l={r.l} estados={estados} />
        : ver === "capitulos" ? <Capitulos hallo={r?.hallo ?? null} estados={estados} />
        : ver === "letras" ? <Letras hallo={r?.hallo ?? null} coincide={r?.coincide ?? (() => true)} />
        : ver === "simbolos" ? (signos ? <Simbolos l={simbolos} filtrado={Boolean(r)} /> : falla ? <Aviso titulo="No se pudo abrir la lista de símbolos" causa="Las demás listas están disponibles."><Boton principal onClick={() => ponFalla(falla + 1)}>Reintentar</Boton></Aviso> : <Espera>Abriendo los símbolos.</Espera>)
        : ver === "libro" ? <Lohr l={secciones} filtrado={Boolean(r)} />
        : ver === "hacer" ? <ul className="lista" style={{ marginTop: 24 }}>{gs.map((g) => <li key={g.id}><a className="item" href={`#/guia/${g.id}`}><b>{g.titulo}</b><span className="r">{g.preguntas[0]}</span><span className="menor">{g.pasos.length} pasos</span></a></li>)}{!r && <li><a className="item" href="#/formulario"><b>Formulario para imprimir</b><span className="r">Nombre, fórmula y límite principal de las fichas elegidas</span><span className="menor">Hoja A4</span></a></li>}</ul>
        : <ul className="lista" style={{ marginTop: 24 }}>{hs.map((h) => <li key={h.id}><a className="item" href={`#/historia/${h.id}`}><b>{h.titulo}</b><span className="r">{h.linea}</span><span className="menor">{h.cuando}<br />{h.lugar}</span></a></li>)}</ul>}
    </div>
  </div></div>;
}
