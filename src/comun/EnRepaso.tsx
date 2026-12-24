import { anota, useAvance } from "../avance/almacen";
import { avanceDe, ESCALERA } from "../avance/eventos";
import { diasAbierta, fecha, fichasDe, quitadas } from "../avance/repaso";
import { guias, porId } from "../catalogo";
import { Boton, ve } from "./piezas";
import { useHoy } from "./ritmo";
import { Sugerencia } from "./Sugerencia";

/** Días distintos en que se abre una ficha antes de sugerir que entre al repaso. */
const DIAS = 3;

/** Al pie de los problemas de una ficha: cuándo vuelve y cómo agregarla o quitarla del repaso. */
export function EnRepaso({ id }: { id: string }) {
  const { eventos } = useAvance(), hoy = useHoy(), a = avanceDe(id, eventos, porId.get(id)!.clases), dentro = a.debe !== null, dias = diasAbierta(id, eventos);
  const pon = (valor: "dentro" | "fuera" | "") => anota({ tipo: "ajuste", clave: `repaso:${id}`, valor });
  return <div className="banda"><div className="ancho">
    <Sugerencia oferta={!dentro && a.ultimo === null && dias >= DIAS && !quitadas(eventos).includes(id) ? { clave: `repaso:${id}`, propone: "Agregar esta ficha al repaso", motivo: `Abierta en ${dias} días distintos, sin problemas respondidos.`, boton: "Agregar", acepta: () => pon("dentro"), hecho: `Ficha agregada. Su primer problema sale en ${ESCALERA[0]} días.`, deshace: () => pon("") } : null} />
    <div className="en-repaso"><p className="menor" role="status">{!dentro ? "Fuera del repaso" : a.debe! <= hoy ? "Repaso pendiente" : `Próximo repaso: ${fecha(a.debe!)}`}</p><Boton onClick={() => pon(dentro ? "fuera" : "dentro")}>{dentro ? "Quitar del repaso" : "Agregar al repaso"}</Boton></div>
  </div></div>;
}

/** Al pie de una guía. */
export function RepasoDeGuia({ g }: { g: (typeof guias)[number] }) {
  return fichasDe(g).some((x) => porId.get(x)?.escrita) ? <div className="en-repaso" style={{ marginTop: 48 }}><Boton onClick={() => ve(`/repaso/${g.id}`)}>Repasar las fichas de esta guía</Boton><span className="menor">Un problema por cada ficha abierta</span></div> : null;
}
