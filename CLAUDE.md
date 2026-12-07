# Hakeem's World

## Project overview
Hakeem's World is an interactive personal portfolio site, inspired by the memory islands concept from Inside Out.

- 5 floating islands sit over a deep canyon, left to right.
- A visitor clicks an island, a glowing memory ball travels along a line to it, and the camera zooms in.
- After the zoom, that island's information is shown in a normal layout.
- Desktop-first. Recruiters review on desktop.

## Island order (left to right)
1. Work Experience
2. Projects
3. About Me
4. Leadership
5. Education

## Tech stack
- React + Vite + TypeScript
- GSAP for animation
- All scene art is SVG drawn in code (no image files for the scene)
- Hosted on Cloudflare Pages, deployed from GitHub
- `wrangler.jsonc` in the repo root holds the Cloudflare deploy config: a static site serving `dist`, no Worker script. Check it with `npx wrangler deploy --dry-run` after `npm run build`.
- Live domain: hakeemportfolio.com (set as a custom domain route in `wrangler.jsonc`)

## Folder structure
- `src/scene/`: background and islands
- `src/islands/`: one folder per island page
- `src/components/`: shared UI, like the top right buttons
- `src/styles/`: global and shared styles

## Milestones
One milestone = one PR. Only work on the current milestone.
- Branch name: milestone-N-short-name (for example, milestone-2-background)
- PR title: "Milestone N: Name" (for example, "Milestone 2: Background")
- Always show a plan first and wait for approval before writing code.

1. Setup
2. Background
3. Islands
4. Memory Ball and Zoom
5. Island Pages and Navigation
6. Content
7. Polish and Launch

## Rules
- All art is original SVG. Never use Inside Out or Pixar characters, images, logos or assets. The colour palette and floating-island concept are inspiration only.
- All text content is real HTML, never drawn into a canvas or SVG text, so it stays readable and searchable.
- Respect `prefers-reduced-motion` for every animation.
- Desktop-first, but nothing should break at smaller widths.
- Canadian English spelling in all visible text.
- Keep components small and named clearly.

## Commands
- `npm install`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: type-check and build for production (must pass with no errors or warnings)
- `npm run lint`: run oxlint
- `npm run preview`: preview the production build
