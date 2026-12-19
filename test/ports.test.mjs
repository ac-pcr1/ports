import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(new URL('../ports.mjs', import.meta.url))
const cli = (...a) => spawnSync(process.execPath, [bin, ...a], { encoding: 'utf8', stdin: 'ignore' })
const freePort = () => new Promise((r) => { const s = createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)) }) })

test('next returns a bindable port', async () => {
  const p = await freePort()
  assert.equal(cli('next', String(p)).stdout.trim(), String(p))
})

test('list, free (needs --yes without a terminal), then next skips it', async () => {
  const port = await freePort()
  const holder = spawn(process.execPath, ['-e', `require('net').createServer().listen(${port}, '0.0.0.0'); setInterval(()=>{}, 1e3)`])
  await new Promise((r) => setTimeout(r, 700))
  try {
    assert.match(cli('list', String(port)).stdout, new RegExp(`${port}\\s+pid ${holder.pid}`))
    assert.notEqual(cli('next', String(port)).stdout.trim(), String(port))
    assert.equal(cli('free', String(port)).status, 1) // refuses without --yes when not a terminal
    assert.equal(cli('free', String(port), '--yes').status, 0)
    assert.match(cli('list', String(port)).stdout, /Nothing is listening/)
  } finally { holder.kill() }
})

test('bad usage exits 2', () => {
  assert.equal(cli('bogus').status, 2)
  assert.equal(cli('next', '99999').status, 2)
})
