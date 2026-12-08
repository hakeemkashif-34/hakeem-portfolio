import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** Which PDFs are in public/docs/. A document button stays disabled until its file is there. */
const docs = {
  resume: existsSync('public/docs/resume.pdf'),
  transcript: existsSync('public/docs/transcript.pdf'),
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __DOCS_AVAILABLE__: JSON.stringify(docs),
  },
})
