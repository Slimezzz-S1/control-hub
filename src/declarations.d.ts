/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />
/// <reference types="vite-plugin-svgr/client" />
/// <reference types="vite/client" />
declare module '*.css';

export {}
declare global {
	interface Window {
		api : {
			loadPictures : () => Promise<string[]>
		}
	}
}