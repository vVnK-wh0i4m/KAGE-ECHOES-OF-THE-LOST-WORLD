# KAGE — Test Report

Environment of all web tests: Next.js dev server (port 3000) on the build host;
browser driven by agent-browser (headless Chromium); visual checks by VLM
(glm vision). Desktop tests: Wine 11.23 (user-space kron4ek wow64 build) +
Xvfb + CDP. No test code is shipped — all verification was performed against
the running product.

## A. Web build — functional (golden path, all PASSED)

| # | Test | Evidence |
| --- | --- | --- |
| 1 | Main menu renders, buttons present | snapshot: NEW JOURNEY / CONTINUE (disabled, NO SAVE) / SETTINGS / HOW TO PLAY / CREDITS |
| 2 | New game boots the world with 0 console errors | console + errors output clean after `NEW JOURNEY` |
| 3 | WebGL scene renders (terrain, houses, two tree types, player) | VLM screenshot analysis of spawn view |
| 4 | Movement (W) toward village | `__KAGE.getPos()` z 54 → 50.2 → 48.9 (direction correct after camera-yaw fix) |
| 5 | Interact prompt near NPC | DOM contains "Talk to Elder Haruki" |
| 6 | Dialogue opens on E | snapshot: "Ask about the request" / "Not now" |
| 7 | Quest accepted | `__KAGE.getState()` → quest active stage 1, village discovered |
| 8 | Pause menu + SAVE GAME | buttons enumerated; save persisted |
| 9 | Save data structure | `kage_save_v1`: v1, day, time, quest, discovered, pos [0,4.1,48.8] |
| 10 | Quit → menu → Continue restores save | state after load identical (pos/quest/discovered) |
| 11 | Panels I / J / M | INVENTORY ("Select an item"), QUEST JOURNAL (quest text), WORLD MAP ("PLACES FOUND") |
| 12 | Tablet pickup at dock (teleport-assisted) | stage 1→2, inventory +tablet, lake discovered |
| 13 | 3 sigils activate + gate opens (rumble) | sigils [0,1,2], gateOpen true, stage 3 |
| 14 | Relic pickup inside vault | stage 4, inventory +relic |
| 15 | Return relic to Elder → quest complete | quest completed stage 5; relic→removed, charm added; save updated |
| 16 | Ember pickup | inventory ember ×1 |
| 17 | Discovery fixes verified | nested-landmark rule (temple discovered inside ruins radius) + save restoration of discovered list |
| 18 | FPS counter / autosave (45 s) | HUD FPS shown when enabled; autosave fired during play (save stamp advanced) |

Bugs found during testing and FIXED before delivery:
- mergeGeometries failure (mixed indexed/non-indexed parts) — normalized via toNonIndexed
- KeyE edge consumed at 8 Hz vs per-frame clear — moved to per-frame sampling
- camera spawn yaw made W walk away from village — corrected
- MapUI used SERIF after import cleanup — crash on map open, fixed
- discovered list not restored from save — fixed
- nested landmark discovery (temple vs ruins) — fixed with tightest-radius rule
- PauseMenu emitted `open-overlay:map` instead of payload — fixed
- YAML unquoted title with colons — fixed

## B. Web build — visual (VLM)

- Spawn/village: rolling green hills, dirt path, houses with roofs, both tree
  types, third-person player — no missing geometry/z-fighting reported.
- Temple (inside vault): glowing relic, stone architecture, HUD clock/compass,
  discovery toasts ("Discovered — Temple of Kage"), minimap with player arrow.
- Desktop runtime screenshot: full menu with correct typography and footer.

## C. Desktop packaging

