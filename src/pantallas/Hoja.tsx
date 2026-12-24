import { useEffect, useRef, useState } from "react";
import { Boton } from "../comun/piezas";

type Trazo = [x: number, y: number, fuerza: number][];
/** Lo escrito queda mientras la app siga abierta. No se guarda en el avance ni se califica. */
const hojas = new Map<string, Trazo[]>();
const RENGLON = 32;

/** Una hoja rayada para resolver a mano. El lápiz y el ratón escriben; el dedo desplaza la página, salvo que se pida escribir con él. */
export function Hoja({ clave }: { clave: string }) {
  const [abierta, abre] = useState(() => Boolean(hojas.get(clave)?.length));
  return <div className="hoja"><Boton aria-expanded={abierta} onClick={() => abre(!abierta)}>{abierta ? "Ocultar la hoja" : "Hoja para resolver"}</Boton>{abierta && <Papel clave={clave} />}</div>;
}

function Papel({ clave }: { clave: string }) {
  const ref = useRef<HTMLCanvasElement>(null), trazos = useRef<Trazo[]>(hojas.get(clave) ?? []), actual = useRef<Trazo | null>(null), borrados = useRef<Trazo[]>([]), pinta = useRef(() => {});
  const [dedo, ponDedo] = useState(false), [cuantos, cuenta] = useState(trazos.current.length), [limpia, ponLimpia] = useState(false);
  const guarda = (l: Trazo[]) => { trazos.current = l; hojas.set(clave, l); cuenta(l.length); pinta.current(); };

  useEffect(() => {
    const k = ref.current!, c = k.getContext("2d")!, noche = matchMedia("(prefers-color-scheme:dark)");
    const dibuja = () => {
      const s = devicePixelRatio || 1, ancho = k.clientWidth, alto = k.clientHeight, e = getComputedStyle(k);
      if (k.width !== Math.round(ancho * s) || k.height !== Math.round(alto * s)) { k.width = Math.round(ancho * s); k.height = Math.round(alto * s); }
      c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, ancho, alto);
      c.strokeStyle = e.borderTopColor; c.lineWidth = 1;
      for (let y = RENGLON; y < alto; y += RENGLON) { c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(ancho, y + 0.5); c.stroke(); }
      c.strokeStyle = c.fillStyle = e.color; c.lineCap = c.lineJoin = "round";
      for (const t of trazos.current) {
        if (t.length === 1) { c.beginPath(); c.arc(t[0][0], t[0][1], 1.5, 0, 7); c.fill(); }
        for (let i = 1; i < t.length; i++) { c.beginPath(); c.lineWidth = 1 + 2.5 * t[i][2]; c.moveTo(t[i - 1][0], t[i - 1][1]); c.lineTo(t[i][0], t[i][1]); c.stroke(); }
      }
    };
    pinta.current = dibuja; dibuja();
    // En el iPad, sin esto Safari toma el trazo del lápiz para convertirlo en texto o mover la página.
    const quieta = (e: TouchEvent) => { if (actual.current) e.preventDefault(); }, mide = new ResizeObserver(dibuja);
    k.addEventListener("touchmove", quieta, { passive: false }); mide.observe(k); noche.addEventListener("change", dibuja);
    // El tema elegido en Ajustes se aplica después de este aviso.
    const tema = () => requestAnimationFrame(dibuja); addEventListener("tema", tema);
    return () => { k.removeEventListener("touchmove", quieta); mide.disconnect(); noche.removeEventListener("change", dibuja); removeEventListener("tema", tema); };
  }, []);

  const punto = (e: { clientX: number; clientY: number; pressure: number }): Trazo[number] => { const r = ref.current!.getBoundingClientRect(); return [e.clientX - r.left - 1, e.clientY - r.top - 1, e.pressure || 0.4]; };
  const baja = (e: React.PointerEvent) => {
    if ((e.pointerType === "touch" && !dedo) || e.button !== 0 || actual.current) return;
    e.preventDefault(); ref.current!.setPointerCapture(e.pointerId);
    actual.current = [punto(e)]; borrados.current = []; ponLimpia(false); guarda([...trazos.current, actual.current]);
  };
  const mueve = (e: React.PointerEvent) => { if (!actual.current) return; const l = e.nativeEvent.getCoalescedEvents?.() ?? []; for (const x of l.length ? l : [e.nativeEvent]) actual.current.push(punto(x)); pinta.current(); };
  const sube = () => { actual.current = null; };
  return <>
    <canvas ref={ref} role="img" aria-label="Hoja para escribir a mano" style={{ marginTop: 8, touchAction: dedo ? "none" : undefined }} onPointerDown={baja} onPointerMove={mueve} onPointerUp={sube} onPointerCancel={sube} />
    <div className="fila">
      <Boton disabled={!cuantos && !limpia} onClick={() => { if (limpia) { guarda(borrados.current); ponLimpia(false); } else guarda(trazos.current.slice(0, -1)); }}>Deshacer</Boton>
      <Boton disabled={!cuantos} onClick={() => { borrados.current = trazos.current; guarda([]); ponLimpia(true); }}>Limpiar</Boton>
      {navigator.maxTouchPoints > 0 && <Boton aria-pressed={dedo} onClick={() => ponDedo(!dedo)}>Escribir con el dedo</Boton>}
    </div>
    <p className="menor" style={{ marginTop: 8 }}>Lo escrito se borra al cerrar la app.</p>
  </>;
}
