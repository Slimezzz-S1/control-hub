import { defineConfig } from 'vite'
import react from "@vitejs/plugin-react"
import tailwindcss from '@tailwindcss/vite'
import svgr from "vite-plugin-svgr"

// https://vitejs.dev/config
export default defineConfig({
	resolve : {
		tsconfigPaths : true
	},
    plugins : [
        react(),
        tailwindcss(),
		svgr()
    ]
})