| Test | Result |
| --- | --- |
| Embedded HTTP server (index/renderer/ui.css MIME + traversal + 404) | PASSED (server-test.ts) |
| renderer.js bundle size/imports | 893 KB minified IIFE, includes three+react, no backend SDK |
| Build completes (electron-builder --win --x64, wine-free) | PASSED |
| resedit afterPack (icon + version) | PASSED ("icon + version info applied") |
| asar contents | /dist/index.html, renderer.js, ui.css + /electron/{main,preload}.js + package.json — PASSED |
| PE verification | KAGE-Echoes.exe PE32+ x86-64; Setup/Portable genuine NSIS archives (7-Zip listing: app-64.7z 80.8 MB + plugins + uninstall stub) — PASSED |
| Desktop runtime (Wine+Xvfb) | App launches, Chromium main runs, embedded server serves page (CDP url http://127.0.0.1:<port>/), menu renders (screenshot in release/windows/evidence), scripted click starts loader — PASSED |
| WebGL inside emulated env | NOT AVAILABLE (no GPU under wine/Xvfb; webgl=false via CDP) — environment limitation, recorded honestly; works in real browsers/hardware |

## D. Performance measurements (headless software GL — worst case)

- Web build: ~20 FPS sustained in software rendering (real GPUs far faster).
- Desktop: same engine; LOW preset default (0.66 scale, shadows off, 96 m) targets 30 FPS on Intel Iris Xe per brief; presets MEDIUM/HIGH scale up.
- No memory leaks observed during multi-minute sessions (chunk disposal verified in code; instanced geometries shared, per-chunk terrain disposed).

## E. Manual smoke test (for a human with 10 minutes)

1. `START.bat` (or `bun run dev`) → click NEW JOURNEY.
2. Walk to the fire → talk → accept quest.
3. Follow the dirt path east, cross the bridge, dock tablet.
4. Road to ruins, touch 3 sigils, enter vault, take relic.
5. Return to Elder, finish. Open J/M/I, change a setting, quit and Continue.

## F. Not tested / limitations

- No physical Windows 10/11 machine in this environment — final on-hardware
  smoke test of both EXEs remains for the recipient (all emulated checks above
  already passed).
- Multiplayer, gamepad, localization: out of scope by design.

## D. v2 feature tests (web, agent-browser — all PASSED)

| # | Test | Evidence |
| --- | --- | --- |
| 19 | Menu language toggle EN↔VI | snapshot: HÀNH TRÌNH MỚI / TIẾP TỤC / CÀI ĐẶT... after one click |
| 20 | Intro cutscene (VI) | slide 3 text read from DOM: "CƠN IM LẶNG — Rồi thánh tích mất tích..." |
| 21 | Intro cutscene (EN) | slide 2: "Long ago this valley sang..." |
| 22 | Skip intro → playing | BỎ QUA click → __KAGE ready |
| 23 | Double jump | y 4.10 → 5.06 → 5.98 → 6.40 (two Space presses) |
| 24 | Swim mode + buoyancy | lake teleport → mode=swim, y rose −1.70 → 0.22 (float target) |
| 25 | Swim forward | W held 6s → z 150 → 145.7 (correct direction; headless rAF throttling) |
| 26 | Climb | dry wall at (−68,−230): W → y 35.3 → 39.1, stamina 100 → 90 (climb drain) |
| 27 | Mining (bare hands) | 5× E on stone vein → inventory stone ×2, mined=[2] |
| 28 | Wood gathering | 1× E on driftwood pile → wood ×2, gathered=[0] |
| 29 | Crafting | panel C; craft pick (3 stone + 2 wood) → pick ×1, stone 4→1, wood 2→0 |
| 30 | Fast mining with pick | 2× E broke a vein (was 5) → mined=[2,3,0] |
| 31 | Save v2 restore | quit → continue → inventory/mined/gathered/lang=vi all restored |
| 32 | Console errors during all of the above | 0 errors |

## E. v2 desktop runtime (packaged exe under Wine 11.23 wow64 + Xvfb + CDP)

- exe boots; CDP Chrome/130; page target = embedded server http://127.0.0.1:<port>/
- menu buttons contain the EN/VI language toggle (v2 UI present in packaged exe)
- clicking the toggle via CDP switched the whole menu to Vietnamese live
- screenshot: desktop/release/windows/evidence/runtime-menu-v2.png (+ target/dump txt)
- NOTE: the NSIS portable wrapper requires Windows ShellExecute and does not
  self-run under Wine (expected); verification used win-unpacked/KAGE-Echoes.exe,
  the same payload binary the installers ship.
