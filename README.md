# Md. Ahied Mahi Chowdhury · Academic Portfolio

A professional multi-page academic website, migrated to Next.js App Router, TypeScript, Tailwind CSS utilities and an academic CSS design system. The original portfolio content, portrait, downloadable academic CV, publications and 9 authentic certificate previews are preserved.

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

## Editing the portfolio

Visit /admin and sign in with the password stored in PORTFOLIO_ADMIN_PASSWORD. Use a randomly generated password of 24 or more characters. Store it only in .env.local or your hosting provider's server environment. Changing the password invalidates sessions. Use HTTPS in production.

The Site & CV section controls navigation, the header, shared contact links and the academic PDF. Select a page to edit its fields. Use Duplicate to reuse a layout or Add entry from example to start with sample content. Review those fields before publishing. Home highlights are curated separately from the detail pages. Publish changes saves all sections together. Refresh open public tabs to see edits.

JPEG, PNG, WebP and PDF uploads are limited to 4 MB each. Uploaded files are public by URL immediately. Replacing a file does not delete the original. Upload only material intended for public access.

### Neon setup

Use organization org-fragrant-truth-33220459, project still-star-96257437 and branch br-gentle-snow-biqdv1hx. Verify the selected branch before running portfolio.sql in its database. Set PORTFOLIO_DATABASE_URL to a TLS-enabled connection string for that same database and branch. The runtime role needs SELECT, INSERT and UPDATE on portfolio_content and SELECT and INSERT on portfolio_files. Keep both variables private. Restart the server or redeploy after configuring them.

Without a database URL, npm run dev saves preview edits to .portfolio-local on this computer. These edits are separate from Neon. Production without a database shows the original portfolio and disables editing. The initial public content comes from components/content and components/project-data.ts. The first publish stores the edited content in Neon. Field order within each template determines the stored value mapping, so migrate stored entries if changing template structure in code.

## Publish with your own GitHub and Vercel

1. Extract this archive and open its folder in WebStorm.
2. Create a private GitHub repository (without a starter README).
3. Commit and push the files, including `package-lock.json`. Do not commit `node_modules` or `.next`.
4. Import the GitHub repository at https://vercel.com/new. Vercel detects Next.js; use the defaults and deploy.
5. Add `ahiadchowdhury.me` in your Vercel project's domain settings.
6. In Namecheap, use Advanced DNS to set the exact A/CNAME or verification records shown by Vercel. Preserve unrelated DNS records, such as email MX records.
7. Confirm HTTPS and the live domain in Vercel.

Review the publicly downloadable academic CV and contact information before publication. The original hosted static site remains unchanged.
