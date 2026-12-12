# Portfolio

A static portfolio built with SvelteKit, TypeScript and plain CSS. Every page is prerendered, so it needs no server and no database, and it hosts for free.

All text lives in `src/lib/content.ts`. Screenshots are in `static/images/`.

## Before you publish

Put your resume at `static/resume.pdf`. After that, remove the `prerender.handleHttpError` block from `vite.config.ts` so a missing file fails the build.

## Run

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The site is written to `build/`.

## Deploy

All three hosts have a free tier. Build command: `npm run build`. Output folder: `build`.

**Cloudflare Pages**
1. Push the repo to GitHub.
2. In Cloudflare, go to Workers & Pages, then Create, then Pages, and connect the repo.
3. Set the build command and output folder above.

**Vercel**
1. Import the repo at vercel.com/new.
2. Choose the Other preset, then set the build command and output folder above.

**Netlify**
1. Import the repo at app.netlify.com.
2. Set the build command and publish folder above.
