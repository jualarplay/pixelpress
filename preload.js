const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveFile: (arrayBuffer, defaultFileName) => ipcRenderer.invoke('save-file-direct', arrayBuffer, defaultFileName)
});