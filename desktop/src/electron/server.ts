// Embedded localhost static server for the packaged game assets.
// Binds only to 127.0.0.1 on a dynamic port; guards directory traversal.

import http from 'node:http'
import { promises as fs } from 'node:fs'
import path from 'node:path'

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.map': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
}

export interface GameServer {
  server: http.Server
  port: number
  root: string
  close(): Promise<void>
}

export function createGameServer(rootDir: string): Promise<GameServer> {
  const root = path.resolve(rootDir)
  const server = http.createServer((req, res) => {
    void (async () => {
      try {
        const url = new URL(req.url || '/', 'http://127.0.0.1')
        let p = decodeURIComponent(url.pathname)
        if (p === '/' || p === '') p = '/index.html'
        const filePath = path.normalize(path.join(root, p))
        if (filePath !== root && !filePath.startsWith(root + path.sep)) {
          res.writeHead(403)
          res.end('forbidden')
          return
        }
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405)
          res.end('method not allowed')
          return
        }
        const data = await fs.readFile(filePath)
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        })
        res.end(req.method === 'HEAD' ? undefined : data)
      } catch {
        res.writeHead(404)
        res.end('not found')
      }
    })()
  })

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address() as { port: number }
      resolve({
        server,
        port: addr.port,
        root,
        close: () =>
          new Promise<void>((done) => {
            server.close(() => done())
          }),
      })
    })
  })
}
