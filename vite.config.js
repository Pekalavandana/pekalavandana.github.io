import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you deploy to https://<user>.github.io (repo named <user>.github.io), keep base '/'.
// If you deploy to https://<user>.github.io/<repo>/, set BASE_PATH=/<repo>/ (the workflow does this automatically).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
