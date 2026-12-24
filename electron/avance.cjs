"use strict";

/* El avance en disco. Lo usan la app de escritorio y el servidor de desarrollo.
 *
 * Cada evento es una línea JSON y los archivos solo crecen: nunca se reescribe
 * ni se borra una línea. Hay un archivo por aparato, para que iCloud no tenga
 * que mezclar dos escrituras, y dos copias: la carpeta elegida y una local.
 * Lo que falte en una se repone con la otra. */

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const ID = /^[A-Za-z0-9-]{8,64}$/;
const APARATO = /^[a-z0-9-]{4,40}$/;
const TIPOS = new Set(["respuesta", "abrio", "nota", "anula", "ajuste", "busqueda", "apuesta", "dinamica"]);
const MAX_EVENTO = 20_000;
const MAX_NOTA = 2_000_000; // una nota larga es de la persona: el tope solo frena un archivo que no es del avance
const MAX_LOTE = 5_000;

function carpetaSugerida(casa = os.homedir()) {
  const nube = path.join(casa, "Library", "Mobile Documents", "com~apple~CloudDocs");
  return path.join(fs.existsSync(nube) ? nube : path.join(casa, "Documents"), "Alejandría");
}

function eventoValido(e) {
  return Boolean(e) && typeof e === "object" && !Array.isArray(e)
    && e.v === 1 && typeof e.id === "string" && ID.test(e.id)
    && typeof e.aparato === "string" && APARATO.test(e.aparato)
    && Number.isFinite(e.t) && TIPOS.has(e.tipo)
    && JSON.stringify(e).length <= (e.tipo === "nota" ? MAX_NOTA : MAX_EVENTO);
}

function leeCarpeta(carpeta) {
  const eventos = new Map();
  let danadas = 0;
  if (!fs.existsSync(carpeta)) return { eventos, danadas };
  for (const nombre of fs.readdirSync(carpeta).filter((n) => /^avance.*\.jsonl$/.test(n)).sort()) {
    for (const linea of fs.readFileSync(path.join(carpeta, nombre), "utf8").split("\n")) {
      if (!linea.trim()) continue;
      try {
        const e = JSON.parse(linea);
        if (eventoValido(e)) { if (!eventos.has(e.id)) eventos.set(e.id, e); } else danadas += 1;
      } catch {
        danadas += 1; // una línea cortada por un apagón no arrastra a las demás
      }
    }
  }
  return { eventos, danadas };
}

/** Con el disco casi lleno, el sistema escribe una parte y no da error: se sigue hasta terminar o hasta que lo dé. */
function escribeTodo(fd, texto) {
  const b = Buffer.from(texto, "utf8");
  for (let i = 0; i < b.length;) {
    const n = fs.writeSync(fd, b, i, b.length - i);
    if (!n) throw new Error("No hay espacio en el disco.");
    i += n;
  }
}

function agrega(carpeta, eventos) {
  if (!eventos.length) return;
  fs.mkdirSync(carpeta, { recursive: true });
  const grupos = new Map();
  for (const e of eventos) grupos.set(e.aparato, [...(grupos.get(e.aparato) ?? []), e]);
  for (const [aparato, lista] of grupos) {
    const ruta = path.join(carpeta, `avance-${aparato}.jsonl`);
    let antes = "";
    if (fs.existsSync(ruta) && fs.statSync(ruta).size > 0) {
      const fd = fs.openSync(ruta, "r");
      const b = Buffer.alloc(1);
      fs.readSync(fd, b, 0, 1, fs.fstatSync(fd).size - 1);
      fs.closeSync(fd);
      if (b.toString() !== "\n") antes = "\n"; // la última línea quedó a medias
    }
    const fd = fs.openSync(ruta, "a");
    try {
      escribeTodo(fd, antes + lista.map((e) => JSON.stringify(e)).join("\n") + "\n");
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
  }
}

function creaAlmacen({ carpeta, espejo }) {
  let actual = carpeta;
  const lugares = () => [...new Set([actual, espejo].filter(Boolean))];

  /** Une las copias, repone lo que falte en cada una y devuelve todo. */
  function leer() {
    const copias = [];
    const errores = [];
    for (const lugar of lugares()) {
      try { copias.push({ lugar, ...leeCarpeta(lugar) }); } catch (e) { errores.push(`${lugar}: ${e.message}`); }
    }
    const union = new Map();
    for (const c of copias) for (const [id, e] of c.eventos) if (!union.has(id)) union.set(id, e);
    for (const c of copias) {
      try { agrega(c.lugar, [...union.values()].filter((e) => !c.eventos.has(e.id))); } catch (e) { errores.push(`${c.lugar}: ${e.message}`); }
    }
    return { carpeta: actual, eventos: [...union.values()], danadas: copias.reduce((s, c) => s + c.danadas, 0), errores };
  }

  /** Un registro que no se reconoce no detiene a los demás: queda fuera de `guardados` y el equipo que lo mandó lo conserva. */
  function guardar(recibidos) {
    const eventos = Array.isArray(recibidos) && recibidos.length <= MAX_LOTE ? recibidos.filter(eventoValido) : [];
    if (!eventos.length && recibidos?.length !== 0) throw new Error("El avance recibido no tiene la forma esperada.");
    const errores = [];
    let copias = 0;
    for (const lugar of lugares()) {
      try {
        const { eventos: ya } = leeCarpeta(lugar);
        const vistos = new Set(ya.keys());
        agrega(lugar, eventos.filter((e) => !vistos.has(e.id) && vistos.add(e.id)));
        copias += 1;
      } catch (e) { errores.push(`${lugar}: ${e.message}`); }
    }
    if (!copias) throw new Error(errores.join("; "));
    return { carpeta: actual, guardados: eventos.map((e) => e.id), errores };
  }

  return { leer, guardar, mudar(nueva) { actual = nueva; return leer(); }, get carpeta() { return actual; } };
}

module.exports = { carpetaSugerida, creaAlmacen, eventoValido };
