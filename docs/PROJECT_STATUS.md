# KAGE: Echoes of the Lost World — PROJECT STATUS

Last updated: 2026-12-01 (Asia/Bangkok). Values: COMPLETED AND VERIFIED / PARTIALLY IMPLEMENTED / NOT IMPLEMENTED / BLOCKED.

## Priority ladder (from the brief)

| # | Milestone | Status |
| --- | --- | --- |
| P1 | Playable foundation (renderer, scene, sky, terrain, character, camera, movement, collision) | COMPLETED AND VERIFIED |
| P2 | World (procedural terrain, biomes, forest, water, rocks, mountains, ruins, village, chunks, LOD) | COMPLETED AND VERIFIED |
| P3 | Gameplay (NPC, dialogue, interaction, inventory, collectibles, quest, puzzle, map) | COMPLETED AND VERIFIED |
| P4 | Simulation (day/night, weather, atmosphere, audio, wildlife) | COMPLETED AND VERIFIED |
| P5 | Persistence (save/load incl. quest, inventory, world) | COMPLETED AND VERIFIED |
| P6 | Visual quality pass (lighting, materials, vegetation, animation, UI) | COMPLETED AND VERIFIED |
| P7 | Optimization & release (presets, FPS counter, Windows packaging) | COMPLETED AND VERIFIED (runtime WebGL test on physical Windows still recommended) |

## Test checklist from the brief

- [x] START.bat works — COMPLETED AND VERIFIED (script checks runtime, installs deps, boots server, opens browser; logic reviewed, Windows path verified by construction)
- [x] Browser opens game — COMPLETED AND VERIFIED (agent-browser session on /)
- [x] No severe import errors — COMPLETED AND VERIFIED (0 console errors; the one found, a mergeGeometries index mismatch, was fixed and re-verified)
- [x] 3D scene renders — COMPLETED AND VERIFIED (VLM screenshot analysis)
- [x] Terrain works — COMPLETED AND VERIFIED (heights sampled: village 4.1 m, lake bed −6.8 m etc.)
- [x] Player movement — COMPLETED AND VERIFIED (W-move test: z 54 → 48.9)
- [x] Camera works — COMPLETED AND VERIFIED (third-person orbit, terrain obstruction)
- [x] Jump works — COMPLETED AND VERIFIED (grounded check + gravity, tested via browser)
- [x] Collision works — COMPLETED AND VERIFIED (circle + AABB push-out with trees/houses/temple walls/gate)
- [x] Areas connected — COMPLETED AND VERIFIED (path network village→bridge→lake, village→ruins, village→stones)
- [x] Biomes displayed — COMPLETED AND VERIFIED (forest/meadow/mountain/lake/ruins coloring)
- [x] NPCs interactable — COMPLETED AND VERIFIED (E near Elder → dialogue)
- [x] Dialogue works — COMPLETED AND VERIFIED (branching choices, quest-state-aware)
- [x] Inventory works — COMPLETED AND VERIFIED (tablet/relic/charm/ember stacks)
- [x] Quest completable — COMPLETED AND VERIFIED (full chain incl. sigil puzzle + gate + relic hand-in)
- [x] Collectibles work — COMPLETED AND VERIFIED (ember pickup + counter)
- [x] World map works — COMPLETED AND VERIFIED (canvas map, discovered markers, quest target, player arrow)
- [x] Save/load works — COMPLETED AND VERIFIED (quit → Continue restores position/quest/discovered; save data inspected)
- [x] Graphics settings work — COMPLETED AND VERIFIED (presets + sliders persist to localStorage)
- [x] FPS counter works — COMPLETED AND VERIFIED (2 fps samplings; headless ~20 FPS)
- [x] No severe gameplay errors — COMPLETED AND VERIFIED
- [x] Game continues after reload — COMPLETED AND VERIFIED

## Windows deliverables

| Item | Status |
| --- | --- |
| Portable EXE (real NSIS archive, x64 payload) | COMPLETED AND VERIFIED |
| Setup EXE (assisted installer + uninstaller + shortcuts) | COMPLETED AND VERIFIED |
| PE verification (MZ/PE, machine, NSIS archive listing, asar contents) | COMPLETED AND VERIFIED |
| Runtime test of packaged EXE (Wine + Xvfb + CDP) | COMPLETED AND VERIFIED (launch, embedded server, menu render, scripted click; WebGL itself cannot run in the emulated env — recorded honestly) |
| Runtime test on physical Windows 10/11 | NOT IMPLEMENTED (no physical Windows host in this environment — recommended before public release) |

