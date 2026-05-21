import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('desktopAPI', {
  notify: (title: string, body: string) => ipcRenderer.invoke('notify', title, body)
});
