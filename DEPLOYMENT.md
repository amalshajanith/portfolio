# Deployment Guide

Your assignment requires deploying to a **free hosting service** (Vercel,
Netlify, or GitHub Pages are all explicitly allowed). This project is a
Next.js app, so **Vercel** is the easiest path (zero config), but instructions
for Netlify are included too. A note on GitHub Pages is at the bottom, since
it needs an extra export step for a Next.js project.

## Option A — Vercel (recommended, easiest)

### A1. Deploy from GitHub (recommended)

1. **Create a GitHub repository** and push this project to it:

   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit: portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

2. **Import the project on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Sign in with your GitHub account
   - Select your portfolio repository and click **Import**
   - Framework Preset: Vercel will auto-detect **Next.js** — leave the
     default build settings as-is
   - Click **Deploy**

3. **Done.** Vercel gives you a live URL like
   `https://your-portfolio.vercel.app` within about a minute. Copy that link
   for your assignment submission.

### A2. Deploy from the Vercel CLI (no GitHub needed)

```bash
npm install -g vercel
cd portfolio
vercel login
vercel        # first deploy — follow the prompts
vercel --prod # promote to production
```

## Option B — Netlify

1. **Push the project to GitHub** (same steps as A1.1 above)
2. Go to [app.netlify.com](https://app.netlify.com) and sign in with GitHub
3. Click **Add new site → Import an existing project**
4. Pick your repository
5. Netlify auto-detects Next.js and applies its official Next.js plugin —
   leave the build settings as suggested (`npm run build`)
6. Click **Deploy site**
7. Netlify gives you a live URL like `https://your-portfolio.netlify.app`

## Option C — GitHub Pages (static export)

GitHub Pages only serves static files, so this project needs to be exported
as a static site first (this disables server-side features, but this
portfolio doesn't use any, so it works fine):

1. In `next.config.mjs`, add:
   ```js
   const nextConfig = {
     output: "export",
     images: { unoptimized: true },
   };
   ```
2. Build and export:
   ```bash
   npm run build
   ```
   This produces a static site in the `out/` folder.
3. Push the contents of `out/` to a `gh-pages` branch (or use the
   [`gh-pages`](https://www.npmjs.com/package/gh-pages) npm package to automate
   this), then enable GitHub Pages in your repo's **Settings → Pages** for
   that branch.

> Vercel or Netlify are simpler for a Next.js project — use GitHub Pages only
> if your course specifically requires it.

## Custom Domain (optional)

1. In your Vercel/Netlify project settings, find **Domains**
2. Add your domain
3. Add the DNS records they give you at your domain registrar
4. SSL is provisioned automatically once DNS propagates

## Before You Deploy — Checklist

- [ ] Fill in real content in `data/portfolio.js` (already done for you, but
      double-check before going live)
- [ ] Add `public/resume.pdf` (your actual CV) — the "Download CV" buttons
      link here
- [ ] Update `siteConfig.url` in `data/portfolio.js` to your real deployed
      URL, so SEO metadata, Open Graph tags, and the sitemap point to the
      right place
- [ ] Optional: add a real profile photo and project screenshots (see the
      "Assets you should add yourself" table in `README.md`)

## Environment Variables

This project doesn't require any environment variables to build or run —
there's no backend, database, or API key involved. The contact form works by
opening the visitor's email client via a `mailto:` link, so there's nothing
to configure.

## Build Command Reference

| Command | What it does |
|---|---|
| `npm run dev` | Local development server with hot reload |
| `npm run build` | Production build (this is what Vercel/Netlify run automatically) |
| `npm run start` | Serve the production build locally, for a final check |
| `npm run lint` | Run ESLint |
