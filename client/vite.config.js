import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // tailwindcss() lets Vite generate Tailwind's utility classes
  plugins: [react(), tailwindcss()],
})
