import glsl from 'vite-plugin-glsl'
import { defineConfig } from 'vite'
import path from 'path'

const dirname = path.resolve()

export default defineConfig({
    publicDir: false,
    resolve:
    {
        alias:
        {
            '@': path.resolve(dirname, './src/Game'),
            '@components': path.resolve(dirname, './src/Components'),
            '@test': path.resolve(dirname, './test'),
            '@server': path.resolve(dirname, './server'),
            '@index': path.resolve(dirname, './index.html'),
            '@config': path.resolve(dirname, './src/config'),
            '@assets': path.resolve(dirname, './public/assets'),
            '@scripts': path.resolve(dirname, './public/scripts')
        }
    },
    plugins:
        [
            glsl({ watch: true })
        ],
    server:
    {
        host: true,
        open: true
    }
    ,
    build: {
        emptyOutDir: false,
        chunkSizeWarningLimit: 1000,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('three')) return 'three-vendor';
                        if (id.includes('gl-matrix') || id.includes('simplex-noise')) return 'math-vendor';
                        return 'vendor';
                    }
                }
            }
        }
    }
})
