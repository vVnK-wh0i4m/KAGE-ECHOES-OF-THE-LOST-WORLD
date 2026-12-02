// World constants for KAGE

export const WORLD_HALF = 256
export const CHUNK = 32
export const CHUNKS = (WORLD_HALF * 2) / CHUNK // 16
export const WATER_Y = 0.35
export const SEED = 1379
export const DAY_SECONDS = 720 // real seconds per full 24h cycle
export const GRAVITY = -22

export const VILLAGE = { x: 0, z: 40 }
export const LAKE = { x: 150, z: 150, r: 84 }
export const RUINS = { x: -150, z: -110 }
export const TEMPLE = { x: -150, z: -126, half: 6.5, top: 7.45 }
export const STONES = { x: -40, z: 120 }

export const RIVER_PTS: [number, number][] = [
  [-80, -200],
  [-40, -120],
  [10, -40],
  [80, 50],
  [150, 150],
]

export const PATHS: [number, number][][] = [
  [
    [0, 40],
    [60, 42],
    [80, 50],
    [120, 95],
    [140, 140],
  ],
  [
    [0, 40],
    [-70, -30],
    [-142, -108],
  ],
  [
    [0, 40],
    [-24, 78],
    [-40, 120],
  ],
]

// Bridge crosses the river at (80,50); deck long axis is perpendicular to river flow
export const BRIDGE = { x: 80, z: 50, halfSpan: 9.5, halfWid: 2.3, arch: 0.45 }
// Dock runs from shore into the lake along the (1,1) diagonal
export const DOCK = { sx: 110, sz: 110, ex: 134, ez: 134, halfWid: 1.5 }
