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
  const errores = [];
  let danadas = 0;
  if (!fs.existsSync(carpeta)) return { eventos, danadas, errores };
  for (const nombre of fs.readdirSync(carpeta).filter((n) => /^avance.*\.jsonl$/.test(n)).sort()) {
    let texto;
    try { texto = fs.readFileSync(path.join(carpeta, nombre), "utf8"); } catch (e) { errores.push(`No se pudo leer el archivo ${nombre}. ${explica(e)}`); continue; } // los demás sí se leen
    for (const linea of texto.split("\n")) {
      if (!linea.trim()) continue;
      try {
        const e = JSON.parse(linea);
        if (eventoValido(e)) { if (!eventos.has(e.id)) eventos.set(e.id, e); } else danadas += 1;
      } catch {
        danadas += 1; // una línea cortada por un apagón no arrastra a las demás
      }
    }
  }
  return { eventos, danadas, errores };
}

const CAUSAS = {
  EACCES: "La Mac no dio permiso para usarla. Se cambia en Ajustes del Sistema, Privacidad y seguridad, Archivos y carpetas.",
  ENOSPC: "No hay espacio en el disco.",
  ENOTDIR: "En ese lugar no hay una carpeta.",
  ENOENT: "No se encuentra.",
  EROFS: "Está protegida contra escritura.",
};
CAUSAS.EPERM = CAUSAS.EACCES; CAUSAS.EEXIST = CAUSAS.ENOTDIR; CAUSAS.EDQUOT = CAUSAS.ENOSPC;
/** El motivo, en palabras. El sistema lo da en inglés y con un código. */
const explica = (e) => CAUSAS[e?.code] ?? (e?.code ? `El sistema respondió ${e.code}.` : String(e?.message ?? e));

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
  let falla;
  for (const [aparato, lista] of grupos) try {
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
  } catch (e) { falla ??= e; } // un archivo que no se deja escribir no detiene a los demás
  if (falla) throw falla;
}

function creaAlmacen({ carpeta, espejo }) {
  let actual = carpeta;
  const lugares = () => [...new Set([actual, espejo].filter(Boolean))];
  const motivo = (lugar, e) => `${lugar === actual ? "No se pudo usar la carpeta del avance." : "No se pudo usar la copia local."} ${explica(e)}`;

  /** Une las copias, repone lo que falte en cada una y devuelve todo. */
  function leer() {
    const copias = [];
    const errores = [];
    const fallan = new Set();
    for (const lugar of lugares()) {
      try { const c = leeCarpeta(lugar); copias.push({ lugar, ...c }); errores.push(...c.errores); } catch (e) { errores.push(motivo(lugar, e)); fallan.add(lugar); }
    }
    const union = new Map();
    for (const c of copias) for (const [id, e] of c.eventos) if (!union.has(id)) union.set(id, e);
    for (const c of copias) {
      try { agrega(c.lugar, [...union.values()].filter((e) => !c.eventos.has(e.id))); } catch (e) { errores.push(motivo(c.lugar, e)); fallan.add(c.lugar); }
    }
    return { carpeta: actual, eventos: [...union.values()], danadas: copias.reduce((s, c) => s + c.danadas, 0), errores, enCarpeta: !fallan.has(actual) };
  }

  /** Un registro que no se reconoce no detiene a los demás: queda fuera de `guardados` y el equipo que lo mandó lo conserva. */
  function guardar(recibidos) {
    const eventos = Array.isArray(recibidos) && recibidos.length <= MAX_LOTE ? recibidos.filter(eventoValido) : [];
    if (!eventos.length && recibidos?.length !== 0) throw new Error("El avance recibido no tiene la forma esperada.");
    const errores = [];
    let copias = 0, enCarpeta = true;
    for (const lugar of lugares()) {
      try {
        const { eventos: ya } = leeCarpeta(lugar);
        const vistos = new Set(ya.keys());
        agrega(lugar, eventos.filter((e) => !vistos.has(e.id) && vistos.add(e.id)));
        copias += 1;
      } catch (e) { errores.push(motivo(lugar, e)); enCarpeta &&= lugar !== actual; }
    }
    if (!copias) throw new Error(errores.join("; "));
    return { carpeta: actual, guardados: eventos.map((e) => e.id), errores, enCarpeta };
  }

  return { leer, guardar, mudar(nueva) { actual = nueva; return leer(); }, get carpeta() { return actual; } };
}

module.exports = { agrega, carpetaSugerida, creaAlmacen, eventoValido, explica, leeCarpeta, MAX_LOTE };
