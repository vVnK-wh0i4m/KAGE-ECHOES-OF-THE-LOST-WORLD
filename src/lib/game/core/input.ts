// Keyboard / mouse input with pointer-lock support

import { useGame, bus } from './store'

const GAME_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'KeyE', 'KeyI', 'KeyJ', 'KeyM', 'KeyC', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'])

export class Input {
  keys = new Set<string>()
  private pressed = new Set<string>()
  mouseDX = 0
  mouseDY = 0
  locked = false
  private canvas: HTMLCanvasElement
  private disposed = false

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    document.addEventListener('mousemove', this.onMouseMove)
    document.addEventListener('pointerlockchange', this.onLockChange)
    canvas.addEventListener('mousedown', this.onCanvasDown)
  }

  private onKeyDown = (e: KeyboardEvent) => {
    const st = useGame.getState()
    const playing = st.phase === 'playing'
    if (playing && GAME_KEYS.has(e.code)) e.preventDefault()
    if (e.repeat) return
    this.keys.add(e.code)
    this.pressed.add(e.code)
  }

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code)
  }

  private onMouseMove = (e: MouseEvent) => {
    if (this.locked) {
      this.mouseDX += e.movementX
      this.mouseDY += e.movementY
    }
  }

  private onLockChange = () => {
    this.locked = document.pointerLockElement === this.canvas
    useGame.getState().setPointer(this.locked)
    const st = useGame.getState()
    if (!this.locked && st.phase === 'playing' && !st.overlay && !st.dialogue) {
      bus.emit('request-pause')
    }
  }

  private onCanvasDown = () => {
    const st = useGame.getState()
    if (st.phase === 'playing' && !st.overlay && !st.dialogue && !this.locked) {
      this.requestLock()
    }
  }

  down(code: string): boolean {
    return this.keys.has(code)
  }

  edge(code: string): boolean {
    if (this.pressed.has(code)) {
      this.pressed.delete(code)
      return true
    }
    return false
  }

  consumeMouse(): { dx: number; dy: number } {
    const d = { dx: this.mouseDX, dy: this.mouseDY }
    this.mouseDX = 0
    this.mouseDY = 0
    return d
  }

  requestLock() {
    try {
      const p = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined
      if (p && typeof p.catch === 'function') p.catch(() => {})
    } catch {
      /* pointer lock may be denied; game stays playable without mouse look capture */
    }
  }

  exitLock() {
    if (this.locked) document.exitPointerLock()
  }

  endFrame() {
    this.pressed.clear()
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    document.removeEventListener('mousemove', this.onMouseMove)
    document.removeEventListener('pointerlockchange', this.onLockChange)
    this.canvas.removeEventListener('mousedown', this.onCanvasDown)
  }
}
