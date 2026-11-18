import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const services = [
  spawn(process.execPath, [resolve(root, 'node_modules/vite/bin/vite.js')], {
    cwd: root,
    stdio: 'inherit',
  }),
  spawn(process.execPath, [resolve(root, 'server/src/index.js')], {
    cwd: resolve(root, 'server'),
    stdio: 'inherit',
  }),
]

let shuttingDown = false
function shutdown(code = 0) {
  if (shuttingDown) return
  shuttingDown = true
  for (const service of services) {
    if (!service.killed) service.kill()
  }
  process.exitCode = code
}

for (const service of services) {
  service.on('error', (error) => {
    console.error('Could not start a Daraja development service:', error.message)
    shutdown(1)
  })
  service.on('exit', (code) => {
    if (!shuttingDown) shutdown(code ?? 1)
  })
}

process.on('SIGINT', () => shutdown())
process.on('SIGTERM', () => shutdown())
