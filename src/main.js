const { app, BrowserWindow, shell, session } = require('electron');

const MUSIC_URL = 'https://music.youtube.com/';
const TRUSTED_HOSTS = [
  'music.youtube.com', 'youtube.com', 'www.youtube.com',
  'accounts.google.com', 'google.com', 'www.google.com',
  'googleusercontent.com', 'ytimg.com', 'ggpht.com',
];

function isTrustedUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && TRUSTED_HOSTS.some((host) =>
      url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    title: 'Velune',
    backgroundColor: '#0f0f0f',
    autoHideMenuBar: true,
    webPreferences: {
      partition: 'persist:velune',
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.loadURL(MUSIC_URL);
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isTrustedUrl(url)) return { action: 'allow' };
    shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!isTrustedUrl(url)) event.preventDefault();
  });
}

app.setName('Velune');
app.setAppUserModelId('com.velune.pc');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });

  app.whenReady().then(() => {
    session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
      callback(['media', 'notifications', 'fullscreen'].includes(permission));
    });
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
