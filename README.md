# OM. — Controlled Chaos

A single-page creative portfolio for Om Vishwakarma. Built with React 19, Vite, Tailwind CSS 4, GSAP/ScrollTrigger, and a small Canvas basketball game. No backend or paid API is needed.

## Run locally

Use Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. `npm run lint` checks the source, `npm run build` creates `dist/`, and `npm run preview` serves that build locally.

## Deploy to Vercel

Import this folder as a Vite project. Framework preset: **Vite**; build command: `npm run build`; output directory: `dist`. Deploy from a repository or Vercel CLI using your own account. This package has not been publicly deployed.

After the final domain is known, set `SITE_URL` to its complete canonical URL (for example, `https://your-domain.example`) in Vercel's environment variables. The build then generates `dist/sitemap.xml` and adds its location to `robots.txt`. Set the Open Graph image to an absolute URL in `index.html` if a social platform requires it, and update canonical metadata when the domain is final.

## Edit content and artwork

- Project titles, facts, links, and descriptions: `src/data/projects.js`.
- Email address: `src/sections/Contact.jsx` (and the JSON-LD in `index.html`).
- Abstract portrait: `src/components/Portrait.jsx`. Its SVG shapes and colours are intentionally editable. It is a placeholder study, **not** a verified likeness of Om. A reference photo was not supplied.
- Project artwork: `src/components/ProjectArtwork.jsx` and the `.art-*` rules in `src/styles/main.css`. The six pieces are original editorial **preview placeholders**, not screenshots of the real websites. Their labels state this on the page.
- To replace artwork with an authentic screenshot, add `image: '/assets/projects/your-file.webp'` to that project in `src/data/projects.js`, then place an optimised image in `public/assets/projects/`. The component automatically displays it with descriptive alt text. Add a new entry to the same data array to add a project.
- Design tokens and responsive composition: `src/styles/main.css`.
- Game logic and scoring: `src/components/BasketballGame.jsx`.

The supplied project URLs could not be retrieved in this environment, so none was represented as a live screenshot or independently verified as operational. Replace the six placeholders with captures of the actual websites once available, and verify each link before public launch. The site contains no original portrait photograph or project video. The opening focuses on architectural pieces, a typographic assembly, and the editable geometric portrait.

## Accessibility and motion

The desktop gallery uses a pinned ScrollTrigger exhibition. At widths of 900px and below, or when reduced motion is requested, it becomes a normal vertical gallery. The game supports touch/mouse drag and keyboard controls. The introduction is skipped for reduced motion and after the first visit in a session. Navigation, content, links, and contact work without waiting for the introduction.
