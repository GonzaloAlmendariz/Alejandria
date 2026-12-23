import { useEffect, useRef } from "react";
import type { Caja, Figura as Hace } from "./kit";

/** Cada figura vive en el módulo de su capítulo y se carga cuando hace falta. */
const MODULOS = import.meta.glob<Record<string, Hace>>("./cap*.ts");
const camel = (s: string) => s.replace(/-(\w)/g, (_, l: string) => l.toUpperCase());

export function Figura({ nombre, cap }: { nombre: string; cap: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const raiz = ref.current!;
    let fuera = false;
    const dibujos: (() => void)[] = [], salidas: (() => void)[] = [];
    let ancho = 0;
    const mira = new ResizeObserver(() => { if (Math.abs(raiz.clientWidth - ancho) > 1) { ancho = raiz.clientWidth; dibujos.forEach((f) => f()); } });
    const caja: Caja = { raiz, dibuja: (f) => { dibujos.push(f); f(); }, alSalir: (f) => salidas.push(f) };
    const n = String(cap).padStart(2, "0");
    void MODULOS[`./cap${n}.ts`]?.().then((m) => {
      if (fuera) return;
      const hace = m[camel(nombre)];
      if (!hace) throw new Error(`No existe la figura ${nombre} del capítulo ${cap}`);
      raiz.innerHTML = "";
      hace(caja);
      ancho = raiz.clientWidth;
      mira.observe(raiz);
    });
    return () => { fuera = true; mira.disconnect(); salidas.forEach((f) => f()); raiz.innerHTML = ""; };
  }, [nombre, cap]);
  return <div className="figura" data-figura={nombre} ref={ref} />;
}
