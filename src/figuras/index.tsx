import { useLayoutEffect, useRef } from "react";
import type { Figura as Hace } from "./kit";

/** Cada figura vive en el módulo de su capítulo y se carga cuando hace falta. */
const MODULOS = import.meta.glob<Record<string, Hace>>("./cap*.ts");
const nn = (cap: number) => `./cap${String(cap).padStart(2, "0")}.ts`, cargados = new Map<number, Record<string, Hace>>();
/** Trae las figuras de un capítulo. Si ya están cuando se abre la ficha, se dibujan en el primer cuadro y nada se mueve después. */
export const traeFiguras = async (cap: number) => { const m = await MODULOS[nn(cap)]?.(); if (m) cargados.set(cap, m); return m; };
const camel = (s: string) => s.replace(/-(\w)/g, (_, l: string) => l.toUpperCase());

/** Monta una figura en `raiz` y devuelve cómo quitarla. */
export function monta(raiz: HTMLElement, hace: Hace) {
  const dibujos: (() => void)[] = [], salidas: (() => void)[] = [];
  raiz.innerHTML = "";
  hace({ raiz, dibuja: (f) => { dibujos.push(f); f(); }, alSalir: (f) => salidas.push(f) });
  let ancho = raiz.clientWidth;
  const mira = new ResizeObserver(() => { if (Math.abs(raiz.clientWidth - ancho) > 1) { ancho = raiz.clientWidth; dibujos.forEach((f) => f()); } });
  mira.observe(raiz);
  return () => { mira.disconnect(); salidas.forEach((f) => f()); raiz.innerHTML = ""; };
}

export function Figura({ nombre, cap }: { nombre: string; cap: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const raiz = ref.current!;
    let fuera = false, quita = () => {};
    const pone = (m?: Record<string, Hace>) => {
      if (fuera || !m) return;
      const hace = m[camel(nombre)];
      if (!hace) throw new Error(`No existe la figura ${nombre} del capítulo ${cap}`);
      quita = monta(raiz, hace);
    };
    const ya = cargados.get(cap);
    if (ya) pone(ya); else void traeFiguras(cap).then(pone);
    return () => { fuera = true; quita(); };
  }, [nombre, cap]);
  return <div className="figura" data-figura={nombre} ref={ref} />;
}
