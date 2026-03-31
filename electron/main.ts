import { app, BrowserWindow } from 'electron'
import path from 'path'
import { startPythonBackend, stopPythonBackend, waitForBackend } from './python-manager'

let mainWindow: BrowserWindow | null = null

async function createWindow() {
  await startPythonBackend()
  await waitForBackend()
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'AI视频平台',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    },
  })
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(createWindow)
app.on('before-quit', stopPythonBackend)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
