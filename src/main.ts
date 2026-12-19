import { app, BrowserWindow, ipcMain, net, protocol } from 'electron'
import path from 'node:path'
import started from 'electron-squirrel-startup'
import fs from "node:fs/promises"
import { pathToFileURL } from 'node:url'

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
	app.quit()
}

const createWindow = () => {
	// Create the browser window.
	const mainWindow = new BrowserWindow({
		width: 1280,
		height: 768,
		webPreferences: {
		preload: path.join(__dirname, 'preload.cjs'),
		},
	})

	// and load the index.html of the app.
	if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
		mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL)
	} else {
		mainWindow.loadFile(
			path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
		)
	}

	// Open the DevTools.
	// mainWindow.webContents.openDevTools()
}

protocol.registerSchemesAsPrivileged([
	{
		scheme: "pic",
		privileges: {
			standard: true,
			secure: true,
			supportFetchAPI: true,
			stream: true
		}
	},
]);

ipcMain.handle("load-pictures", async () => {
	const dir = app.getPath("pictures")
	const files = await fs.readdir(dir)
	return files.filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f))
})

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
	protocol.handle("pic", (request) => {
		const name = decodeURIComponent(new URL(request.url).pathname.slice(1));
		const picturesDir = app.getPath("pictures");
		const fullPath = path.join(picturesDir, name);
	
		// block paths like ../../secret.txt
		if (!fullPath.startsWith(picturesDir + path.sep)) {
			return new Response("forbidden", { status: 403 });
		}
		return net.fetch(pathToFileURL(fullPath).toString());
	});
	createWindow()

	// On OS X it's common to re-create a window in the app when the
	// dock icon is clicked and there are no other windows open.
	app.on('activate', () => {
		if (BrowserWindow.getAllWindows().length === 0) {
			createWindow()
		}
	})
	
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') {
		app.quit()
	}
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
