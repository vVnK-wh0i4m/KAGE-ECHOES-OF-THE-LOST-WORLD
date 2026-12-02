// Builds the desktop renderer bundle (single IIFE script) with esbuild,
// reusing the game sources from ../src via the root tsconfig path aliases.

import { build } from 'esbuild'
import { copyFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(here, 'dist')
mkdirSync(outDir, { recursive: true })
copyFileSync(path.join(here, 'index.html'), path.join(outDir, 'index.html'))

const result = await build({
  entryPoints: [path.join(here, 'src', 'renderer.tsx')],
  bundle: true,
  outfile: path.join(outDir, 'renderer.js'),
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  jsx: 'automatic',
  minify: true,
  sourcemap: false,
  tsconfig: path.join(here, '..', 'tsconfig.json'),
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
})

console.log(`[kage-desktop] renderer built: dist/renderer.js (${(result.metafile ? 0 : 0)} warnings)`)
