// Desktop renderer entry: mounts the exact same React GameShell used by the web build

import { createRoot } from 'react-dom/client'
import GameShell from '@/components/game/GameShell'

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(<GameShell />)
}
