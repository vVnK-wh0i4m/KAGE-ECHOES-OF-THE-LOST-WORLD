// Generates the KAGE application icon (torii gate + ember) via sharp -> build/icon.png

import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(here, 'build')
mkdirSync(outDir, { recursive: true })

const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">',
  '<defs>',
  '  <radialGradient id="bg" cx="50%" cy="62%" r="72%">',
  '    <stop offset="0%" stop-color="#1c2417"/>',
  '    <stop offset="62%" stop-color="#0e120c"/>',
  '    <stop offset="100%" stop-color="#070806"/>',
  '  </radialGradient>',
  '  <radialGradient id="ember" cx="50%" cy="50%" r="50%">',
  '    <stop offset="0%" stop-color="#ffe9a8" stop-opacity="0.98"/>',
  '    <stop offset="45%" stop-color="#e8c860" stop-opacity="0.85"/>',
  '    <stop offset="100%" stop-color="#c89a30" stop-opacity="0"/>',
  '  </radialGradient>',
  '</defs>',
  '<rect width="512" height="512" rx="96" fill="url(#bg)"/>',
  '<rect x="24" y="24" width="464" height="464" rx="80" fill="none" stroke="#8a6f4d" stroke-opacity="0.55" stroke-width="6"/>',
  '<circle cx="256" cy="330" r="120" fill="url(#ember)"/>',
  '<circle cx="256" cy="330" r="26" fill="#f2d482"/>',
  '<g fill="#d4b06a">',
  '  <rect x="116" y="112" width="280" height="26" rx="9"/>',
  '  <rect x="96" y="152" width="320" height="20" rx="8"/>',
  '  <rect x="136" y="152" width="20" height="236" rx="9"/>',
  '  <rect x="356" y="152" width="20" height="236" rx="9"/>',
  '  <rect x="246" y="190" width="20" height="70" rx="9"/>',
  '</g>',
  '</svg>',
].join('\n')

await sharp(Buffer.from(svg)).resize(512, 512).png().toFile(path.join(outDir, 'icon.png'))
console.log('[kage-desktop] icon generated: build/icon.png (512x512)')
