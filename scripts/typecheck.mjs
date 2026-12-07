import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const tsc = join(
  dirname(createRequire(import.meta.url).resolve('typescript/package.json')),
  'bin/tsc',
)

const child = spawn(
  process.execPath,
  [
    tsc,
    '--build',
    '--watch',
    '--preserveWatchOutput',
    '--pretty',
    join(root, 'tsconfig.json'),
  ],
  {
    cwd: root,
    stdio: 'inherit',
  },
)

let stopping = false

const stop = () => {
  if (stopping) {
    return
  }
  stopping = true
  child.kill('SIGTERM')
}

child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.exit(1)
    return
  }
  process.exit(code ?? 1)
})

process.on('SIGINT', stop)
process.on('SIGTERM', stop)
