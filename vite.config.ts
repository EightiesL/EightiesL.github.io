import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // This repository deploys as the user site https://eightiesl.github.io/,
  // which is served from the root of the domain, so the base path stays '/'.
  base: '/',
  plugins: [react()],
})