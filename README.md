# Pekala Vandana: AI Engineer Portfolio

A premium, interactive single-page portfolio built with **React + Vite** and **[React Bits](https://reactbits.dev)** components, deployed to **GitHub Pages**.

**Live (after deploy):** https://pekalavandana.github.io/

## Features

- Light / dark theme with toggle (remembers choice, follows system by default)
- Animated hero (LightRays in dark, Grainient in light), gradient name, typing tagline
- Recruiter snapshot: target role, experience, education, stack, location
- Visual About section: profile card, animated stats, career journey timeline
- Bento project grid; **click any project for a full case study** (challenge, what I did, outcomes, stack)
- Tech stack with brand logos (marquee and grouped tiles)
- SEO and social preview tags plus JSON-LD profile data
- Smooth scrolling (Lenis), scroll progress bar, hero parallax and staggered reveal transitions
- Fully responsive, respects `prefers-reduced-motion`

## Edit content

Everything lives in **`src/data/resume.js`**: profile, stats, journey, experience, projects (with case-study text), skills, achievements, education.
To update the downloadable résumé, replace `public/Pekala_Vandana_Resume.pdf`.

## Run locally

```bash
npm install
npm run dev                                  # http://localhost:5173
npm run build && npx vite preview --port 4173  # production preview
```

## Deploy to GitHub Pages

1. Create a GitHub repo named **`Pekalavandana.github.io`**.
2. Push:
   ```bash
   git remote add origin https://github.com/Pekalavandana/Pekalavandana.github.io.git
   git push -u origin main
   ```
3. GitHub → **Settings → Pages → Source: GitHub Actions**.
4. Every push to `main` rebuilds and publishes automatically. Any other repo name also works; it is served at `/<repo>/`.

## For developers / AI assistants

See **[CLAUDE.md](CLAUDE.md)** for architecture, design system, user preferences, content rules (no fabricated facts), and the changelog.

## Credits

UI components adapted from [React Bits](https://github.com/DavidHDev/react-bits). Brand logos from [Simple Icons](https://simpleicons.org).
