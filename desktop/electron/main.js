"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/electron/main.ts
var import_electron = require("electron");
var import_node_path2 = __toESM(require("node:path"));

// src/electron/server.ts
var import_node_http = __toESM(require("node:http"));
var import_node_fs = require("node:fs");
var import_node_path = __toESM(require("node:path"));
var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".map": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".wasm": "application/wasm",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".woff2": "font/woff2"
};
function createGameServer(rootDir) {
  const root = import_node_path.default.resolve(rootDir);
  const server = import_node_http.default.createServer((req, res) => {
    void (async () => {
      try {
        const url = new URL(req.url || "/", "http://127.0.0.1");
        let p = decodeURIComponent(url.pathname);
        if (p === "/" || p === "") p = "/index.html";
        const filePath = import_node_path.default.normalize(import_node_path.default.join(root, p));
        if (filePath !== root && !filePath.startsWith(root + import_node_path.default.sep)) {
          res.writeHead(403);
          res.end("forbidden");
          return;
        }
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.writeHead(405);
          res.end("method not allowed");
          return;
        }
        const data = await import_node_fs.promises.readFile(filePath);
        res.writeHead(200, {
          "Content-Type": MIME[import_node_path.default.extname(filePath).toLowerCase()] || "application/octet-stream",
          "Cache-Control": "no-store"
        });
        res.end(req.method === "HEAD" ? void 0 : data);
      } catch {
        res.writeHead(404);
        res.end("not found");
      }
    })();
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({
        server,
        port: addr.port,
        root,
        close: () => new Promise((done) => {
          server.close(() => done());
        })
      });
    });
  });
}

// src/electron/main.ts
var mainWindow = null;
var gameServer = null;
function createWindow() {
  void (async () => {
    const distDir = import_node_path2.default.join(__dirname, "..", "dist");
    gameServer = await createGameServer(distDir);
    mainWindow = new import_electron.BrowserWindow({
      width: 1280,
      height: 720,
      minWidth: 960,
      minHeight: 540,
      title: "KAGE: Echoes of the Lost World",
      backgroundColor: "#000000",
      icon: import_node_path2.default.join(__dirname, "..", "build", "icon.png"),
      show: false,
      webPreferences: {
        preload: import_node_path2.default.join(__dirname, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        webSecurity: true
      }
    });
    mainWindow.once("ready-to-show", () => mainWindow?.show());
    mainWindow.setMenuBarVisibility(false);
    mainWindow.setAutoHideMenuBar(true);
    mainWindow.webContents.on("will-navigate", (e, url) => {
      const allowed = `http://127.0.0.1:${gameServer?.port ?? 0}`;
      if (!url.startsWith(allowed)) e.preventDefault();
    });
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url)) void import_electron.shell.openExternal(url);
      return { action: "deny" };
    });
    await mainWindow.loadURL(`http://127.0.0.1:${gameServer.port}/`);
    mainWindow.on("closed", () => {
      mainWindow = null;
      void gameServer?.close();
      gameServer = null;
    });
  })();
}
import_electron.ipcMain.handle("kage:fullscreen", () => {
  if (!mainWindow) return false;
  const next = !mainWindow.isFullScreen();
  mainWindow.setFullScreen(next);
  return next;
});
import_electron.ipcMain.handle("kage:version", () => import_electron.app.getVersion());
import_electron.app.whenReady().then(createWindow);
import_electron.app.on("window-all-closed", () => {
  import_electron.app.quit();
});
import_electron.app.on("activate", () => {
  if (import_electron.BrowserWindow.getAllWindows().length === 0) createWindow();
});
