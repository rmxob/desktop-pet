const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('remPet', {
  close: () => ipcRenderer.send('window:close'),
  getPosition: () => ipcRenderer.invoke('window:get-position'),
  setPosition: (x, y) => ipcRenderer.send('window:set-position', x, y)
});
