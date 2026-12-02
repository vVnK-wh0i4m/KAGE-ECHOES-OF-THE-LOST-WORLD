"use strict";

// src/electron/preload.ts
var import_electron = require("electron");
import_electron.contextBridge.exposeInMainWorld("kageDesktop", {
  platform: process.platform,
  isDesktop: true,
  toggleFullscreen: () => import_electron.ipcRenderer.invoke("kage:fullscreen"),
  getVersion: () => import_electron.ipcRenderer.invoke("kage:version")
});
window.addEventListener("keydown", (e) => {
  if (e.key === "F11") {
    e.preventDefault();
    void import_electron.ipcRenderer.invoke("kage:fullscreen");
  }
});
