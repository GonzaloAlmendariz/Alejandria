import { useEffect, useRef } from "react";
import type { Figura as Hace } from "./kit";

/** Cada figura vive en el módulo de su capítulo y se carga cuando hace falta. */
const MODULOS = import.meta.glob<Record<string, Hace>>("./cap*.ts");
/** Un recorrido es una figura por pasos con su propia fórmula. Se llama `recorrido-x` y vive en `recorridos/x.ts`. */
const RECORRIDOS = import.meta.glob<{ figura: Hace }>("./recorridos/*.ts");
export const esRecorrido = (nombre: string) => nombre.startsWith("recorrido-");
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
  useEffect(() => {
    const raiz = ref.current!;
    let fuera = false, quita = () => {};
    const n = String(cap).padStart(2, "0"), llega = esRecorrido(nombre) ? RECORRIDOS[`./recorridos/${nombre.slice(10)}.ts`]?.().then((m) => m.figura) : MODULOS[`./cap${n}.ts`]?.().then((m) => m[camel(nombre)]);
    void llega?.then((hace) => {
      if (fuera) return;
      if (!hace) throw new Error(`No existe la figura ${nombre} del capítulo ${cap}`);
      quita = monta(raiz, hace);
    });
    return () => { fuera = true; quita(); };
  }, [nombre, cap]);
  return <div className="figura" data-figura={nombre} ref={ref} />;
}
