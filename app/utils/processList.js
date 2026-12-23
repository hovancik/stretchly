import { execFile } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import psList from 'ps-list'

const execFileAsync = promisify(execFile)

export function parseProcessList (stdout) {
  return stdout.trim().split(/\r?\n/).map(line => {
    const [pid, ppid, name] = line.split('\t')
    return { pid: Number.parseInt(pid, 10), ppid: Number.parseInt(ppid, 10), name }
  })
}

// ps-list throws on Windows ARM64, but the x86 helper it ships runs there under emulation.
async function windowsArm64ProcessList () {
  const psListDirectory = dirname(createRequire(import.meta.url).resolve('ps-list'))
  const { stdout } = await execFileAsync(join(psListDirectory, 'vendor', 'fastlist-0.3.0-x86.exe'), {
    maxBuffer: 64_000_000,
    windowsHide: true
  })
  return parseProcessList(stdout)
}

export default function processList () {
  return process.platform === 'win32' && process.arch === 'arm64'
    ? windowsArm64ProcessList()
    : psList()
}
