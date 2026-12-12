const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const profFile = path.join(app.getPath('userData'), 'profile.json');

ipcMain.on('save-prof', (e, data) => {
  try { fs.writeFileSync(profFile, data, 'utf8'); } catch (err) {}
});

ipcMain.on('load-prof', (e) => {
  try {
    e.returnValue = fs.existsSync(profFile) ? fs.readFileSync(profFile, 'utf8') : '';
  } catch (err) { e.returnValue = ''; }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });
  win.loadFile('index.html.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
