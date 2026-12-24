import { useEffect, useState, type ReactNode } from "react";
import { abreBuscador, Boton, ve } from "./piezas";

/* Una sola forma para lo que no se encuentra, lo que está vacío, lo que falló y lo que carga. */

/** Título, una frase con la causa y uno o dos botones: el camino más probable y, si ayuda, Buscar.
 *  Con `pagina` ocupa la pantalla entera. Sin ella va dentro de otra, y el título baja de nivel. */
export function Aviso({ titulo, causa, pagina, children }: { titulo: string; causa: ReactNode; pagina?: boolean; children?: ReactNode }) {
  const resto = <><p className="leer">{causa}</p>{children && <div className="fila">{children}</div>}</>;
  return pagina
    ? <div className="banda"><div className="ancho"><h1>{titulo}</h1><div className="intro sin-nada">{resto}</div></div></div>
    : <div className="sin-nada" role="status"><h3>{titulo}</h3>{resto}</div>;
}

/** Una dirección que no lleva a nada. El primer botón va a la lista donde sí está lo que existe. */
export const NoEncontrada = ({ titulo, causa, ruta = "/indice", rotulo = "Ir al índice" }: { titulo: string; causa: string; ruta?: string; rotulo?: string }) =>
  <Aviso pagina titulo={titulo} causa={causa}><Boton principal onClick={() => ve(ruta)}>{rotulo}</Boton><Boton onClick={abreBuscador}>Buscar</Boton></Aviso>;

/** Lo que se dice mientras algo carga. Aparece al pasar un segundo: antes de eso solo parpadearía. */
export function Espera({ children }: { children: ReactNode }) {
  const [ya, pon] = useState(false);
  useEffect(() => { const n = setTimeout(() => pon(true), 1000); return () => clearTimeout(n); }, []);
  return <p className="leer espera" role="status">{ya && children}</p>;
}
