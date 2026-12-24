import { useAvance } from "../avance/almacen";
import { dinamicas } from "../catalogo";
import { apuestas } from "../laboratorio/apuestas";
import { num } from "./numeros";

/** La dinámica que conviene hacer antes de leer la ficha. Si ya se hizo, su última apuesta. */
export function DinamicaAntes({ ficha }: { ficha: string }) {
  const { eventos } = useAvance(), d = dinamicas.find((x) => x.antes === ficha);
  if (!d) return null;
  const u = apuestas(eventos).filter((e) => e.dinamica === d.id).at(-1);
  return <aside className="antes-de-leer"><p className="rotulo">{u ? "Dinámica completada" : "Dinámica para antes de leer"}</p>
    <p><a href={`#/laboratorio/${d.id}`}>{d.titulo}</a></p>
    <p className="menor">{!u ? d.linea : d.apuesta.o ? (u.cerca ? "La apuesta fue correcta." : "La apuesta no fue correcta.") : `Apuesta: ${num(u.apuesta, 2)}. Resultado: ${num(u.real, Math.abs(u.real) < 5 ? 2 : 1)}.`}</p></aside>;
}
