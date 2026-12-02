// Generates a proper multi-size icon.ico from the KAGE torii-gate SVG:
// 256px = PNG entry; 128/64/48/32/16 = BMP entries (32bpp + AND mask).

import sharp from 'sharp'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const buildDir = path.join(here, 'build')
mkdirSync(buildDir, { recursive: true })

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

const pngBuffer = Buffer.from(svg)

async function png(size) {
  return sharp(pngBuffer).resize(size, size).png().toBuffer()
}

async function bmpEntry(size) {
  const raw = await sharp(pngBuffer).resize(size, size).ensureAlpha().raw().toBuffer()
  const rowBytes = size * 4
  const maskRowBytes = Math.ceil(size / 32) * 4 // 1bpp rows padded to 32 bits
  // BITMAPINFOHEADER (40) + XOR (BGRA) + AND mask (zeros)
  const buf = Buffer.alloc(40 + rowBytes * size + maskRowBytes * size)
  buf.writeUInt32LE(40, 0) // biSize
  buf.writeInt32LE(size, 4) // biWidth
  buf.writeInt32LE(size * 2, 8) // biHeight (XOR + AND)
  buf.writeUInt16LE(1, 12) // biPlanes
  buf.writeUInt16LE(32, 14) // biBitCount
  buf.writeUInt32LE(0, 16) // BI_RGB
  buf.writeUInt32LE(rowBytes * size, 20) // biSizeImage
  // pixels (bottom-up, BGRA from RGBA)
  for (let y = 0; y < size; y++) {
    const srcRow = size - 1 - y
    for (let x = 0; x < size; x++) {
      const si = (srcRow * size + x) * 4
      const di = 40 + (y * size + x) * 4
      buf[di] = raw[si + 2] // B
      buf[di + 1] = raw[si + 1] // G
      buf[di + 2] = raw[si] // R
      buf[di + 3] = raw[si + 3] // A
    }
  }
  return buf
}

async function build() {
  const sizes = [256, 128, 64, 48, 32, 16]
  const pngs = await Promise.all(sizes.map((s) => png(s)))
  const bmps = await Promise.all(sizes.slice(1).map((s) => bmpEntry(s)))

  // ICO container: header + entries + blobs
  const count = sizes.length
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(count, 4)

  const entrySize = 16
  let offset = 6 + count * entrySize
  const blobs = []
  const entries = []
  for (let i = 0; i < count; i++) {
    const size = sizes[i]
    const blob = i === 0 ? pngs[0] : bmps[i - 1]
    const e = Buffer.alloc(entrySize)
    e.writeUInt8(size >= 256 ? 0 : size, 0) // width
    e.writeUInt8(size >= 256 ? 0 : size, 1) // height
    e.writeUInt8(0, 2) // colorCount
    e.writeUInt8(0, 3) // reserved
    e.writeUInt16LE(1, 4) // planes
    e.writeUInt16LE(32, 6) // bpp
    e.writeUInt32LE(blob.length, 8) // bytesInRes
    e.writeUInt32LE(offset, 12) // imageOffset
    entries.push(e)
    blobs.push(blob)
    offset += blob.length
  }
  const ico = Buffer.concat([header, ...entries, ...blobs])
  const out = path.join(buildDir, 'icon.ico')
  writeFileSync(out, ico)
  console.log(`[kage-desktop] icon.ico generated: ${count} sizes, ${(ico.length / 1024).toFixed(1)} KB`)
}

await build()
