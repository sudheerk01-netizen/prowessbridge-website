import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import JavaScriptObfuscator from 'javascript-obfuscator';

function obfuscateAppBundle(): Plugin {
  return {
    name: 'prowessbridge-obfuscate-app-bundle',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, output] of Object.entries(bundle)) {
        // Obfuscate our proprietary application entry chunk after Terser minification,
        // keeping third-party React/Framer/Lucide vendor chunks lean and crash-free.
        if (output.type === 'chunk' && output.isEntry && fileName.endsWith('.js')) {
          const result = JavaScriptObfuscator.obfuscate(output.code, {
            compact: true,
            controlFlowFlattening: false,
            deadCodeInjection: false,
            debugProtection: false,
            disableConsoleOutput: true,
            identifierNamesGenerator: 'hexadecimal',
            log: false,
            numbersToExpressions: false,
            renameGlobals: false,
            selfDefending: false,
            simplify: true,
            splitStrings: false,
            stringArray: true,
            stringArrayCallsTransform: false,
            stringArrayEncoding: ['base64'],
            stringArrayIndexShift: true,
            stringArrayRotate: true,
            stringArrayShuffle: true,
            stringArrayWrappersCount: 1,
            stringArrayWrappersChainedCalls: true,
            stringArrayWrappersParametersMaxCount: 2,
            stringArrayWrappersType: 'variable',
            stringArrayThreshold: 0.75,
            target: 'browser',
            transformObjectKeys: true,
            unicodeEscapeSequence: false
          });
          output.code = result.getObfuscatedCode();
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), obfuscateAppBundle()],
  base: '/',
  esbuild: {
    legalComments: 'none'
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    cssMinify: 'esbuild',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        passes: 2,
        pure_getters: true
      },
      mangle: {
        toplevel: true
      },
      format: {
        comments: false
      }
    },
    rollupOptions: {
      output: {
        // Opaque hash-only filenames so stack/module structure is not exposed
        entryFileNames: 'assets/[hash].js',
        chunkFileNames: 'assets/[hash].js',
        assetFileNames: 'assets/[hash][extname]',
        manualChunks: {
          c1: ['react', 'react-dom', 'react-router-dom'],
          c2: ['framer-motion'],
          c3: ['lucide-react']
        }
      }
    }
  }
});
