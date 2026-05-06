import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
  },
  // On macOS, you can set the BROWSER environment variable to open Brave
  // This is typically done in the package.json scripts or terminal
})
