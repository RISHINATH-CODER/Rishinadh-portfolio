import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ('./') ensures assets resolve cleanly on both root domains
// and GitHub Pages repository subpaths (e.g., https://user.github.io/repo/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
