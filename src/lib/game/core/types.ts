// KAGE: Echoes of the Lost World - shared types & data definitions (bilingual)

import type { L10n } from './i18n'

export type ItemId =
  | 'relic' | 'tablet' | 'ember' | 'charm'
  | 'stone' | 'wood' | 'iron' | 'crystal' | 'gold'
  | 'pick' | 'claws' | 'rivercharm' | 'lantern' | 'ring'

export interface ItemDef {
  id: ItemId
  name: L10n
  desc: L10n
  category: 'quest' | 'collectible' | 'reward' | 'material' | 'tool'
  stack: boolean
  tint: string
}

export const ITEMS: Record<ItemId, ItemDef> = {
  // ---------- quest line ----------
  tablet: {
    id: 'tablet',
    name: { en: 'Weathered Tablet', vi: 'Bia Đá Cổ' },
    desc: {
      en: 'A cracked stone slab from the lake shore. Faint gold script speaks of three sigils that unseal the temple vault.',
      vi: 'Một tấm bia đá nứt từ bờ hồ. Chữ vàng mờ nhạt kể về ba ấn ký có thể mở hầm đền.',
    },
    category: 'quest',
    stack: false,
    tint: '#c9b06a',
  },
  relic: {
    id: 'relic',
    name: { en: 'The Forgotten Relic', vi: 'Thánh Tích Bị Lãng Quên' },
    desc: {
      en: 'An ember of the old world, warm to the touch even through cloth. Elder Haruki has searched a lifetime for this.',
      vi: 'Một tàn lửa của thế giới cũ, ấm nóng cả qua lớp vải. Trưởng Lão Haruki tìm kiếm nó cả một đời.',
    },
    category: 'quest',
    stack: false,
    tint: '#ffd27a',
  },
  ember: {
    id: 'ember',
    name: { en: 'Spirit Ember', vi: 'Hồn Hỏa' },
    desc: {
      en: 'A mote of living light that settles in your palm. The valley whispers louder with each one you gather.',
      vi: 'Một đốm sáng sống đậu trên bàn tay. Thung lũng thì thầm to hơn với từng hạt bạn gom.',
    },
    category: 'collectible',
    stack: true,
    tint: '#e0f29a',
  },
  charm: {
    id: 'charm',
    name: { en: "Kage's Charm", vi: 'Bùa Ky Nối' },
    desc: {
      en: "Elder Haruki's braided cord, tied with river reed. 'The village walks with you now,' he said.",
      vi: 'Sợi dây đan tay của Trưởng Lão Haruki, cột bằng lau sông. "Làng này giờ đi cùng con," ông nói.',
    },
    category: 'reward',
    stack: false,
    tint: '#d88a5a',
  },
  // ---------- materials (mining / gathering) ----------
  stone: {
    id: 'stone',
    name: { en: 'Stone', vi: 'Đá' },
    desc: { en: 'Grey mountain stone, freshly split. The bones of the valley.', vi: 'Đá xám núi vừa tách ra. Xương tủy của thung lũng.' },
    category: 'material',
    stack: true,
    tint: '#a89f92',
  },
  wood: {
    id: 'wood',
    name: { en: 'Driftwood', vi: 'Gỗ Trôi' },
    desc: { en: 'Dry branches gathered from the forest floor. Good for handles and fires.', vi: 'Cành khô nhặt dưới tán rừng. Làm cán dụng cụ và đốt lửa đều tốt.' },
    category: 'material',
    stack: true,
    tint: '#9a7048',
  },
  iron: {
    id: 'iron',
    name: { en: 'Iron Ore', vi: 'Quặng Sắt' },
    desc: { en: 'Rust-flecked ore with a heavy heart. It hums faintly when held near fire.', vi: 'Quặng đốm gỉ, nặng trịch trên tay. Nghe khe khẽ khi gần lửa.' },
    category: 'material',
    stack: true,
    tint: '#c08a6a',
  },
  crystal: {
    id: 'crystal',
    name: { en: 'Crystal Shard', vi: 'Mảnh Pha Lê' },
    desc: { en: 'A cold shard from the high peaks, blue-white and singing in the dusk.', vi: 'Mảnh pha lê lạnh từ đỉnh núi cao, xanh trắng và ngân lên lúc chạng vạng.' },
    category: 'material',
    stack: true,
    tint: '#8fd8e8',
  },
  gold: {
    id: 'gold',
    name: { en: 'Gold Nugget', vi: 'Cục Vàng' },
    desc: { en: 'A small nugget the old mines missed. The temple smiths prized such luck.', vi: 'Cục vàng nhỏ mà những mỏ cũ bỏ sót. Thợ đền thời xưa coi trọng may mắn này.' },
    category: 'material',
    stack: true,
    tint: '#f0cf6a',
  },
  // ---------- crafted tools ----------
  pick: {
    id: 'pick',
    name: { en: 'Stone Pick', vi: 'Cúp Đá' },
    desc: { en: 'Crafted: stone ×3 + driftwood ×2. Mines ore in 2 strikes instead of 5.', vi: 'Chế tạo: đá ×3 + gỗ trôi ×2. Đào quặng chỉ 2 nhát thay vì 5.' },
    category: 'tool',
    stack: false,
    tint: '#b0a898',
  },
  claws: {
    id: 'claws',
    name: { en: 'Climbing Claws', vi: 'Móng Trèo' },
    desc: { en: 'Crafted: iron ×2 + driftwood ×2. Climb 45% faster, stamina drains 40% slower.', vi: 'Chế tạo: sắt ×2 + gỗ trôi ×2. Trèo nhanh hơn 45%, hao thể lực chậm 40%.' },
    category: 'tool',
    stack: false,
    tint: '#d89870',
  },
  rivercharm: {
    id: 'rivercharm',
    name: { en: 'River Charm', vi: 'Bùa Sông' },
    desc: { en: 'Crafted: crystal ×1 + stone ×2. Swim 50% faster through lake and river.', vi: 'Chế tạo: pha lê ×1 + đá ×2. Bơi nhanh hơn 50% qua hồ và sông.' },
    category: 'tool',
    stack: false,
    tint: '#8fc8b8',
  },
  lantern: {
    id: 'lantern',
    name: { en: 'Ember Lantern', vi: 'Đèn Hồn Hỏa' },
    desc: { en: 'Crafted: spirit ember ×3 + iron ×1. Sheds warm light through the night.', vi: 'Chế tạo: hồn hỏa ×3 + sắt ×1. Sáng đèn ấm suốt đêm dài.' },
    category: 'tool',
    stack: false,
    tint: '#f2c26a',
  },
  ring: {
    id: 'ring',
    name: { en: 'Gold Ring', vi: 'Nhẫn Vàng' },
    desc: { en: 'Crafted: gold ×2 + crystal ×1. Light on the hand — travel feels 5% quicker.', vi: 'Chế tạo: vàng ×2 + pha lê ×1. Nhẹ trên tay — mỗi bước nhẹ nhàng hơn 5%.' },
    category: 'tool',
    stack: false,
    tint: '#ffd98a',
  },
}

