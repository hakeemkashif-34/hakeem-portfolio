/// <reference types="vite/client" />

/** Set in vite.config.ts at build time: which PDFs exist in public/docs/. */
declare const __DOCS_AVAILABLE__: { resume: boolean; transcript: boolean }
