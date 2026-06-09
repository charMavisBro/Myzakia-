import { defineConfig } from 'vitest/config'
import glsl from 'vite-plugin-glsl'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/Game'),
      '@Game': path.resolve(__dirname, './src/Game'),
      '@components': path.resolve(__dirname, './src/Components'),
      '@config': path.resolve(__dirname, './src/config'),
      '@lib': path.resolve(__dirname, './src/lib'),
      '@server': path.resolve(__dirname, './server'),
      '@state': path.resolve(__dirname, './src/State'),
      '@assets': path.resolve(__dirname, './public/assets'),
      '@resources': path.resolve(__dirname, './resources')
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/lib/setupTests.js',
  },
  plugins:
    [
      glsl({ watch: true })
    ],
  server:
  {
    host: true,
    open: true
  },
})
