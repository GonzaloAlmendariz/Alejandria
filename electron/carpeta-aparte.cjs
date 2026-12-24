"use strict";

/* Un proceso aparte que lee y escribe la carpeta de iCloud Drive. Si un archivo no está descargado,
 * el sistema detiene a quien lo lee hasta bajarlo: se detiene este proceso, no la ventana. */

const { agrega, explica, leeCarpeta } = require("./avance.cjs");

/** Pone en la carpeta lo que le falte de la copia local y devuelve lo que la copia local no tenía. La copia local no la escribe. */
function pasa({ carpeta, espejo }) {
  let c;
  try { c = leeCarpeta(carpeta); } catch (e) { return { enCarpeta: false, nuevos: [], danadas: 0, errores: [`No se pudo usar la carpeta del avance. ${explica(e)}`] }; }
  const errores = [...c.errores], aqui = leeCarpeta(espejo).eventos;
  let enCarpeta = true;
  try { agrega(carpeta, [...aqui.values()].filter((e) => !c.eventos.has(e.id))); } catch (e) { enCarpeta = false; errores.push(`No se pudo usar la carpeta del avance. ${explica(e)}`); }
  return { enCarpeta, nuevos: [...c.eventos.values()].filter((e) => !aqui.has(e.id)), danadas: c.danadas, errores };
}

const contesta = (pedido, manda) => { let r; try { r = pasa(pedido); } catch (e) { r = { enCarpeta: false, nuevos: [], danadas: 0, errores: [explica(e)] }; } manda(r); };
if (process.parentPort) process.parentPort.on("message", ({ data }) => contesta(data, (r) => process.parentPort.postMessage(r)));
else if (process.send) process.on("message", (pedido) => contesta(pedido, (r) => process.send(r)));

module.exports = { pasa };
