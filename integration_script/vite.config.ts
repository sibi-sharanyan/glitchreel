import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3007
  },
  build: {
    rollupOptions: {
      output: {
        // Ensures a single JS file output
        format: 'iife', // Self-executing function, good for <script> tags
        entryFileNames: 'bundle.js', // Name of the output file
        inlineDynamicImports: true, // Important for creating a single bundle
      }
    },
    // Optional: Control asset inlining
    assetsInlineLimit: 10000, // Increase limit to inline larger assets
  }
})
