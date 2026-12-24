"use strict";

/* El buscador encima de cualquier programa, con un atajo que se elige en Ajustes. Viene apagado.
 * Es una ventana aparte: se abre la primera vez que hace falta y después solo se muestra y se oculta. */
const ATAJOS = ["Control+Alt+A", "Control+Shift+Space"];
const ANCHO = 760, ALTO = 620;

function creaConsulta({ atajos, abre, lee, guarda, donde }) {
  let ventana = null, puesto = "", lista = null;

  async function muestra() {
    if (!ventana) {
      ventana = abre({ width: ANCHO, height: ALTO });
      const esta = ventana;
      esta.on("closed", () => { if (ventana === esta) ventana = null; });
      esta.on("blur", () => { if (!esta.isDestroyed()) esta.hide(); }); // al volver al otro programa no se queda encima
      lista = esta.carga();
    }
    const esta = ventana;
    await lista;
    if (esta.isDestroyed()) return;
    const { x, y, width, height } = donde();
    esta.setBounds({ x: Math.round(x + (width - ANCHO) / 2), y: Math.round(y + Math.max(0, (height - ALTO) / 4)), width: Math.min(ANCHO, width), height: Math.min(ALTO, height) });
    esta.show();
    esta.webContents.send("consulta:abre");
  }
  const oculta = () => ventana?.hide();
  const alterna = () => { if (ventana?.isVisible()) oculta(); else void muestra(); };

  /** Cambia el atajo. Si otro programa lo ocupa, se conserva el que había. */
  function pon(atajo) {
    if (atajo && !ATAJOS.includes(atajo)) throw new Error("Ese atajo no está entre los disponibles.");
    if (atajo !== puesto) {
      if (atajo && !atajos.register(atajo, alterna)) throw new Error("Otro programa ya usa ese atajo. Elige otro.");
      if (puesto) atajos.unregister(puesto);
      puesto = atajo;
    }
    guarda(atajo);
  }
  /** Al abrir la app. Si el atajo está ocupado, Ajustes lo muestra desactivado. */
  function retoma() { const a = lee(); if (ATAJOS.includes(a) && atajos.register(a, alterna)) puesto = a; }

  return { muestra, oculta, pon, retoma, estado: () => ({ atajo: puesto }), es: (w) => Boolean(ventana) && w === ventana.webContents };
}

module.exports = { ATAJOS, creaConsulta };
