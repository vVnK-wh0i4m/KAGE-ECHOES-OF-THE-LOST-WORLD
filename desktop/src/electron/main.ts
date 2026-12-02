// KAGE desktop runtime — Electron main process.
// Serves the game bundle from an embedded localhost HTTP server (no external hosting).

import { app, BrowserWindow, ipcMain, shell } from 'electron'
import path from 'node:path'
import { createGameServer, type GameServer } from './server'

let mainWindow: BrowserWindow | null = null
let gameServer: GameServer | null = null

function createWindow(): void {
  void (async () => {
    const distDir = path.join(__dirname, '..', 'dist')
    gameServer = await createGameServer(distDir)

    mainWindow = new BrowserWindow({
      width: 1280,
      height: 720,
      minWidth: 960,
      minHeight: 540,
      title: 'KAGE: Echoes of the Lost World',
      backgroundColor: '#000000',
      icon: path.join(__dirname, '..', 'build', 'icon.png'),
      show: false,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        webSecurity: true,
      },
    })

    mainWindow.once('ready-to-show', () => mainWindow?.show())
    mainWindow.setMenuBarVisibility(false)
    mainWindow.setAutoHideMenuBar(true)

    // Block any navigation away from the local game origin
    mainWindow.webContents.on('will-navigate', (e, url) => {
      const allowed = `http://127.0.0.1:${gameServer?.port ?? 0}`
      if (!url.startsWith(allowed)) e.preventDefault()
    })
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      // only allow http/https to open externally, never file:// or scripts
      if (/^https?:\/\//i.test(url)) void shell.openExternal(url)
      return { action: 'deny' }
    })

    await mainWindow.loadURL(`http://127.0.0.1:${gameServer.port}/`)

    mainWindow.on('closed', () => {
      mainWindow = null
      void gameServer?.close()
      gameServer = null
    })
  })()
}

ipcMain.handle('kage:fullscreen', () => {
  if (!mainWindow) return false
  const next = !mainWindow.isFullScreen()
  mainWindow.setFullScreen(next)
  return next
})

ipcMain.handle('kage:version', () => app.getVersion())

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
