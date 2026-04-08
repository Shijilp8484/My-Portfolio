import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    open: true,
    watch: {
      // Helps HMR reliably detect changes on Windows + network/mapped drives (e.g. S:\)
      usePolling: true,
      interval: 200
    }
  }
})


