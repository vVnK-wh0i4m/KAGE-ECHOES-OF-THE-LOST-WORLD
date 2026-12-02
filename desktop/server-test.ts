// Smoke test for the embedded game server (same module Electron uses)

import { createGameServer } from './src/electron/server'

const game = await createGameServer('./dist')
console.log(`server listening on 127.0.0.1:${game.port}`)

const get = async (p: string): Promise<{ status: number; type: string; body: string }> => {
  const res = await fetch(`http://127.0.0.1:${game.port}${p}`)
  const body = await res.text()
  return { status: res.status, type: res.headers.get('content-type') || '', body: body }
}

const t1 = await get('/')
console.log('index.html:', JSON.stringify(t1))
const t2 = await get('/renderer.js')
console.log('renderer.js:', JSON.stringify({ ...t2, body: t2.body.slice(0, 40) }))
const t3 = await get('/ui.css')
console.log('ui.css:', JSON.stringify(t3))
const t4 = await get('/../../../etc/passwd')
console.log('traversal attempt (should be 403/404):', t4.status)
const t5 = await get('/missing.js')
console.log('missing file (should be 404):', t5.status)

const ok = t1.status === 200 && t1.body.includes('root') && t2.status === 200 && t2.type.includes('javascript') && t3.status === 200 && t3.type.includes('css') && (t4.status === 403 || t4.status === 404) && t5.status === 404
console.log(ok ? 'SERVER TEST PASSED' : 'SERVER TEST FAILED')
await game.close()
process.exit(ok ? 0 : 1)
