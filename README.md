# KAGE: Echoes of the Lost World

A third-person, open-world fantasy adventure that runs **entirely in your browser** (or as a native Windows desktop app). Explore a 512 x 512 m valley — forests, river, lake, mountains, an ancient village and a temple puzzle — as a shadow-walker hunting the Forgotten Relic.

- Engine: **Three.js (WebGL)** — real-time 3D, day/night cycle, weather, procedural audio
- World: **seeded procedural generation** (seed 1379) with chunked streaming + LOD
- Gameplay: full quest ("The Forgotten Relic"), NPC dialogue, inventory, sigil puzzle, collectibles, save/load
- **v2 mechanics**: swimming (lakes & river), double jump, cliff climbing with stamina, Minecraft-style mining (12 ore veins) + crafting (5 recipes with real gameplay effects), opening story cutscene, full **English / Tiếng Việt** language toggle
- Same game, two runtimes: `bun run dev` (web) and packaged **Windows x64** executables

---

## 1. Quick start (web)

Requirements: [Bun](https://bun.sh) (or Node.js 18+).

```bash
bun install        # install dependencies (first run)
bun run dev        # start on http://localhost:3000
```

Windows users: just double-click **`START.bat`** (checks the runtime, installs dependencies if needed, starts the server and opens the browser).

Preview is on the `/` route — the whole game lives there.

## 2. Quick start (Windows desktop)

Pre-built, ready-to-run executables (built on Debian x86_64 without Wine — see `docs/ARCHITECTURE.md`):

| File | What it is |
| --- | --- |
| `desktop/release/windows/KAGE-Echoes-Portable-x64.exe` | portable — double-click and play, no install |
| `desktop/release/windows/KAGE-Echoes-Setup-x64.exe` | installer — shortcuts, uninstall entry, chooses install dir |

Both contain the complete game offline (no internet needed after download). Not code-signed (no certificate), so Windows SmartScreen may ask for confirmation on first run — choose "More info → Run anyway".

Rebuild them yourself from any Debian/Linux box:

```bash
cd desktop
npm install            # electron + electron-builder (+resedit)
npm run dist           # -> release/windows/*.exe  (Wine-free, see docs)
```

## 3. Controls

| Key | Action |
| --- | --- |
| W A S D | move (camera-relative) |
| Mouse (click to capture) | look |
| Shift | sprint |
| Space | jump |
| E | interact / talk / pick up / mine |
| I | inventory |
| J | quest journal |
| M | world map |
| C | crafting panel |
| Esc | pause / close panel |
| F11 | fullscreen (desktop build) |

## 4. Gameplay guide (spoiler-light)

1. Talk to **Elder Haruki** by the village fire — accept "The Forgotten Relic".
2. Follow the river road east, cross the bridge to **Lake Seren**, take the tablet on the dock.
3. Return along the ruins road, wake the **three sigils** around the Temple of Kage.
4. Enter the opened vault, take the relic.
5. Bring it home.
14 **Spirit Embers** drift across the valley, 7 places to discover, campfire rest skips to dawn. Weather changes on its own; so does day and night.

## 5. Save data

- Web: `localStorage` (`kage_save_v1`, settings in `kage_settings_v1`).
- Desktop: Chromium profile under Electron's userData dir (per-user, preserved on uninstall).

Autosave every 45 s and on quest events; manual save from the pause menu.

## 6. Performance notes

Target hardware: Intel Core i5-1145G7 / Iris Xe (integrated) / 16 GB RAM.
Default preset is **LOW** (0.66 resolution scale, 96 m render distance, shadows off — tuned for iGPU). Presets MEDIUM/HIGH plus individual sliders (render scale, distance, shadows, vegetation, grass, effects) are in Settings; a live FPS counter can be enabled.
Headless-software-GL runs ~20 FPS; real GPUs are far faster.

## 7. Project layout

```
src/lib/game/         engine (core, world, env, player, camera, npc, gameplay, audio, save)
src/components/game/   React UI (menu, HUD, dialogue, inventory, journal, map, settings, pause)
src/app/page.tsx      the / route (dynamic import, ssr:false)
desktop/              Electron runtime + Windows cross-build (wine-free)
docs/                 PROJECT_STATUS, ARCHITECTURE, ASSET_LICENSES, TEST_REPORT
START.bat             one-click launcher (web)
```

## 8. Troubleshooting

- **Black screen / nothing loads** — WebGL must be enabled (hardware acceleration on). The game shows a fallback toast if WebGL is missing.
- **Desktop EXE won't start** — check antivirus quarantine (unsigned binary), try the portable build.
- **Web build fails to install deps** — delete `node_modules` and lockfile, re-run `bun install`.
- **Port 3000 busy** — `bun run dev -- -p 3001` and open that port.

## 9. Credits

"KAGE Studio" — design, code, procedural art and live-synthesized audio. Built with Three.js, React, Next.js, TypeScript, Tailwind CSS, Electron, electron-builder, esbuild and resedit. No copyrighted third-party assets; every mesh, texture and sound is generated procedally at runtime (see `docs/ASSET_LICENSES.md`).
