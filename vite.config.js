import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project from /seriesresources/ (a project page,
  // not a custom domain), so asset URLs need that base only in that build.
  base: process.env.GITHUB_PAGES ? '/seriesresources/' : '/',
})
