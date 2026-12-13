# Hakeem's World

## Project overview
Hakeem's World is an interactive personal portfolio site, inspired by the memory islands concept from Inside Out.

- 5 floating islands sit over a deep canyon, left to right.
- A visitor clicks an island: a glass tube appears, a memory ball in the island's colour drops onto the platform, the island's line widens into a glass tube, and the ball travels through it to the island (about 2.4 s).
- When the ball reaches the island, that island's page opens in a normal layout, at its own URL. There is no camera zoom.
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
- React Router (data mode) for pages: `src/router.tsx`. Pages are lazy-loaded; the home scene is not.
- All scene art is SVG drawn in code (no image files for the scene)
- Hosted on Cloudflare Pages, deployed from GitHub
- `wrangler.jsonc` in the repo root holds the Cloudflare deploy config: a static site serving `dist`, no Worker script. Unknown paths fall back to `index.html` (`not_found_handling: single-page-application`) so deep links work.
- Contact form sends through Web3Forms (access key in `src/content/contact.ts`). Check it with `npx wrangler deploy --dry-run` after `npm run build`.
- Live domain: hakeemportfolio.com (set as a custom domain route in `wrangler.jsonc`)

## Folder structure
- `src/scene/`: background and islands
- `src/scene/islands/idle/`: each island's small animation, as layers over the art (run by `useIslandIdle`): once as the island wakes, then only while it is hovered
- `src/islands/`: one folder per island page
- `src/pages/`: the home page, Contact and Not Found
- `src/components/`: shared UI (`layout/` for the top bar and page frame, `ui/` for cards, tags, tabs, buttons)
- `src/content/`: all page text, as typed data files. Edit text here, not in components.
- `src/navigation/`: page loaders, island-to-page routing (`useGoToIsland`), the memory ball hook-in (`travel.ts`), page titles
- `src/scene/memoryBall/`: the memory ball and glass tube animation
- `src/scene/phone/`: the home scene on phones (under 768px): islands stacked top to bottom, a 1 second memory ball, and each island animating once as it scrolls into view
- `public/media/`: photos and videos (`about/`, `experience/`, `leadership/`, `projects/`). Run `npm run media` after adding files: it compresses them to WebP and H.264 MP4 and moves originals to `media-originals/` (not committed).
- Resume and transcript buttons open the links in `site.documents` (`src/content/site.ts`) in a new tab. An empty link hides its button.
- `src/styles/`: global and shared styles; `theme.ts` turns `palette.ts` into CSS variables

## Milestones
One milestone = one PR. Only work on the current milestone.
- Branch name: milestone-N-short-name (for example, milestone-2-background)
- PR title: "Milestone N: Name" (for example, "Milestone 2: Background")
- Always show a plan first and wait for approval before writing code.

1. Setup
2. Background
3. Islands
4. Island Pages, Memory Ball and Island Art
5. Content
6. Polish and Launch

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
- `npm run media`: compress new photos and videos in `public/media/`
