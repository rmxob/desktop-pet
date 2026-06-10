const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;

  mainWindow = new BrowserWindow({
    width: 430,
    height: 320,
    x: Math.max(20, width - 470),
    y: Math.max(20, height - 380),
    frame: false,
    transparent: true,
    resizable: false,
    hasShadow: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    fullscreenable: false,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.setBackgroundColor('#00000000');
  mainWindow.setAlwaysOnTop(true, 'floating');
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

ipcMain.on('window:close', () => {
  app.quit();
});

ipcMain.handle('window:get-position', (event) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  return window ? window.getPosition() : [0, 0];
});

ipcMain.on('window:set-position', (event, x, y) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) {
    window.setPosition(Math.round(x), Math.round(y), false);
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
