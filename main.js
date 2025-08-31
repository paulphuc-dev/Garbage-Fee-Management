// Modules to control application life and create native browser window
const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('node:path')
const initializeDatabase = require('./config/dbconfig.js');
const Invoice = require('./config/invoice.js'); // Đảm bảo đường dẫn đúng


function createWindow () {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 720,
    frame: false, // Ẩn thanh tiêu đề mặc định
    titleBarStyle: 'hidden',
    roundedCorners: true,
    icon: path.join(__dirname, 'assets', 'Icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,   // Cấu hình đúng
      contextIsolation: true
    }
  })

  // and load the index.html of the app.
  mainWindow.loadFile('loadingscreen.html')
  
  ipcMain.on('window-control', (event, action) => {
        if (action === 'minimize') mainWindow.minimize()
        else if (action === 'maximize') mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize()
        else if (action === 'close') mainWindow.close()
    })
  // Open the DevTools.
  // mainWindow.webContents.openDevTools()
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(async () => {
  await initializeDatabase();
  
  
  const dbPath = path.join(app.getPath('userData'), 'myapp.sqlite');
  const invoices = new Invoice(dbPath); // Khởi tạo đúng

  ipcMain.handle('getAllInvoices', async (event, year) => {
    //console.log(">> Năm được truyền từ renderer:", year);
    const result = await invoices.getAllInvoice(year);
    return result.success ? result.data : [];
  });

  createWindow();
  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  });
    
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
