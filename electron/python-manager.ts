import { spawn, ChildProcess } from 'child_process'
import path from 'path'
import http from 'http'

let pythonProcess: ChildProcess | null = null
const PORT = 8765

export function startPythonBackend() {
  const backendPath = path.join(__dirname, '../backend')
  pythonProcess = spawn('python', ['-m', 'uvicorn', 'main:app', '--host', '127.0.0.1', '--port', String(PORT)], {
    cwd: backendPath,
    stdio: 'pipe',
  })
  pythonProcess.stdout?.on('data', (d: Buffer) => console.log('[Backend]', d.toString().trim()))
  pythonProcess.stderr?.on('data', (d: Buffer) => console.error('[Backend]', d.toString().trim()))
  pythonProcess.on('exit', (code) => console.log('[Backend] exited with code', code))
}

export function stopPythonBackend() {
  pythonProcess?.kill()
}

export function waitForBackend(timeout = 30000): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now()
    const check = () => {
      http.get(`http://127.0.0.1:${PORT}/health`, (res) => {
        if (res.statusCode === 200) resolve()
        else retry()
      }).on('error', retry)
    }
    const retry = () => {
      if (Date.now() - start > timeout) return reject(new Error('Backend startup timeout'))
      setTimeout(check, 500)
    }
    check()
  })
}
