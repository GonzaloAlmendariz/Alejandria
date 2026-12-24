"use strict";

const { creaAlmacen, MAX_LOTE } = require("./avance.cjs");

const ESPERA = "La carpeta del avance no responde. Puede que iCloud Drive esté descargando los archivos.";

/** El avance de la app de escritorio: escribe al momento en la copia local y pone al día la carpeta en otro proceso.
 *  `lanza(alContestar, alMorir)` abre ese proceso y devuelve { manda, mata }. `alCambiar` avisa cuando la carpeta contesta tarde. */
function creaDoble({ carpeta, espejo, lanza, alCambiar = () => {}, paciencia = 1500 }) {
  const local = creaAlmacen({ carpeta: espejo });
  let actual = carpeta, proceso = null, turno = 0, enCurso = null, otra = false;
  let ultimo = { enCarpeta: false, danadas: 0, errores: [ESPERA] };

  const cierra = () => { turno += 1; proceso?.mata(); proceso = null; enCurso?.listo(); enCurso = null; otra = false; };

  /** Una vuelta a la vez. Si se pide otra mientras tanto, va al terminar, con todo lo que se haya escrito. */
  function pasa() {
    if (enCurso) { otra = true; return enCurso.fin; }
    let listo;
    const fin = new Promise((r) => { listo = r; }), mio = turno;
    enCurso = { fin, listo, tarde: false };
    const acaba = (r) => {
      if (mio !== turno || !enCurso) return;
      try { for (let i = 0; i < r.nuevos.length; i += MAX_LOTE) local.guardar(r.nuevos.slice(i, i + MAX_LOTE)); } catch (e) { r = { ...r, errores: [...r.errores, `No se pudo usar la copia local. ${e.message}`] }; }
      ultimo = { enCarpeta: r.enCarpeta, danadas: r.danadas, errores: r.errores };
      if (otra) { otra = false; const { tarde } = enCurso; enCurso = null; const sigue = pasa(); if (tarde) enCurso.tarde = true; void sigue.then(listo); return; }
      const { tarde } = enCurso;
      enCurso = null;
      listo();
      if (tarde) alCambiar();
    };
    try {
      proceso ??= lanza((r) => alContestar(r), () => { proceso = null; alContestar({ enCarpeta: false, nuevos: [], danadas: 0, errores: ["Se cerró el proceso que copia el avance a la carpeta."] }); });
      alContestar = acaba;
      proceso.manda({ carpeta: actual, espejo });
    } catch (e) { proceso = null; acaba({ enCarpeta: false, nuevos: [], danadas: 0, errores: [e.message] }); }
    return fin;
  }
  let alContestar = () => {};

  /** Espera un poco a la carpeta. Si no llega, sigue con lo local y avisa cuando conteste. */
  async function espera() {
    let reloj;
    const llego = await Promise.race([pasa().then(() => true), new Promise((r) => { reloj = setTimeout(() => r(false), paciencia); })]);
    clearTimeout(reloj);
    if (!llego && enCurso) enCurso.tarde = true;
    return llego ? ultimo : { enCarpeta: false, danadas: 0, errores: [ESPERA] };
  }

  return {
    async leer() {
      const r = await espera(), l = local.leer();
      return { carpeta: actual, eventos: l.eventos, danadas: l.danadas + r.danadas, errores: [...r.errores, ...l.errores], enCarpeta: r.enCarpeta };
    },
    async guardar(recibidos) {
      const g = local.guardar(recibidos), r = await espera();
      return { carpeta: actual, guardados: g.guardados, errores: r.errores, enCarpeta: r.enCarpeta };
    },
    async mudar(nueva) { cierra(); actual = nueva; return this.leer(); },
    cierra,
    get carpeta() { return actual; },
  };
}

module.exports = { creaDoble, ESPERA };
