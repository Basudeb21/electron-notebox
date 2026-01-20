const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");
const { registerIpcHandlers } = require("./ipc");
let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,

        minWidth: 800,
        minHeight: 500,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true
        }
    });

    mainWindow.loadURL("http://localhost:3000");

    // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    registerIpcHandlers();
    createWindow();
});
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
