// Builds the Electron main process and preload script (CommonJS bundles)

import { build } from 'esbuild'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(here, 'electron')
mkdirSync(outDir, { recursive: true })

await build({
  entryPoints: [path.join(here, 'src', 'electron', 'main.ts')],
  bundle: true,
  outfile: path.join(outDir, 'main.js'),
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['electron'],
  minify: false,
  sourcemap: false,
  logLevel: 'info',
})

await build({
  entryPoints: [path.join(here, 'src', 'electron', 'preload.ts')],
  bundle: true,
  outfile: path.join(outDir, 'preload.js'),
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  external: ['electron'],
  minify: false,
  sourcemap: false,
  logLevel: 'info',
})

console.log('[kage-desktop] electron main + preload built: electron/main.js, electron/preload.js')
