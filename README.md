# RoiLink Services Limited — marketing site

A React + Tailwind CSS rebuild of the RoiLink Services Limited website: an
"Intelligent Data Solutions" company site with a lead-green brand, full dark
mode, and a component-per-section structure.

## Stack

- React 18 + Vite
- Tailwind CSS 3 (class-based dark mode)
- [lucide-react](https://lucide.dev) for icons
- No routing, no CMS — a single-page marketing site

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

Requires Node 18+.

## Project structure

```
src/
  components/
    ui/index.jsx      Button, Eyebrow, SectionHeading, DuotoneImage, LogoMark
    Reveal.jsx         scroll-triggered fade-up wrapper
    ThemeToggle.jsx     dark/light toggle button
    Navbar.jsx          sticky nav + mobile menu
    LinkDiagram.jsx     animated hero illustration (the "signature" visual)
    Hero.jsx
    Services.jsx
    Process.jsx
    About.jsx
    Industries.jsx
    Stats.jsx
    Testimonials.jsx
    CTA.jsx
    Footer.jsx
  context/
    ThemeContext.jsx    dark mode state, persisted to localStorage
  App.jsx
  main.jsx
  index.css             Tailwind layers + custom animation keyframes
```

Each section is its own component and owns its own content array at the top
of the file, so copy changes stay easy to find — e.g. edit the `services`
array in `Services.jsx`, the `steps` array in `Process.jsx`, and so on.

## Design system

- **Primary color** — `lead` (a deep forest green, `lead-600` = `#1D5F44`),
  defined as a full 50–950 ramp in `tailwind.config.js`.
- **Accent** — `spring` (a brighter mint-green), used for highlights, active
  states, and dark-mode buttons.
- **Dark mode** — class-based (`darkMode: 'class'`). `ThemeContext` toggles a
  `dark` class on `<html>`, and a small inline script in `index.html` sets it
  before first paint so there's no light/dark flash on load.
- **Type** — Space Grotesk (headings), Inter (body), JetBrains Mono (stats,
  labels, "eyebrow" text) — loaded via Google Fonts in `index.html`.
- **Photography** — every photo runs through a shared `DuotoneImage`
  component that layers a lead-green gradient over it, so imagery stays on
  brand no matter the source photo.

## Placeholder content — replace before launch

This is a genuine rebuild, not a scrape of the live trimegaservices.com site
(it didn't expose readable content to fetch, only its page title), so the
copy, stats, and people below are illustrative and written to be swapped out:

- **Photos** are pulled live from [Lorem Picsum](https://picsum.photos) by
  seed (e.g. `roilink-workspace`, `roilink-retail`) — real photography, but
  randomly assigned, not actually of RoiLink. Swap the `src` values in
  `About.jsx` and `Industries.jsx` for real photos, or drop files into
  `src/assets` and import them instead.
- **Testimonial avatars** are generated illustrations from
  [DiceBear](https://dicebear.com), used deliberately instead of stock
  headshots so no real person's photo is attached to a placeholder quote.
- **Testimonials, the "Impact" stats, and service copy** in `Testimonials.jsx`,
  `Stats.jsx`, and `Services.jsx` are illustrative placeholder content —
  replace with real client quotes and real numbers.
- **Contact details** (`hello@roilinkservices.com`) are placeholders — update
  in `Footer.jsx` and `CTA.jsx`.

## Customizing

- **Colors** — edit the `lead` / `spring` / `ink` / `paper` values in
  `tailwind.config.js`.
- **Copy** — edit the data array at the top of the relevant component.
- **Nav links / sections** — add or remove entries from the `links` array in
  `Navbar.jsx`, and give the matching section a matching `id`.
