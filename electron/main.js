const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800
  });
console.log("BUILD ELECTRON:", __dirname);

  const indexPath = app.isPackaged
    ? path.join(process.resourcesPath, "clientes", "www", "index.html")
    : path.join(__dirname, "..", "clientes", "www", "index.html"); // dev

  win.loadFile(indexPath);
}

app.whenReady().then(createWindow);
