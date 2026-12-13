# CLAUDE.md: handoff notes for AI assistants

Personal portfolio for **Pekala Vandana**, targeting **AI Engineer** roles. Built with React 19 + Vite, deployed to **GitHub Pages**.
Read this file fully before changing anything. Update it whenever you make a meaningful change (see "Changelog" at the bottom).

---

## 1. Goal and audience

- **Purpose:** get Vandana hired as an AI Engineer. The primary audience is **recruiters and hiring managers** who skim.
- Every change should make the site (a) look premium, (b) be scannable in about 10 seconds, (c) surface role, experience and contact fast.
- The source of truth for facts is the résumé: `public/Pekala_Vandana_Resume.pdf` (original: `../vandana_V1.pdf`).

## 2. Hard rules (do not break)

1. **No fabricated facts.** Never invent projects, metrics, employers, dates, AI/ML experience, or claims like "replies within a day". The résumé has **no AI/ML projects**. The site *frames* her real backend/API work as AI-engineering foundations ("Why it matters for AI" lines). Keep it that way unless the user supplies new real projects.
   - Illustrative sample content inside bento visuals is allowed and was flagged to the user: partner names, API paths, test names, and the "1,284" stock index in `BentoVisuals.jsx`.
2. **Degree wording:** "B.Tech + M.Tech Dual Degree" (5 yrs), IIT Kharagpur, Mechanical & Manufacturing Science Engineering. Never just "M.Tech".
3. **Phone number is hidden** (`profile.showPhone: false`). Only show it if the user asks.
4. All content lives in `src/data/resume.js`. Don't hardcode résumé facts in components (exception: the hero "snapshot" strip in `App.jsx`).
5. Keep **both themes** working (dark and light) for every change. Test both.
6. Use **React Bits** components (https://reactbits.dev) for visual and interactive elements. The user explicitly asked for this. Source is copied (JS + CSS variants) into `src/reactbits/`.

## 3. User preferences (learned from feedback, in order)

- ❌ Disliked: the stock "AI-template" look (purple-cyan gradient, glow, grid background, chat-terminal gimmick). Removed.
- ❌ Disliked: too much text, and an all-black, colourless page.
- ❌ Disliked: a **bright, saturated gradient hero in dark mode**. Dark hero must stay **subtle** (soft LightRays plus a faint colour tint).
- ✅ Liked: the **light-theme hero** (pastel Grainient). Keep it.
- ✅ Wants: premium/editorial feel, **visual over textual**, colour accents, interactivity, bento-style project cards (reference: the React Bits homepage "What's inside" bento), project click-through case studies, theme toggle, tech logos, recruiter optimisation.
- Reference sites the user shared: https://reactbits.dev, https://chandan.studio/ (borrowed the per-project "Result" line idea).
- The user communicates in short messages and likes to review in the browser at `http://localhost:4173` (via `npm run build && npx vite preview --port 4173`).

## 4. Tech stack

| Thing | Choice |
|---|---|
| Framework | React 19 + Vite 7 (plain JS, no TypeScript, no Tailwind) |
| Styling | Single global stylesheet `src/index.css` with CSS custom properties, plus each React Bits component's own `.css` |
| Animation libs | `motion` (BlurText-era components, modal, RotatingText-type components), `gsap` (ScrollReveal, TextType) |
| Smooth scroll | `lenis` (synced to GSAP ScrollTrigger via `gsap.ticker`; disabled for reduced motion) |
| Logos | `simple-icons` (named imports only, so it tree-shakes; 25 icons bundled) |
| Fonts | Google Fonts: Geist (sans), Geist Mono, Instrument Serif (italic accents), set in `index.html` |
| Deploy | GitHub Actions to GitHub Pages (`.github/workflows/deploy.yml`) |

## 5. File map

```
index.html                 SEO meta, OG/Twitter tags, JSON-LD Person schema, no-flash theme script, fonts
src/main.jsx               mounts <ThemeProvider><App/></ThemeProvider>
src/scroll.jsx             useSmoothScroll() (Lenis), setScrollLocked() (modal pauses Lenis), <ScrollProgress/> top bar
src/theme.jsx              ThemeProvider + useTheme(); sets <html data-theme>, persists to localStorage (try/catch)
src/App.jsx                all page sections: Header, Hero, About, Work, Projects, Stack, Recognition, Contact
src/data/resume.js         ALL CONTENT: profile, statement, stats, focus, journey, experience, projects, skills, achievements, education
src/index.css              design tokens (both themes) + all layout and section styles; "Colour layer" section near the end
src/components/
  BentoVisuals.jsx         mini illustrations for each project card: kyc, dock, orbit, dedupe, tests, chart
  ProjectModal.jsx         case-study modal (motion), opened by clicking a bento card; Esc, ← and → keys, prev/next buttons
  TechIcon.jsx             skill name → simple-icons logo (brand colour adjusted per theme) or line-icon fallback
  Icons.jsx                inline SVG UI icons; generic <Icon name="..."/> glyph set
  Reveal.jsx               IntersectionObserver reveal wrapper; `variant` = up | scale | left | right | tilt | mask (CSS in "Scroll experience")
src/reactbits/             copied React Bits sources (see §7)
public/                    résumé PDF, .nojekyll
.github/workflows/deploy.yml  builds on push to main; auto-sets BASE_PATH ("/" for <user>.github.io repos, else "/<repo>/")
```

## 6. Page structure (top to bottom)

1. **Header:** React Bits `PillNav` (logo "PV", nav items, active section via IntersectionObserver), theme toggle (sun/moon), gradient "Résumé" button.
2. **Hero:**
   - Dark: `LightRays` (lavender, soft) + `.hero-tint` faint radial colour washes.
   - Light: `Grainient` (pastel peach/lavender).
   - Name "Pekala" plus `GradientText` "Vandana"; `TextType` line "I build …"; CTAs; recruiter **snapshot strip** (target role, years of experience computed from Jul 2024, education, core stack, location).
3. **01 About:** `ScrollReveal` statement, then the **about bento**: profile card (`SpotlightCard`, spinning conic ring, badges, socials), 4 stat tiles (`Counter`, animates when visible), journey timeline (2019 → Next: AI Engineer), 4 focus tiles.
4. **02 Experience:** per company: header and period pill; group cards (`SpotlightCard`, coloured per group); tech tags.
5. **03 Projects:** 12-column **bento** (spans 5/3/4 then 4/5/3). Each card is `BorderGlow` with a visual panel on top, then kind, title, description and a "Result" tag. Click/Enter opens `ProjectModal`.
6. **04 Stack:** two `LogoLoop` marquees (logo chips) plus group cards with logo tiles.
7. **05 Recognition & Education:** `GlareHover` award cards plus education rows.
8. **06 Contact:** `DotGrid` background, `StarBorder` email button, Copy email, Résumé, LinkedIn, GitHub. Footer.
- The whole app is wrapped in `ClickSpark`.

## 7. React Bits components in use

`PillNav, LightRays, Grainient, GradientText, TextType, DecryptedText (section labels, hero badge), ScrollReveal, Counter, CountUp (chart visual), SpotlightCard, BorderGlow, GlareHover, GlassIcons (CarbonTokens visual), LogoLoop, StarBorder, DotGrid, ClickSpark`

- Source: `git clone --depth 1 https://github.com/DavidHDev/react-bits` and copy from `src/content/<Category>/<Name>/` (JS + CSS variant). Most have no deps; some need `motion` or `gsap`. Scan copied files before use.
- Components that need a `theme` prop get `theme={theme}` from `useTheme()`. WebGL backgrounds are keyed by theme so they remount on switch.
- Tried and removed earlier: Threads, RotatingText, ShinyText, Magnet, BlurText (all were replaced on user request for variety).

## 8. Design system

- **Tokens** live in `:root[data-theme='dark'|'light']` at the top of `index.css`: `--bg --card --panel --panel-2 --ink --ink-2 --muted --line --line-strong --accent --ok --wait --brand --shadow`.
- **Accent palette** (`--c-coral --c-amber --c-violet --c-teal --c-pink --c-sky`), with brighter values in dark and deeper values in light. JS mirror: `accents` in `App.jsx`.
- **Per-item colour:** items in `resume.js` have `accent: 'violet' | 'teal' | …`. Components set `style={acc(name)}`, which sets `--acc`, and CSS uses `var(--acc)` (see "Colour layer" in `index.css`).
- `--brand` gradient (coral → pink → violet) is used for primary buttons, section numbers and italic heading words.
- Dark base is ink-blue `#0b0d18` (not pure black). Light base is warm cream `#faf7f2`.
- Typography: big tight sans headings (`letter-spacing: -0.045em`), Instrument Serif italic for emphasis words, mono uppercase micro-labels.

## 8b. Scroll experience

- Lenis smooth scrolling with anchor support (`anchors: { offset: -80 }`), so nav links glide to sections.
- Brand-gradient scroll-progress bar fixed at the top.
- Hero content parallax: fades, drifts down and scales to 0.94 as you scroll past (motion `useScroll`/`useTransform`). The background is NOT moved, because moving it caused a seam at the hero bottom.
- Reveal variants: section `h2` = `mask` (clip-path wipe), bento/experience/stack cards = `tilt` (3D rotateX in), stats/focus/awards = `scale`, profile/education = `left`.
- Journey timeline line draws in when visible; dots pop in sequence. Section label rules grow via CSS `animation-timeline: view()` (progressive enhancement).
- Modal: `setScrollLocked(true)` on open; `.modal-scroll` has `data-lenis-prevent` so it scrolls natively.
- Everything respects `prefers-reduced-motion`.

## 9. How to …

- **Edit content:** `src/data/resume.js`.
- **Add a project:** add an object to `projects` with `title, kind, description, result, visual, span, accent, role, timeline, org, overview, problem, did[], outcomes[], stack[], ai` (+ optional `link`, `linkLabel`). `visual` must be a key in `visuals` (`BentoVisuals.jsx`). Add a new visual there if needed. Keep each bento row's spans summing to 12.
- **Add a skill logo:** add the name in `skills`, then map it in `TechIcon.jsx` (`brands` via a named `si*` import, or `fallbacks`).
- **Run locally:** `npm install && npm run dev` (port 5173), or `npm run build && npx vite preview --port 4173`.
- **Deploy:** push to GitHub repo `Pekalavandana.github.io` → Settings → Pages → Source: GitHub Actions. (The `gh` CLI is not installed on the user's machine; give manual git commands.)

## 10. Known issues / TODO ideas

- JS bundle is about 750 KB (gzip ~265 KB) because of motion, gsap and WebGL components. Code-splitting (lazy-load ProjectModal, LogoLoop, backgrounds) is an open improvement.
- Phone layout was last fully checked before the bento/colour rounds. Re-verify at 390px width.
- StockMarket Simulator links to the GitHub profile (no repo URL in the résumé). Swap in the real repo if the user provides it.
- No real project screenshots or photo yet. A profile photo would enable React Bits `ProfileCard`/`TiltedCard`.
- If the user adds genuine AI/ML projects, add them first in `projects` and update the hero/statement copy.
- No OG preview image yet (`og:image`).

## 11. Changelog

- v1: Vite + React scaffold, resume data, GitHub Pages workflow.
- v2: premium editorial redesign (monochrome, Instrument Serif), first React Bits set.
- v3: bento projects (reference screenshot), light/dark toggle, new React Bits set, recruiter SEO (meta, JSON-LD, snapshot strip, copy-email).
- v4: project case-study modal; visual About bento (profile, stats, journey, focus); dual-degree fix.
- v5: colour system (accent palette, per-item colours, ink-blue base); GradientText name.
- v6: tech logos via simple-icons; dark hero back to subtle LightRays (user found Grainient too bright in dark); Grainient kept for light.
- v7: scroll experience (Lenis, progress bar, hero parallax, reveal variants, journey draw-in); CLAUDE.md + README handoff docs; removed unused BlurText.
