// Desktop app: a window onto the live site, so new sessions and app updates arrive by themselves.
// The site's offline cache keeps it working without a connection once it has loaded.
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const SITE = 'https://jet596.github.io/open-session-trainer/';
const START = SITE + '?app=1';
const external = url => { if (/^https?:\/\//.test(url)) shell.openExternal(url); };

if (!app.requestSingleInstanceLock()) app.quit();

let win;
function open(){
  win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 360, minHeight: 520,
    backgroundColor: '#0a0c0b', autoHideMenuBar: true, title: 'Session Trainer',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {contextIsolation: true, sandbox: true}
  });
  // anything outside the app (GitHub token page, docs) opens in the normal browser
  win.webContents.setWindowOpenHandler(({url}) => { external(url); return {action: 'deny'}; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(SITE) && !url.startsWith('file:')){ e.preventDefault(); external(url); } });
  win.webContents.on('did-fail-load', (e, code, desc, url, main) => { if (main && code !== -3) win.loadFile(path.join(__dirname, 'offline.html')); });
  win.loadURL(START);
}

app.on('second-instance', () => { if (win){ if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(open);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) open(); });
