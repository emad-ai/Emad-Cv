# Emad Abdulhafeez Al-Adeep — Portfolio Website

A redesigned, responsive, bilingual (English LTR / Arabic RTL) personal portfolio built with React, TypeScript, and Tailwind CSS for **Emad Abdulhafeez Hassan Al-Adeep**, Computer & Control Engineer and Software Developer.

## Included PDF CV Files

Two real, formatted A4 PDF resumes are included and directly downloadable without login:

- **English CV:** `public/cv/Emad_Al-Adeep_CV_EN.pdf`
- **Arabic CV (RTL):** `public/cv/Emad_Al-Adeep_CV_AR.pdf`

To regenerate both PDFs after updating details, edit `scripts/generate-cvs.mjs` and run:

```bash
node scripts/generate-cvs.mjs
```

## Adding Certificate Images Later

Each certificate card reserves a clean framed slot for attaching official scanned images inside `public/certificates/`.

## Development & Production Build

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Type-check with TypeScript
npm run build    # Build production bundle into dist/
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (e.g., `emad-ai.github.io` or a project repo).
2. If deploying to a project repository (`https://emad-ai.github.io/<repo-name>/`), update `base: '/<repo-name>/'` in `vite.config.ts` and adjust asset/PDF paths with `import.meta.env.BASE_URL`.
3. For a root user site (`https://emad-ai.github.io/`), keep default `base: '/'`.
4. Build and publish `dist/` via GitHub Actions (`actions/deploy-pages`) or `gh-pages`.
