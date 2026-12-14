import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  define: {
    // Lets the learning panel open files in VS Code (development only)
    'import.meta.env.VITE_PROJECT_ROOT': JSON.stringify(
      command === 'serve' ? process.cwd().replace(/\\/g, '/') : '',
    ),
  },
}))
