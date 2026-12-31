const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('millApp', {
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close: () => ipcRenderer.send('window:close'),

  notify: (title, body) => ipcRenderer.invoke('notify', { title, body }),

  openExternal: (url) => ipcRenderer.invoke('open-external', url),

  loadProgress: (key) => ipcRenderer.invoke('store:load', key),
  saveProgress: (key, value) => ipcRenderer.invoke('store:save', { key, value }),

  // Tutor IA real (proxy no processo principal — a chave nunca chega ao renderer)
  aiGetConfig: () => ipcRenderer.invoke('ai:get-config'),
  aiSetConfig: (payload) => ipcRenderer.invoke('ai:set-config', payload || {}),
  aiTest: () => ipcRenderer.invoke('ai:test'),
  aiChat: (payload) => ipcRenderer.invoke('ai:chat', payload || {}),
  aiAbort: (id) => ipcRenderer.invoke('ai:abort', id),
  onAiEvent: (cb) => {
    ipcRenderer.on('ai:event', (event, data) => { try { cb(data); } catch (e) {} });
  }
});