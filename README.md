# [Your Name] — Developer Portfolio

A React + Vite portfolio site. Dark, cinematic, crimson-accented design with an
abstract "web schematic" motif — component-based so it's easy to edit and extend.

## Project structure

```
src/
  data/content.js       ← ALL editable text lives here (name, projects, experience, etc.)
  components/
    Navbar.jsx           Sticky glass nav, active-section highlighting, mobile menu
    Hero.jsx             Landing section
    Passions.jsx         "What I work on" cards
    About.jsx            Bio + quick facts
    Skills.jsx           Skill categories/tags
    Experience.jsx       Internship timeline
    Projects.jsx         Project case studies
    Works.jsx            Smaller contributions list
    Education.jsx        Education timeline
    Certifications.jsx   Certificate grid
    Beyond.jsx           Languages & hobbies
    Contact.jsx          Contact links
    Footer.jsx
    Reveal.jsx           Scroll-reveal wrapper (respects prefers-reduced-motion)
    Icons.jsx            All inline SVG icons
  index.css              Design tokens (colors, type, spacing) + all component styles
  App.jsx                Assembles the sections in order
  main.jsx               React entry point
index.html               Vite entry HTML (fonts, title, meta tags)
```

## 1. Add your real content

Open `src/data/content.js` and replace anything in `[brackets]`:

- `profile` — name, tagline, email, GitHub, LinkedIn, location
- `about` — three bio paragraphs
- `skills` — swap the example stack for your real tools
- `experience` — your 3 internships
- `projects` — your project case studies (name, description, features, tech, links)
- `works` — smaller contributions (open source, freelance, hackathons)
- `education` — college, plus one/two, 10th
- `certifications` — certificate name, issuer, date, credential link
- `languagesKnown` / `hobbies` — arrays of strings

Everything else in the codebase reads from this file, so you generally
won't need to touch the component files just to update content.

To swap in real project screenshots instead of the placeholder icon tiles,
drop images into `public/` (e.g. `public/projects/alpha.png`) and replace the
`<PassionIcon .../>` in `src/components/Projects.jsx` with an `<img src="/projects/alpha.png" alt="..." />`.

## 2. Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Hot-reloads as you edit.

## 3. Build for production

```bash
npm run build
```

Outputs a static site to `dist/`. Preview it with `npm run preview`.

## 4. Deploy

**Vercel (recommended, zero config)**
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Vite. Click Deploy.

**Netlify**
1. Push to GitHub, then New site from Git on netlify.com.
2. Build command: `npm run build`, publish directory: `dist`.

**GitHub Pages**
1. In `vite.config.js`, set `base: '/your-repo-name/'`.
2. `npm run build`, then deploy the `dist/` folder — either with the
   `gh-pages` package, or via a GitHub Actions workflow that publishes `dist/`
   to the `gh-pages` branch.

## Notes

- No CSS framework — plain CSS with custom properties in `index.css`, so there's
  nothing extra to configure to change colors/fonts/spacing (they're all at the top of the file).
- No component libraries or animation libraries — motion is CSS transitions plus
  a small `IntersectionObserver` hook (`Reveal.jsx`), so the bundle stays light.
- Accessibility: semantic headings, visible focus states, and reduced-motion support are already wired in.
