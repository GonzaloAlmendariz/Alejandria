import { aulas } from "./aulas";
import { revision } from "./base";
import { costos } from "./costos";
import { dosGrupos, dosMediciones } from "./diferencia";
import { fichaTecnica } from "./fichaTecnica";
import { informe } from "./informe";
import { intervalo } from "./intervalo";
import type { Modelo } from "./modelo";
import { programa } from "./programa";
import { regiones } from "./regiones";
import { resultado } from "./resultado";
import { sinSorteo } from "./sinSorteo";
import { sintesis } from "./sintesis";
import { tamano } from "./tamano";

/** Las guías que trabajan con datos propios, por su id. */
export const MODELOS: Record<string, Modelo> = {
  "cuanta-gente": tamano, "alumnos-aula": aulas, "entre-regiones": regiones, "escribir-ficha": fichaTecnica,
  "dos-grupos": dosGrupos, "dos-mediciones": dosMediciones, "explicar-intervalo": intervalo, funciono: programa,
  "revisar-base": revision, "sin-sorteo": sinSorteo,
  "comparar-costos": costos, "juntar-estudios": sintesis, "revisar-informe": informe, "resultado-esperado": resultado,
};
