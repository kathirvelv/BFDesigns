# BFDesigns — Hair Salon Website

A responsive, multi-page React website for **BFDesigns**, an independent hair salon located at **2739 NC-55 Ste 210, Cary, NC 27519** (serving Cary and Morrisville, NC).

## Features

- **Multi-page routing (`react-router-dom`)**: Home (`/`), Services (`/services`), Gallery (`/gallery`), About (`/about`), and Contact / Booking (`/book`)
- **Custom brand logo & favicon**: Bespoke geometric `BF` monogram SVG mark + serif wordmark (`src/components/Logo.jsx` and `public/favicon.svg`)
- **Responsive layout & navbar**: Mathematically centered desktop nav, accessible slide-over mobile drawer with backdrop & Escape support, zero horizontal overflow
- **Interactive features**: Filterable service menu, filterable lookbook gallery with lightbox preview, FAQ accordion, and validated appointment request form
- **Location integration**: Direct click-to-call (`+1 919-760-0669`), embedded Google Map, and direct Google Maps link
- **Vercel & GitHub ready**: Includes `vercel.json` with SPA rewrites and cache/security headers, `.gitignore`, and a GitHub Actions build check workflow

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on GitHub (for example, `bfdesigns-website`).
2. Add the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/bfdesigns-website.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

### Option A: GitHub Integration (Recommended)
1. Go to [vercel.com/new](https://vercel.com/new) and import your `bfdesigns-website` GitHub repository.
2. Vercel auto-detects **Vite** using `vercel.json` (`npm run build` → `dist`).
3. Click **Deploy**. Every push to `main` deploys automatically.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

## Business Details Used

- **Name**: BFDesigns
- **Category**: Hair salon (`beauty_personal_care`)
- **Address**: 2739 NC-55 Ste 210, Cary, NC 27519, United States
- **Phone**: +1 919-760-0669
- **Coordinates**: `35.7851677, -78.8730172`
- **Area**: Cary / Morrisville, NC
