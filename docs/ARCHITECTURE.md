# KAGE — Architecture

## Runtime stack

```
[web]  Next.js 16 route "/"  ->  dynamic import GameShell (ssr:false)
[desk] Electron main.ts       ->  embedded localhost HTTP server -> dist/index.html
                                   + renderer.js (esbuild IIFE of the SAME GameShell)
```

Both runtimes load an identical React tree; the Three.js engine never touches
React internals (it talks to the UI only through a zustand store + a tiny event bus).

## Engine modules (src/lib/game)

| Module | Responsibility |
| --- | --- |
| core/types.ts | item/quest/settings/landmark data definitions (single source of truth) |
| core/config.ts | world constants (WORLD_HALF 256, CHUNK 32, WATER_Y, day length, POIs) |
| core/noise.ts | seeded hash/value-noise/fbm/ridged + mulberry32 RNG + polyline distance |
| core/store.ts | zustand UI store + bus (engine⇄UI commands) — no engine imports React |
| core/input.ts | keyboard set/edge, pointer lock, ESC semantics |
| core/game.ts | orchestrator: renderer, loop, interaction scan, dialogue actions, autosave |
| world/terrain.ts | analytic heightfield + walkable overrides (bridge/dock/temple platform) + vertex colors + minimap canvas |
| world/chunks.ts | chunk streaming (16×16 chunks), LOD 24/12/6 segs, skirts, InstancedMesh vegetation, wind shader |
| world/water.ts | lake disc + river ribbon, wave displacement via onBeforeCompile |
| world/landmarks.ts | village/bridge/dock/ruins/temple/sigils/embers/fireflies + colliders + interactables |
| env/sky.ts | dome shader, sun/moon/stars/clouds, day-night lighting, fog |
| env/weather.ts | clear/cloudy/rain/fog state machine + rain particles |
| player/player.ts | articulated procedural character, walk/run/jump/land poses, physics, water blocking |
| camera/tpcam.ts | orbit third-person camera with terrain obstruction march |
| npc/npc.ts | Elder + Mira procedural models, player-facing idle behavior |
| gameplay/quests.ts | quest state machine + all dialogue builders |
| gameplay/inventory.ts | Map-backed inventory |
| gameplay/wildlife.ts | deer (graze/wander/flee) |
| audio/audio.ts | Web Audio synthesis: wind/rain/water loops, steps, chimes, crickets |
| save/save.ts | localStorage schema v1 |

## Data flow (one frame)

input → player.update (analytic ground + colliders) → tpcam.update →
sky/weather/water/landmarks/npc/wildlife updates → chunk streaming →
interaction scan (8 Hz) → discovery check (2 Hz) → HUD sync (4 Hz) →
autosave (45 s) → render.

UI reads the store via selectors; dialogue choices/ menu buttons emit `bus`
events handled inside game.ts (q_accept / q_done / save / open-overlay / quit).

## Wine-free Debian→Windows cross-build (desktop/)

The stock electron-builder Linux→Windows path needs Wine for (a) running the
NSIS installer once to extract the uninstaller and (b) rcedit. This host has
no Docker, no Wine, no root. The build replaces both:

1. **Renderer** — esbuild bundles `desktop/src/renderer.tsx` (same GameShell)
   into `dist/renderer.js`; Tailwind CLI compiles a standalone `ui.css`;
   `index.html` + bundles are packaged into `dist/` → app.asar.
2. **Local delivery** — Electron main starts an 127.0.0.1 HTTP server (dynamic
   port, MIME map, traversal guard) over `dist/` and loads it; CSP set; no
   network dependency at runtime.
3. **NSIS without Wine** — makensis runs natively (electron-builder ships it
   for Linux); the custom `installer.nsi` (upstream template + 3 edits)
   writes the uninstaller at install time via `WriteUninstaller` and
   File-includes a 4-byte placeholder that the install overwrites.
   `uninstaller.nsh` is compiled under a scoped `!define BUILD_UNINSTALLER`
   (verified experimentally: `!ifdef` inside NSIS macros is evaluated at
   expansion time) plus a manually emitted `un._GetProcessInfo`.
4. **Resources without rcedit** — `win.signAndEditExecutable: false` and an
   `afterPack` hook (`resedit.mjs`) applies icon.ico (6-size, hand-assembled
   ICO container: PNG 256 + BMP entries) + VS_VERSIONINFO (name/description/
   company/version) to KAGE-Echoes.exe with resedit (pure JS).

Output: `desktop/release/windows/{KAGE-Echoes-Setup-x64.exe, KAGE-Echoes-Portable-x64.exe}`
(+ win-unpacked, blockmap, build-info/verification/build-log, SHA256SUMS).

## Determinism

World generation is fully seeded (1379): same world every load. Landmarks are
hand-placed in code (stable coordinates); vegetation scatter uses per-chunk
seeded RNG; save version is schema-pinned (`v:1`).

## Performance design

- InstancedMesh for all vegetation (one draw per chunk/type), shared geometries
- Chunk LOD + distance-based rebuild budget (2 chunks/frame)
- Interaction/discovery/HUD/audio throttled to 8/2/4/1 Hz
- Point lights: 3 total (fire pit, temple door, relic)
- Shadows optional per preset (1024/2048, off in LOW)
- Resolution scaling (setSize with updateStyle=false)
- Analytic height sampling instead of raycasts for ground/water checks
