import { defineConfig } from 'rolldown-vite'
import react from '@vitejs/plugin-react'

// https://rolldown.rs/reference/config-options
export default defineConfig({
  plugins: [react()],
})
