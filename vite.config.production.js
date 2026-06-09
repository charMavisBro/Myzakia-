import glsl from 'vite-plugin-glsl'
import { defineConfig } from 'vite'
import path from 'path'

const dirname = path.resolve()

// Production-optimized Vite configuration
export default defineConfig({
    publicDir: false,
    resolve: {
        alias: {
            '@': path.resolve(dirname, './src//Game'),
            '@components': path.resolve(dirname, './src/Components'),
            '@config': path.resolve(dirname, './src/config'),
            '@assets': path.resolve(dirname, './public/assets'),
            '@scripts': path.resolve(dirname, './scripts'),
            '@test': path.resolve(dirname, './test'),
            '@public': path.resolve(dirname, './public'),
            '@index': path.resolve(dirname, './index.html')
        }
    },
    plugins: [
        glsl({
            watch: false, // Disable watch in production
            compress: true // Compress GLSL shaders
        })
    ],
    build: {
        emptyOutDir: false,
        // Output directory
        outDir: 'dist',
        
        // Generate source maps for debugging (set to false for smaller builds)
        sourcemap: false,
        
        // Minification
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true, // Remove console.log statements
                drop_debugger: true, // Remove debugger statements
                pure_funcs: ['console.log', 'console.info', 'console.debug'] // Remove specific console methods
            }
        },
        
        // Chunk size warnings
        chunkSizeWarningLimit: 1000,
        
        // Rollup options
        rollupOptions: {
            output: {
                // Manual chunks for better caching
                manualChunks: {
                    'three': ['three'],
                    'vendor': ['simplex-noise', 'seedrandom', 'lil-gui', 'stats.js']
                },
                // Asset file naming
                assetFileNames: (assetInfo) => {
                    let extType = assetInfo.name.split('.').at(1);
                    if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
                        extType = 'images';
                    } else if (/woff|woff2|eot|ttf|otf/i.test(extType)) {
                        extType = 'fonts';
                    } else if (/mp3|wav|ogg/i.test(extType)) {
                        extType = 'audio';
                    }
                    return `assets/${extType}/[name]-[hash][extname]`;
                },
                // Chunk file naming
                chunkFileNames: 'assets/js/[name]-[hash].js',
                entryFileNames: 'assets/js/[name]-[hash].js'
            }
        },
        
        // Asset handling
        assetsInlineLimit: 4096, // Inline assets smaller than 4kb
        
        // CSS code splitting
        cssCodeSplit: true,
        
        // Target modern browsers
        target: 'es2015',
        
        // Optimize dependencies
        commonjsOptions: {
            transformMixedEsModules: true
        }
    },
    
    // Optimization
    optimizeDeps: {
        include: ['three', 'simplex-noise', 'seedrandom'],
        exclude: []
    },
    
    // Server configuration (for preview)
    preview: {
        port: 4173,
        strictPort: false,
        host: true,
        open: true
    },
    
    // Base public path
    base: './',
    
    // Define global constants
    define: {
        __DEV__: false,
        __PROD__: true,
        'process.env.NODE_ENV': JSON.stringify('production')
    }
})
