import { app, BrowserWindow, ipcMain, Notification } from 'electron';
import path from 'node:path';

let mainWindow: BrowserWindow | null = null;

const createWindow = async () => {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1200,
    minHeight: 760,
    backgroundColor: '#05070f',
    title: 'Butterfly Chats',
    webPreferences: { preload: path.join(__dirname, 'preload.cjs') }
  });
  await mainWindow.loadURL('http://localhost:5173');
};

app.whenReady().then(async () => {
  ipcMain.handle('notify', (_, title: string, body: string) => {
    if (Notification.isSupported()) new Notification({ title, body }).show();
    return true;
  });
  await createWindow();
});

app.on('window-all-closed', () => app.quit());
