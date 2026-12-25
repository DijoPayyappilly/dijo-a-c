const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
if (!app.requestSingleInstanceLock()) app.quit();
let win;
app.on('second-instance', () => { if (win) { win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1200, height: 800, icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: false, sandbox: false }
  });
  win.maximize();
  win.loadFile('index.html');
});
// Restores typing focus after message boxes on Windows
ipcMain.on('refocus', () => { if (win) { win.blur(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
