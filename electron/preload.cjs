"use strict";

const { contextBridge, ipcRenderer } = require("electron");

// Solo datos: la ventana no recibe nada de Node ni de Electron.
contextBridge.exposeInMainWorld("alejandriaEscritorio", Object.freeze({
  escritorio: true,
  leer: () => ipcRenderer.invoke("avance:leer"),
  guardar: (eventos) => ipcRenderer.invoke("avance:guardar", eventos),
  elegir: () => ipcRenderer.invoke("avance:elegir"),
  mostrar: () => ipcRenderer.invoke("avance:mostrar"),
  alCambiar: (avisa) => { ipcRenderer.on("avance:cambio", () => avisa()); },
  ipad: Object.freeze({
    estado: () => ipcRenderer.invoke("ipad:estado"),
    tailscale: () => ipcRenderer.invoke("ipad:tailscale"),
    activar: () => ipcRenderer.invoke("ipad:activar"),
    apagar: () => ipcRenderer.invoke("ipad:apagar"),
  }),
}));
