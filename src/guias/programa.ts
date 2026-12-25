import type { Campo, Datos, Modelo } from "./modelo";

const op = (r: string, nota: string, ve: Campo["ve"], ...o: [string, string][]): Campo => ({ r, de: "", nota: `Fuente del dato: ${nota}`, ve, opciones: o.map(([v, r]) => ({ v, r })) });
const es = (k: string, v: string) => (x: Datos) => x[k] === v;
const inscripcion = es("entrada", "inscripcion");
const campos: Record<string, Campo> = {
  entrada: op("Entrada al programa", "reglamento o bases de la convocatoria.", undefined, ["sorteo", "Por sorteo"], ["corte", "Por un corte de puntaje, edad o ubicación"], ["etapas", "Por etapas, hasta llegar a todos"], ["inscripcion", "Por inscripción o decisión de alguien"], ["todos", "Todos al mismo tiempo"]),
  serie: op("Mediciones anteriores", "registros mensuales o trimestrales, como atenciones, ventas o denuncias.", es("entrada", "todos"), ["si", "Muchas, antes y después"], ["no", "Pocas o ninguna"]),
  sorteado: op("Unidad sorteada", "acta del sorteo.", es("entrada", "sorteo"), ["personas", "Personas u hogares"], ["grupos", "Grupos enteros, como colegios o comunidades"]),
  cumplio: op("Participación", "padrón de elegidos y registro de participantes.", (x) => x.entrada === "sorteo" && !!x.sorteado, ["si", "Todos los elegidos y nadie más"], ["no", "Con excepciones"]),
  corte: op("Cumplimiento del corte", "padrón con el dato del corte y registro de participantes.", es("entrada", "corte"), ["si", "En todos los casos"], ["no", "Con excepciones"]),
  orden: op("Orden de las etapas", "cronograma de implementación.", es("entrada", "etapas"), ["sorteo", "Por sorteo"], ["otro", "Por otro criterio"]),
  previos: op("Datos de antes del programa", "línea de base, censos o registros administrativos.", (x) => x.entrada === "etapas" && x.orden === "otro", ["si", "Disponibles"], ["no", "No hay"]),
  datos: op("Datos disponibles", "línea de base, censos o registros administrativos.", inscripcion, ["ambos", "De antes y de un grupo que no participó"], ["grupo", "Solo de un grupo que no participó"], ["nada", "Solo de los participantes"]),
  lugares: op("Lugares atendidos", "registro de lugares atendidos.", (x) => inscripcion(x) && x.datos === "ambos", ["pocos", "Uno o muy pocos"], ["muchos", "Muchos"]),
  impulso: op("Impulso externo a participar", "historia del programa: invitaciones, distancia, cupos por zona.", (x) => inscripcion(x) && x.datos === "grupo", ["si", "Hay uno que no influye en el resultado por otra vía"], ["no", "No hay o no se sabe"]),
};

