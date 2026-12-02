// Preload: exposes a minimal, sandbox-safe API bridge to the game renderer.

import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('kageDesktop', {
  platform: process.platform,
  isDesktop: true,
  toggleFullscreen: (): Promise<boolean> => ipcRenderer.invoke('kage:fullscreen'),
  getVersion: (): Promise<string> => ipcRenderer.invoke('kage:version'),
})

// Fullscreen hotkey handled in the isolated world (no page code involved)
window.addEventListener('keydown', (e) => {
  if (e.key === 'F11') {
    e.preventDefault()
    void ipcRenderer.invoke('kage:fullscreen')
  }
})