export interface ItemStack {
  id: ItemId
  qty: number
}

export type PresetName = 'low' | 'medium' | 'high'

export interface Settings {
  preset: PresetName
  renderScale: number
  renderDist: number
  shadows: 'off' | 'low' | 'high'
  vegetation: number
  grass: boolean
  effects: number
  volumeMaster: number
  volumeAmbient: number
  volumeSfx: number
  sensitivity: number
  invertY: boolean
  showFps: boolean
}

export const PRESETS: Record<PresetName, Partial<Settings>> = {
  low: { renderScale: 0.66, renderDist: 96, shadows: 'off', vegetation: 0.55, grass: false, effects: 0.5 },
  medium: { renderScale: 0.85, renderDist: 144, shadows: 'low', vegetation: 0.8, grass: true, effects: 0.8 },
  high: { renderScale: 1.0, renderDist: 208, shadows: 'high', vegetation: 1.0, grass: true, effects: 1.0 },
}

export const DEFAULT_SETTINGS: Settings = {
  preset: 'low',
  renderScale: 0.66,
  renderDist: 96,
  shadows: 'off',
  vegetation: 0.55,
  grass: false,
  effects: 0.5,
  volumeMaster: 0.8,
  volumeAmbient: 0.8,
  volumeSfx: 0.9,
  sensitivity: 1.0,
  invertY: false,
  showFps: false,
}

export const SHADOW_SIZE: Record<Settings['shadows'], number> = { off: 0, low: 1024, high: 2048 }

export interface LandmarkDef {
  id: string
  label: L10n
  x: number
  z: number
  r: number
}

export const LANDMARKS: LandmarkDef[] = [
  { id: 'village', label: { en: 'Emberhollow Village', vi: 'Làng Emberhollow' }, x: 0, z: 40, r: 42 },
  { id: 'lake', label: { en: 'Lake Seren', vi: 'Hồ Seren' }, x: 150, z: 150, r: 82 },
  { id: 'ruins', label: { en: 'Ancient Ruins', vi: 'Tàn Tích Cổ' }, x: -150, z: -110, r: 46 },
  { id: 'temple', label: { en: 'Temple of Kage', vi: 'Đền Kage' }, x: -150, z: -126, r: 24 },
  { id: 'bridge', label: { en: 'Riverbend Bridge', vi: 'Cầu Khúc Sông' }, x: 80, z: 50, r: 16 },
  { id: 'stones', label: { en: 'Whispering Stones', vi: 'Đá Thì Thầm' }, x: -40, z: 120, r: 18 },
  { id: 'peak', label: { en: 'Skyridge Peak', vi: 'Đỉnh Skyridge' }, x: -30, z: -200, r: 36 },
]

export interface QuestSnapshot {
  id: string
  state: 'locked' | 'active' | 'completed'
  stage: number
}

export interface DialogueView {
  speaker: L10n
  text: L10n
  choices: { label: L10n; action: string }[]
}

export interface Toast {
  id: number
  title: L10n
  sub?: L10n
  kind?: 'info' | 'quest' | 'discover' | 'craft'
}