type Metodo = [titulo: string, comparacion: string, supuesto: string, alcance: string, fichas: string[], texto: string];
const GRUPO = "El colegio o la comunidad. Con pocos grupos sorteados, el margen es amplio aunque haya muchas personas.";
export const METODOS: Record<string, Metodo> = {
  sorteo: ["Comparación por sorteo", "Todos los elegidos con todos los no elegidos.", "El sorteo se respetó y el programa no llegó a los demás.", "Cada persona u hogar.", ["sorteo", "derrames"], "El programa se asignó por sorteo entre [personas u hogares]. Se comparó a todos los elegidos con todos los no elegidos."],
  oferta: ["Efecto de la oferta", "Todos los elegidos con todos los no elegidos, hayan participado o no. Quitar a quienes no participaron anula el sorteo.", "Para pasar al efecto de participar, ser elegido solo influye a través del programa.", "Cada persona u hogar.", ["ofrecido", "iv"], "El programa se ofreció por sorteo. Se estimó el efecto de ofrecerlo, comparando a todos los elegidos con todos los no elegidos, hayan participado o no."],
  grupos: ["Sorteo de grupos", "Los grupos elegidos con los no elegidos.", "El sorteo se respetó y no hubo contacto entre grupos.", GRUPO, ["sortear-manzanas", "deff"], "El programa se asignó por sorteo entre [número] [colegios o comunidades]. El error se calculó a nivel de [colegio o comunidad], que es la unidad sorteada."],
  ofertaGrupos: ["Efecto de la oferta, por grupos", "Los grupos elegidos con los no elegidos, hayan participado o no.", "El sorteo se respetó y no hubo contacto entre grupos.", GRUPO, ["sortear-manzanas", "ofrecido"], "El programa se ofreció por sorteo a [número] [colegios o comunidades]. Se estimó el efecto de ofrecerlo, con el error calculado a nivel de [colegio o comunidad]."],
  corte: ["Regresión discontinua", "Quienes quedaron apenas a cada lado del corte.", "Nadie pudo cambiar su puntaje, edad o ubicación para entrar, y nada más cambia en ese corte.", "Las personas cercanas al corte. El resultado vale para ellas.", ["rd"], "El programa se asignó por [puntaje, edad o ubicación], con un corte en [valor]. Se comparó a quienes quedaron cerca del corte. El resultado vale para ese grupo."],
  corteDifuso: ["Discontinuidad difusa", "El salto del resultado en el corte, dividido entre el salto de la participación.", "Pasar el corte solo influye a través del programa y nadie cambió su dato para entrar.", "Las personas cercanas al corte que entraron por pasarlo.", ["filtraciones", "iv"], "El programa se asignó por [puntaje, edad o ubicación], con un corte en [valor] que no se cumplió en todos los casos. El resultado vale para quienes entraron por pasar el corte."],
  turno: ["Sorteo del orden de entrada", "Quienes ya entraron con quienes todavía esperan.", "Esperar el turno no cambió la conducta de quienes esperaban.", "La unidad sorteada: persona, colegio o comunidad. La comparación termina cuando entra el último grupo.", ["por-fases", "sorteo"], "El orden de entrada al programa se sorteó. Se comparó a quienes ya habían entrado con quienes todavía no."],
  etapas: ["Diferencias en diferencias por etapas", "Cada grupo que entra con los que todavía no entran.", "Sin el programa, los grupos habrían cambiado igual.", "El grupo que entró en cada etapa. La regresión habitual también usa como comparación a quienes ya entraron y puede dar un resultado equivocado.", ["prohibidas", "paralelas"], "El programa se aplicó por etapas. Cada grupo se comparó con los que todavía no lo habían recibido, bajo el supuesto de que sin el programa habrían cambiado igual."],
  did: ["Diferencias en diferencias", "El cambio de quienes participaron con el cambio de quienes no.", "Sin el programa, los dos grupos habrían cambiado igual.", "El lugar donde se aplicó el programa, no cada persona.", ["did", "paralelas", "aguanta"], "El programa no se asignó por sorteo. Se comparó el cambio de los participantes con el de un grupo que no lo recibió, bajo el supuesto de que sin el programa ambos habrían cambiado igual."],
  sintetico: ["Control sintético", "El lugar con una combinación de otros que siguió su misma evolución antes del programa.", "Esa combinación habría seguido igual y nada más ocurrió solo en ese lugar.", "El lugar. Hacen falta varios años de datos previos.", ["sintetico"], "El programa se aplicó en [lugar]. Se comparó con una combinación ponderada de otros lugares que siguió la misma evolución antes del programa."],
  iv: ["Variable instrumental", "Quienes recibieron el impulso con quienes no.", "El impulso solo influye en el resultado a través de la participación. Los datos no lo demuestran.", "Quienes participaron por el impulso.", ["iv", "debil"], "Se usó [impulso] como variable instrumental. El resultado vale para quienes participaron por ese motivo."],
  emparejar: ["Emparejamiento y ponderación", "Participantes con personas parecidas en lo que se midió antes del programa.", "Se midió todo lo que influye en participar y en el resultado. Es el supuesto más difícil de aceptar.", "Cada persona, solo donde hay parecidos en los dos grupos.", ["emparejar", "sesgo-seleccion"], "El programa no se asignó por sorteo. Se comparó a los participantes con personas parecidas en [características medidas]. El resultado puede tener sesgo por características no medidas."],
  faltaHistoria: ["Sin comparación confiable", "No hay datos previos ni un orden al azar.", "Haría falta suponer que los grupos eran iguales antes de empezar.", "Conviene buscar registros anteriores: censos, padrones, notas escolares.", ["metodos"], "El programa se aplicó por etapas y no hay datos previos. No se puede separar su efecto de las diferencias que ya existían entre los grupos."],
  interrumpida: ["Serie de tiempo interrumpida", "Lo que ocurrió con lo que anunciaba la tendencia anterior.", "La tendencia habría seguido igual y nada más cambió en esa fecha.", "El país o la región. Hacen falta muchas mediciones antes y después, por ejemplo mensuales.", ["series-interrumpidas"], "El programa llegó a todos en la misma fecha. Se comparó lo que ocurrió con la tendencia de [número] mediciones previas, bajo el supuesto de que sin el programa habría continuado."],
  sinGrupo: ["Sin grupo de comparación", "Con estos datos no hay con quién comparar.", "Un antes y después supone que nada más cambió en ese tiempo.", "Conviene buscar un lugar sin el programa, un impulso a participar o registros de otros años.", ["contrafactual", "metodos"], "No hubo un grupo sin el programa. Los datos describen un cambio y no permiten atribuirlo al programa."],
};
const METODO: Record<string, (x: Datos) => string> = {
  sorteo: (x) => (x.sorteado === "personas" ? (x.cumplio === "si" ? "sorteo" : "oferta") : x.cumplio === "si" ? "grupos" : "ofertaGrupos"),
  corte: (x) => (x.corte === "si" ? "corte" : "corteDifuso"),
  etapas: (x) => (x.orden === "sorteo" ? "turno" : x.previos === "si" ? "etapas" : "faltaHistoria"),
  inscripcion: (x) => (x.datos === "ambos" ? (x.lugares === "pocos" ? "sintetico" : "did") : x.datos === "nada" ? "sinGrupo" : x.impulso === "si" ? "iv" : "emparejar"),
  todos: (x) => (x.serie === "si" ? "interrumpida" : "sinGrupo"),
};

export const programa: Modelo = {
  campos,
  hace: (_, x) => {
    const falta = Object.entries(campos).find(([k, c]) => (c.ve?.(x) ?? true) && !x[k]);
    if (falta) return `Falta: ${falta[1].r}.`;
    const [titulo, comparacion, supuesto, alcance, fichas, texto] = METODOS[METODO[x.entrada](x)];
    return { cifras: [], titulo, partes: [{ r: "Comparación", t: comparacion }, { r: "Supuesto", t: supuesto }, { r: "Unidad de análisis y alcance", t: alcance }], fichas, texto };
  },
};
