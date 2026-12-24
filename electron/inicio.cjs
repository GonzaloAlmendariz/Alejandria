"use strict";

/* Abrir Alejandría al iniciar sesión en la Mac, sin mostrar la ventana.
 * La app se abre con un lanzador propio (scripts/mac), así que se deja un pedido a launchd.
 * Al desactivarlo se borra ese archivo y nada más: la app abierta sigue. */
const fs = require("node:fs");
const path = require("node:path");

const NOMBRE = "com.alejandria.inicio";
const texto = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const pedido = (programa) => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>${NOMBRE}</string>
  <key>ProgramArguments</key><array><string>${texto(programa)}</string></array>
  <key>EnvironmentVariables</key><dict><key>ALEJANDRIA_OCULTA</key><string>1</string></dict>
  <key>RunAtLoad</key><true/>
  <key>ProcessType</key><string>Interactive</string>
</dict>
</plist>
`;

function creaInicio({ casa, plataforma = process.platform }) {
  const programa = path.join(casa, "Applications", "Alejandría.app", "Contents", "MacOS", "Alejandria");
  const archivo = path.join(casa, "Library", "LaunchAgents", `${NOMBRE}.plist`);
  const sePuede = () => plataforma === "darwin" && fs.existsSync(programa);
  return {
    /** null si en este equipo no se puede. */
    estado: () => (sePuede() ? fs.existsSync(archivo) : null),
    pon(si) {
      if (!sePuede()) throw new Error("Falta el lanzador de Alejandría en la carpeta Aplicaciones de tu usuario.");
      if (si) { fs.mkdirSync(path.dirname(archivo), { recursive: true }); fs.writeFileSync(archivo, pedido(programa)); } else fs.rmSync(archivo, { force: true });
    },
  };
}

module.exports = { creaInicio };