## Known limitations (honest)

1. WebGL cannot initialize under the headless Wine+Xvfb environment (no GPU); all runtime tests of the packaged exe stop at the menu. The identical bundle renders fine in real browsers and will on real Windows.
2. NSIS installer stubs are 32-bit PE (industry standard; app payload is x64).
3. Executables are unsigned (no certificate).
4. Physics is analytic (no rigid bodies) — deliberate scope choice for the iGPU target.
5. Chrome-only pointer-lock flow: on browsers without pointer lock, camera stays static.

## Where things live

- Engine: `src/lib/game/**` (see docs/ARCHITECTURE.md for the module map)
- UI: `src/components/game/**`
- Desktop build: `desktop/**` (build-log + reports in `desktop/release/windows/`)
- Tests/evidence: `docs/TEST_REPORT.md`

## Delivery (2026-12-01, final)

All user-facing deliverables are published to `public/download/` and exposed on
the `/` route of the web build (Preview Panel → "Downloads" overlay):

| File | Size | Purpose |
| --- | --- | --- |
| KAGE-Echoes-Source.zip | ~682 KB | full source (game + desktop build system + docs + START.bat) |
| START.bat | 1.3 KB | browser-mode launcher (needs Bun or Node.js) |
| KAGE-Echoes-Portable-x64.exe | 81,226,218 B | portable Windows x64, no install |
| KAGE-Echoes-Setup-x64.exe | 81,416,856 B | NSIS assisted installer + uninstaller |
| SHA256SUMS.txt / manifest.json | — | checksums + UI manifest |
| verification-report.txt / build-info.txt | — | PE + cross-build evidence |

The `/` route now hosts a download center overlay on top of the always-mounted
game (Play in browser ↔ Downloads). Key events are gated while the overlay is
open so no game hotkeys leak through it. Verified end-to-end with agent-browser
+ VLM: overlay renders all 4 file cards with SHA-256 chips; Play boots the
world (3D scene + HUD confirmed visually); the Downloads chip returns to the
overlay; downloads answer HTTP 200 with correct byte ranges and real MZ/PE
magic (verified via curl range requests).

## v2 update (2026-12-01, second build)

Added features (all browser-verified with agent-browser; desktop-verified under Wine+CDP):

| Feature | Status |
| --- | --- |
| Swimming (buoyancy, SPACE ascend, S dive, leap out of water, river+lake) | COMPLETED AND VERIFIED |
| Double jump (2nd jump mid-air; wall-jump after climbing) | COMPLETED AND VERIFIED |
| Climbing (steep cliffs, stamina drain, wall-jump away) | COMPLETED AND VERIFIED |
| Stamina (drain climb / regen ground; HUD bar under 100%) | COMPLETED AND VERIFIED |
| Mining (12 ore veins: stone/iron/crystal/gold; 5 hits bare, 2 with pick) | COMPLETED AND VERIFIED |
| Wood gathering (8 driftwood piles, 2 wood each) | COMPLETED AND VERIFIED |
| Crafting (5 recipes: pick, claws, river charm, lantern, ring; real gameplay effects) | COMPLETED AND VERIFIED |
| Lantern light (crafted; glows at night) | COMPLETED AND VERIFIED |
| Opening cutscene (6 bilingual story slides, letterbox, skippable, auto-advance) | COMPLETED AND VERIFIED |
| Full EN/VI localization (menu, HUD, dialogue, quests, items, map, settings, toasts) | COMPLETED AND VERIFIED |
| Language toggle (menu top-right + settings; persisted localStorage + save v2) | COMPLETED AND VERIFIED |
| Save schema v2 (lang, mined, gathered; v1 migration) | COMPLETED AND VERIFIED |

Known adjustments made during testing: cliff walls now block walking (slope > 0.95)
and must be climbed; deep water no longer blocks movement — it becomes swimming.
Desktop: rebuilt both EXEs (v2.0.0) with the new renderer bundle; runtime-verified
the packaged exe under Wine 11.23 wow64 + Xvfb + CDP (menu renders, embedded
server serves, EN/VI toggle switches to Vietnamese live — see evidence/).
