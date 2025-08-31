const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electron', {
    sendWindowControl: (action) => ipcRenderer.send('window-control', action),
    getAllInvoices: (year) => ipcRenderer.invoke('getAllInvoices', year)
})