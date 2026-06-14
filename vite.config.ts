import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Put Vite's dep-cache outside any OneDrive/synced folder
const cacheDir = (process.env.LOCALAPPDATA ?? 'C:/Temp') + '/vite-caches/eleraky'

export default defineConfig({
  plugins: [react()],
  cacheDir,
})
