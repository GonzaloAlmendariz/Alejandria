export type Lado = { tipo: "usa" | "casas" | "nota" | "cuenta"; titulo: string; html: string; ficha?: string; /** El resultado de esa ficha que se usa, o "ficha" si no está enunciado allí. */ que?: string };
export type Parte = { titulo: string; html: string; lados: Lado[] };
export type Problema = {
  titulo: string; html: string; respuesta?: { valor: number; tol: number; dice: string; /** "%", "soles", "puntos"... Se ve dentro del campo. */ unidad?: string }; errores: { valor: number; dice: string; /** Nombre del error en un ejercicio con números que cambian. */ id?: string; /** Uno de src/ejercicios/familias.mjs. */ familia?: string }[];
  opciones?: { html: string; dice: string }[]; /** En qué orden se muestran, si no se mezclan. */ orden?: number[]; /** Uno de src/ejercicios/gemelos.mjs. */ gemelo?: string; pistas: string[]; solucion: string;
  /** De dónde salen los datos que el enunciado da por sabidos: "p1", "ejemplo"... */
  /** Los datos que el problema da por sabidos. */ datos?: string; contexto?: string[];
};
export type TipoSeccion = "idea" | "notacion" | "supuestos" | "teorema" | "demostracion" | "amano" | "ejemplo" | "problemas" | "novale" | "r" | "informe" | "lecturas" | "explica" | "figura";
export type Seccion = { tipo: TipoSeccion; titulo: string; html: string; filas?: [string, string, string][]; previas?: [string, string, string][]; lados?: Lado[]; partes?: Parte[]; problemas?: Problema[]; figura?: string; /** Con qué comparar la explicación propia. */ modelo?: Modelo; /** En Estudiar, la demostración va de a un paso y esto se responde antes del último. */ completa?: Completa; /** El mismo cálculo del ejemplo, con pasos en blanco. */ repite?: Repite };
export type Completa = { html: string; opciones: { html: string; dice: string }[] };
/** La primera columna es el ejemplo. Una celda con `valor` se pide; las demás se ven. */
export type Celda = { ve: string; valor?: number; tol?: number; errores?: { valor: number; dice: string }[] };
export type Repite = { filas: { nombre: string; /** El nombre sin fórmulas, para el lector de pantalla. */ llano: string; /** Qué cuenta se hace. Los datos no lo llevan. */ como?: string; celdas: Celda[] }[] };
export type Modelo = { pregunta: string; html: string; ideas: string[]; falta: string };
export type Base = {
  id: string; cap: number; completa: boolean; titulo: string; necesita: string[]; mejor: string[]; en: string; simbolos: string[]; alias: string[]; preguntas: string[];
  borrador?: boolean; falta?: string; respuesta: string; respuestaLlana: string; figura?: string; calculadora?: string; ejercicios: string[]; lohr: string[];
};
export type Resumen = Base & { escrita: boolean; /** Las fichas que menciona su demostración. */ cita: string[]; /** Palabras para buscarla que no son su nombre. */ cotidianas: string[]; /** Cómo se escribe su fórmula en libros y en R. */ formas: string[]; /** Las funciones de su código de R. */ funciones: string[]; clases: number; /** De qué familia es cada error previsto: "agrupados-p1:1.48". */ familias?: Record<string, string>; partes: TipoSeccion[]; problemas: string[] };
export type Ficha = Base & { formula: string; apuesta: { p: string; o: string[]; x: string } | null; confunde: { con: string; dice: string }[]; /** Lo que otras fichas dicen de esta al compararse. */ comparada: { de: string; dice: string }[]; secciones: Seccion[] };
/** Las cuatro partes del temario. Cada capítulo dice en su archivo a cuál pertenece. */
export type ClaveParte = "estadistica" | "muestreo" | "impacto" | "matematica";
export type Capitulo = {
  n: number; titulo: string; parte: ClaveParte; pregunta: string; texto: string; entrada: { ficha: string; p: string; o: string[]; x: string }[];
  secciones: ({ tipo: "texto"; titulo: string; html: string; margen: { titulo: string; html: string }[] } | { tipo: "figura"; titulo: string; figura: string; html: string; margen: [] })[];
};
/** Una palabra que nombra varias cosas, con la ficha de cada una. */
export type Sentidos = { palabras: string[]; sentidos: { ficha: string; dice: string }[] };
export type Guia = { id: string; titulo: string; preguntas: string[]; html: string; pasos: { titulo: string; html: string; calculadora?: { cual: string; datos: Record<string, string> }; copia?: string; /** Los campos de la guía que se llenan en este paso. */ campos?: string[] }[]; /** El código de R de la tarea completa. */ codigo?: string };
export type Historia = { id: string; titulo: string; anio: number; cuando: string; lugar: string; capitulos: number[]; fichas: string[]; linea: string; html: string; /** Figura que va después del relato. */ figura?: "tazas" | "snow"; /** Lo que se lee después de comparar en la figura. */ resultado?: string; queda: string; duda: { titulo: string; html: string }; fuentes: string };
export type Dinamica = {
  id: string; titulo: string; capitulo: number; fichas: string[]; linea: string; html: string; despues: string; senal: string; gemelo: Problema;
  /** La ficha que conviene leer después de esta dinámica: Estudiar la ofrece al comienzo. */
  antes?: string;
  /** Con `o`, se elige una opción y la primera es la correcta. Sin `o`, se escribe un número. */
  /** Casos para la segunda apuesta: dónde van los mandos, en su orden, y qué cambia. */
  segunda: { mandos: (number | null)[]; dice: string }[];
  apuesta: { p: string; unidad: string; o?: string[]; min: number; max?: number; rangos: { de: number; a: number; dice: string; /** Con qué decisiones vale. Si falta, con todas. */ solo?: string[] }[] };
};
