import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,         // <--- مهم جداً
    environment: 'jsdom',  // <--- علشان نقدر نتعامل مع DOM
    setupFiles: './setupTests.js'
  }
})
