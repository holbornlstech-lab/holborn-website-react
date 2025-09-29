import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    open: true,
    historyApiFallback: true, // ✅ Redirect unknown routes to index.html
  }
})
