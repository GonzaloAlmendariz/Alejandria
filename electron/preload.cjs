"use strict";

const { contextBridge, ipcRenderer } = require("electron");

// Solo datos: la ventana no recibe nada de Node ni de Electron.
contextBridge.exposeInMainWorld("alejandriaEscritorio", Object.freeze({
  escritorio: true,
  leer: () => ipcRenderer.invoke("avance:leer"),
  guardar: (eventos) => ipcRenderer.invoke("avance:guardar", eventos),
  elegir: () => ipcRenderer.invoke("avance:elegir"),
  mostrar: () => ipcRenderer.invoke("avance:mostrar"),
}));
