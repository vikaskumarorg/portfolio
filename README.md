# Vikas Kumar — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, and custom CSS.

## Requirements
- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Customize
- Main portfolio content and project details: `src/App.tsx`
- Colors, layout, responsive behavior: `src/styles.css`
- Page title and SEO description: `index.html`

## Deployment
This is a static Vite app and can be deployed to Vercel, Netlify, Azure Static Web Apps, or GitHub Pages. For GitHub Pages under a repository path, set the `base` option in `vite.config.ts` to `"/YOUR_REPOSITORY_NAME/"` before building. For a custom domain or root-domain deployment, keep `base: "/"`.

## Notes
- The project uses only resume details supplied for this portfolio.
- Project preview panels are CSS illustrations, not screenshots of the live products.
- Add a PDF resume file and a download link if you want a downloadable CV button.
