# Amalsha Janith Gunathunga — Portfolio (JavaScript / Next.js)

A premium, dark-mode-first personal portfolio built for a Computer Engineering
undergraduate at General Sir John Kotelawala Defence University (KDU), Sri Lanka.

**Design concept:** a "blueprint / circuit board" visual language —
silkscreen-style section labels, oscilloscope-style corner-bracket frames, and
an animated PCB trace diagram as the hero's signature visual — reflecting the
hardware + software identity of a computer engineer, instead of a generic
SaaS template.

> **Language note:** This project is written entirely in **JavaScript**
> (`.js` / `.jsx`) — no TypeScript. It uses the Next.js **App Router** as the
> framework, plain JavaScript for all logic and components, and JSX for markup.

## Tech Stack

- **Next.js 15** (App Router) — React framework
- **JavaScript (JSX)** — no TypeScript anywhere in this project
- **Tailwind CSS** — custom design tokens (see `tailwind.config.js`)
- **Framer Motion** — scroll reveals, hover interactions, page-load sequence
- **Lucide Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## ✏️ Editing Your Content — One File Only

Every piece of real content on the site — your bio, skills, education,
experience, projects, certifications, contact info, and nav links — lives in:

```
data/portfolio.js
```

Open that file and edit the exported objects/arrays. Nothing else needs to
change. For example, to add a new project, just add another object to the
`projects` array; the Projects section will automatically render a new card.

### Assets you should add yourself

| What | Where | Notes |
|---|---|---|
| Your CV/resume | `public/resume.pdf` | Linked by the "Download CV" buttons (`personalInfo.resumeUrl`) |
| Profile photo | `public/images/profile.jpg` | The hero currently shows a monogram (`AJG`) placeholder inside the circular frame in `components/sections/Hero.jsx` — swap it for an `<Image>` tag once you have a photo you like |
| Project screenshots | `public/images/projects/` | The `image` field already exists on each project in `data/portfolio.js`; the Projects cards currently use an icon placeholder (`components/sections/Projects.jsx`) — swap in real screenshots when ready |

## Project Structure

```
app/                     # App Router pages, layout, SEO routes
  layout.jsx             # Root layout, fonts, metadata
  page.jsx               # Assembles all sections
  globals.css            # Design tokens & global styles
  sitemap.js             # Dynamic sitemap.xml
  robots.js              # robots.txt

components/
  layout/                 # Navbar, Footer, ScrollProgress, LoadingScreen
  sections/                # Hero, About, Skills, Education, Experience,
                           # Projects, Certifications, Contact
  ui/                     # Reusable primitives: SectionHeading,
                           # AnimatedCounter, TypingEffect,
                           # CircuitBackground (hero visual), ThemeToggle
  providers/
    ThemeProvider.jsx     # Dark (default) / light mode toggle

data/
  portfolio.js             # ⭐ SINGLE SOURCE OF TRUTH for all content

lib/
  utils.js                  # className merge helper
```

## Features

- Fully responsive: desktop, tablet, mobile
- Dark mode by default, with a light mode toggle (persisted to `localStorage`)
- Animated loading screen, scroll progress bar, scroll-triggered reveals
- Animated typing effect in the hero, animated stat counters
- Active-section highlighting in the navbar, smooth-scroll navigation
- Mobile hamburger menu
- Accessible: visible keyboard focus states, `prefers-reduced-motion` respected
- SEO: metadata, Open Graph tags, dynamic sitemap & robots.txt

## Design Tokens

Defined in `tailwind.config.js` and `app/globals.css`:

- **Primary** `#3B82F6` (signal blue) · **Secondary** `#6366F1` (trace indigo) · **Accent** `#06B6D4` (cyan)
- Display font: Space Grotesk · Body font: Inter · Mono/label font: JetBrains Mono

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for step-by-step Vercel deployment
instructions (also works the same way on Netlify — see the note at the
bottom of that file).

## For Assignment Submission

This project builds and lints cleanly with:

```bash
npm run build   # production build — verified working
npm run lint    # ESLint — zero warnings/errors
```

Remember your submission needs:
1. The source code (this whole folder, zipped)
2. A live, hosted link (deploy via Vercel/Netlify — see `DEPLOYMENT.md`)
3. A short demo video link (upload to OneDrive, share the link)

Put the hosted link and video link into a Word document alongside the zipped
source code before submitting through your LMS.

## License

This project is free to use and modify for your own personal portfolio.
