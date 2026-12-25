import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router-dom') || id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
          }
          if (id.includes('/src/data/solutions/')) return 'data-solutions'
          if (id.includes('/src/data/lessons/')) return 'data-lessons'
          if (id.includes('/src/visualizers/engine/')) return 'data-visualizers'
          if (id.includes('/src/data/mcqs/')) return 'data-mcqs'
        },
      },
    },
  },
})
