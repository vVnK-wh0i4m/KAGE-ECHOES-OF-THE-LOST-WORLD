# KAGE — Asset & License Report

## Policy compliance

The brief forbids copyrighted assets and requires honest sourcing. KAGE uses
**zero external game assets**: every mesh, texture, sprite and sound is
generated procedurally at runtime from code written for this project.
Placeholders are either absent or clearly labeled below.

## Runtime-generated assets (all original code)

| Asset | How it is produced |
| --- | --- |
| Terrain colors/material | per-vertex colors from the analytic heightfield (no texture files) |
| Trees/bushes/rocks | parametric geometries (cone/cylinder/icosahedron) with vertex colors + wind vertex shader |
| Grass | canvas-drawn blade texture (CanvasTexture) + crossed planes |
| Sky dome | custom GLSL shader |
| Clouds / sun / moon / stars | geometry + canvas radial-gradient textures |
| Rain / fireflies / embers | Points systems + additive canvas glow sprite |
| Water | shader-displaced transparent material (no normal-map files) |
| Runes (sigils) | canvas-drawn glyph strokes (CanvasTexture) |
| Icons (app icon, inventory glyphs) | SVG authored in-repo; rendered to PNG/ICO via sharp |
| UI | CSS/Tailwind — no image assets |
| Audio (wind, rain, water, footsteps, chimes, crickets/birds, rumble) | Web Audio API oscillators/noise buffers, synthesized live |

## Third-party software (open source, no asset licenses required)

Only software libraries are used; their licenses permit redistribution in
games/commercial products:

| Package | License | Use |
| --- | --- |
| three.js r187 | MIT | 3D engine |
| react / react-dom 19 | MIT | UI |
| zustand 5 | MIT | UI state |
| Next.js 16 | MIT | web host route |
| tailwindcss 4 (+CLI) | MIT | styling |
| lucide-react | ISC | menu icons |
| Radix UI primitives | MIT | slider/switch used by shadcn components |
| shadcn/ui components | MIT | component scaffolding |
| Electron 33 | MIT | desktop runtime |
| electron-builder 25.1.8 | MIT | Windows packaging |
| NSIS 3.0.4.1 (from electron-builder-binaries) | zlib/libpng mixed permissive | installer compilation |
| resedit 3.1.1 | MIT | PE resource editing |
| esbuild 0.25+ | MIT | renderer bundling |
| sharp 0.34 | Apache-2.0 | icon rasterization |
| @tailwindcss/cli 4 | MIT | standalone CSS for desktop |

Electron bundles Chromium + Node.js (both BSD-style / MIT family licenses; the
packaged app ships `LICENSE.electron.txt` and `LICENSES.chromium.html`
automatically inside win-unpacked/).

## No-network guarantee

The game performs no runtime network requests: textures/sounds are generated
in-process; the map is rendered from the height function. Fonts are system
fonts (Georgia/serif stack). The desktop edition serves everything from the
embedded localhost server.

## Placeholders

The uninstaller placeholder file (`desktop/build/dummy-uninstaller.bin`, 4
bytes) is replaced by the real uninstaller during installation on the user's
machine — this is packaging machinery, not game content.
