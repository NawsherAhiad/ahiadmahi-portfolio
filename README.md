# Md. Ahied Mahi Chowdhury · Academic Portfolio

A professional multi-page academic website, migrated to Next.js App Router, TypeScript, Tailwind CSS utilities and an academic CSS design system. The original portfolio content, portrait, downloadable CVs, publications and 9 authentic certificate previews are preserved.

## Local development (WebStorm)

Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

```bash
npm run typecheck
npm run build
npm run start
```

## Project structure

- `app/`: individual Next.js routes and per-page metadata
- `app/layout.tsx`: root layout, metadata and theme initialization
- `app/template.tsx`: route entrance transition
- `components/`: reusable site shell, navigation, academic page headings, and interactive project gallery
- `app/globals.css`: responsive academic design, Tailwind utilities, and subtle CSS animations with reduced-motion support
- `public/assets/`: original portrait, certificates, PDFs and brand assets

The extracurricular activity photos are not included because they have not yet been supplied. Replace the corresponding placeholders in `app/activities/page.tsx` with original photos saved in `public/assets/`.

## Publish with your own GitHub and Vercel

1. Extract this archive and open its folder in WebStorm.
2. Create a private GitHub repository (without a starter README).
3. Commit and push the files, including `package-lock.json`. Do not commit `node_modules` or `.next`.
4. Import the GitHub repository at https://vercel.com/new. Vercel detects Next.js; use the defaults and deploy.
5. Add `ahiadchowdhury.me` in your Vercel project's domain settings.
6. In Namecheap, use Advanced DNS to set the exact A/CNAME or verification records shown by Vercel. Preserve unrelated DNS records, such as email MX records.
7. Confirm HTTPS and the live domain in Vercel.

Review the publicly downloadable CVs and contact information before publication. The original hosted static site remains unchanged.
