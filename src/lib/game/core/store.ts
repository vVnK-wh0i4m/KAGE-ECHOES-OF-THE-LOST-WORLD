// Central UI state store (zustand) + tiny event bus shared by engine and React UI.
// The Three.js engine reads/writes this store; React components subscribe to slices.

import { create } from 'zustand'
import { DEFAULT_SETTINGS, type DialogueView, type ItemStack, type QuestSnapshot, type Settings, type Toast } from './types'
import type { Lang, L10n } from './i18n'

export type OverlayName = 'pause' | 'inventory' | 'journal' | 'map' | 'settings' | 'credits' | 'howto' | 'craft' | null

interface UIState {
  phase: 'menu' | 'loading' | 'intro' | 'playing'
  loadingMsg: string
  overlay: OverlayName
  dialogue: DialogueView | null
  pointerLocked: boolean
  prompt: L10n | null
  region: L10n | null
  clock: string
  heading: number
  pos: { x: number; z: number }
  objective: L10n | null
  objTarget: { x: number; z: number } | null
  distance: number | null
  fps: number
  stamina: number
  lang: Lang
  toasts: Toast[]
  inventory: ItemStack[]
  quests: QuestSnapshot[]
  discovered: string[]
  sigils: number[]
  gateOpen: boolean
  settings: Settings
  hasSave: boolean
  saveStamp: string | null
  resting: boolean

  setPhase: (p: UIState['phase']) => void
  setLoading: (msg: string) => void
  setOverlay: (o: OverlayName) => void
  setDialogue: (d: DialogueView | null) => void
  setPointer: (locked: boolean) => void
  setPrompt: (p: L10n | null) => void
  setHud: (p: Partial<Pick<UIState, 'clock' | 'heading' | 'pos' | 'objective' | 'objTarget' | 'distance' | 'fps' | 'region'>>) => void
  pushToast: (t: Omit<Toast, 'id'>) => void
  dismissToast: (id: number) => void
  discover: (id: string, label: L10n) => void
  syncProgress: (p: { inventory: ItemStack[]; quests: QuestSnapshot[]; discovered: string[]; sigils: number[]; gateOpen: boolean }) => void
  applySettings: (p: Partial<Settings>) => void
  setSaveInfo: (has: boolean, stamp: string | null) => void
  setResting: (b: boolean) => void
  setStamina: (s: number) => void
  setLang: (l: Lang) => void
}

function loadSettings(): Settings {
  if (typeof window === 'undefined') return { ...DEFAULT_SETTINGS }
  try {
    const raw = window.localStorage.getItem('kage_settings_v1')
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    /* corrupted settings fall back to defaults */
  }
  return { ...DEFAULT_SETTINGS }
}

function loadLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    const raw = window.localStorage.getItem('kage_lang_v1')
    if (raw === 'en' || raw === 'vi') return raw
    // Vietnamese browsers get Vietnamese by default; everyone else English
    if (typeof navigator !== 'undefined' && (navigator.language || '').toLowerCase().startsWith('vi')) return 'vi'
  } catch {
    /* ignore */
  }
  return 'en'
}

let toastSeq = 1

export const useGame = create<UIState>((set, get) => ({
  phase: 'menu',
  loadingMsg: '',
  overlay: null,
  dialogue: null,
  pointerLocked: false,
  prompt: null,
  region: null,
  clock: 'Day 1 · 08:00',
  heading: 0,
  pos: { x: 0, z: 52 },
  objective: null,
  objTarget: null,
  distance: null,
  fps: 0,
  stamina: 1,
  lang: loadLang(),
  toasts: [],
  inventory: [],
  quests: [{ id: 'relic', state: 'locked', stage: 0 }],
  discovered: [],
  sigils: [],
  gateOpen: false,
  settings: loadSettings(),
  hasSave: false,
  saveStamp: null,
  resting: false,

  setPhase: (phase) => set({ phase }),
  setLoading: (loadingMsg) => set({ loadingMsg }),
  setOverlay: (overlay) => set({ overlay }),
  setDialogue: (dialogue) => set({ dialogue }),
  setPointer: (pointerLocked) => set({ pointerLocked }),
  setPrompt: (prompt) => set({ prompt }),
  setHud: (p) => set(p),
  pushToast: (t) => {
    const id = toastSeq++ + Math.floor(Math.random() * 1000)
    set({ toasts: [...get().toasts, { ...t, id }] })
    window.setTimeout(() => get().dismissToast(id), 4600)
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
  discover: (id, label) => {
    if (get().discovered.includes(id)) return
    set({ discovered: [...get().discovered, id] })
    get().pushToast({ title: { en: 'Discovered', vi: 'Đã khám phá' }, sub: label, kind: 'discover' })
  },
  syncProgress: (p) => set(p),
  applySettings: (p) => {
    const settings = { ...get().settings, ...p }
    set({ settings })
    try {
      window.localStorage.setItem('kage_settings_v1', JSON.stringify(settings))
    } catch {
      /* storage may be unavailable; settings still apply for this session */
    }
  },
  setSaveInfo: (hasSave, saveStamp) => set({ hasSave, saveStamp }),
  setResting: (resting) => set({ resting }),
  setStamina: (stamina) => set({ stamina }),
  setLang: (lang) => {
    set({ lang })
    try {
      window.localStorage.setItem('kage_lang_v1', lang)
    } catch {
      /* ignore */
    }
  },
}))

// Tiny event bus for engine <-> UI commands (e.g. dialogue choices, menu buttons)
type Handler = (payload?: unknown) => void
const handlers = new Map<string, Set<Handler>>()

export const bus = {
  on(evt: string, fn: Handler): () => void {
    let s = handlers.get(evt)
    if (!s) {
      s = new Set()
      handlers.set(evt, s)
    }
    s.add(fn)
    return () => s!.delete(fn)
  },
  off(evt: string, fn: Handler) {
    handlers.get(evt)?.delete(fn)
  },
  emit(evt: string, payload?: unknown) {
    handlers.get(evt)?.forEach((fn) => fn(payload))
  },
}
