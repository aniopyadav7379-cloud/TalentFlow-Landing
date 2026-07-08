# TalentFlow — Landing Website

A responsive, no-backend landing site for **TalentFlow**, an AI hiring
copilot. Built as Project 1: plain HTML, CSS, and JavaScript only — no
build tools, no frameworks, no server required.

## Quick start

You don't need to install anything. Just open the site:

1. Unzip the project.
2. Double‑click `index.html` to open it in your browser.

For the smoothest experience (so relative links and future `fetch()` calls
behave exactly like a real deployment), serve it locally instead:

```bash
cd TalentFlow-Landing
python3 -m http.server 8000
# then visit http://localhost:8000
```

Any static host works too — Vercel, Netlify, GitHub Pages, or Render's
static site option all serve this folder as-is.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, stats, feature highlights, how it works, product preview, testimonials, FAQ, CTA |
| Features | `features.html` | Deep dive into the four AI agents (Sourcing, Screening, Fairness, Scheduling) |
| Pricing | `pricing.html` | Monthly/yearly toggle, three plan tiers, pricing FAQ |
| Contact | `contact.html` | Validated contact form, contact details, quick FAQ |

`How It Works`, `Testimonials`, and `FAQ` live as sections on the homepage
(`#how-it-works`, `#testimonials`, `#faq`) and are linked from every page's
navbar so the whole seven-topic brief is covered without duplicating content.

## Folder structure

```
TalentFlow-Landing/
├── index.html
├── features.html
├── pricing.html
├── contact.html
│
├── assets/
│   ├── images/{hero,icons,logos,features,testimonials,illustrations}/
│   ├── fonts/
│   └── favicon/favicon.svg
│
├── css/            (15 files — see "CSS architecture" below)
├── js/             (8 files — one concern per file)
└── README.md
```

The `assets/images/*` subfolders ship empty (with a `.gitkeep`) — drop your
own photography, product screenshots, or illustrations in and reference them
from the HTML; nothing else needs to change.

## CSS architecture

Every page links all 15 stylesheets, in this order, so the cascade is
predictable:

1. `reset.css` — strip browser defaults
2. `variables.css` — design tokens: colors, type, spacing, radii, shadows
3. `typography.css` — font loading + text rules
4. `layout.css` — containers, grid helpers, buttons, cards
5. `navbar.css`
6. `hero.css` — includes the "Match Ring" signature component
7. `features.css`
8. `timeline.css`
9. `pricing.css`
10. `testimonials.css`
11. `faq.css`
12. `footer.css` — also holds the CTA band, contact form, and back-to-top button
13. `animations.css` — keyframes + scroll-reveal utility classes
14. `responsive.css` — breakpoint overrides, loaded last so it always wins
15. `style.css` — small page-wide odds and ends

Splitting styles this way means you can swap one file (e.g. `pricing.css`)
without touching the rest when the real TalentFlow AI billing page is ready.

## JavaScript

Each file is a self-contained, self-invoking module — drop one in or take
one out without breaking the others:

| File | Responsibility |
|---|---|
| `main.js` | Small page-wide odds and ends (footer year, ready flag) |
| `navbar.js` | Sticky navbar on scroll, mobile menu, active-link highlight |
| `darkmode.js` | Theme toggle with `localStorage` persistence |
| `accordion.js` | FAQ accordion (one answer open at a time) |
| `slider.js` | Testimonials slider — arrows, dots, autoplay, swipe |
| `scroll.js` | Smooth-scroll anchors, scroll-progress bar, back-to-top |
| `animation.js` | Scroll-triggered reveal animations via `IntersectionObserver` |
| `form.js` | Contact form validation (name, email, company, message) |

The pricing page's monthly/yearly toggle is small enough that it's inlined
at the bottom of `pricing.html` rather than becoming a ninth JS file.

## Design tokens

```
Primary   #2563EB      Heading font   Poppins (500–800)
Secondary #7C3AED      Body font      Inter (400–700)
Accent    #06B6D4
Success   #22C55E
Dark      #0F172A
Light     #F8FAFC
```

Signature element: the **Match Ring** — a radial progress ring showing an
AI match score. It appears in the hero, the navbar/footer brand mark, the
pricing "Most Popular" badge, and the features page, tying every part of
the site back to TalentFlow's core idea: quantified fit between people and
roles.

## Responsive breakpoints

```
Mobile   320px – 767px
Tablet   768px – 1023px
Desktop  1024px+
```

## Accessibility & quality notes

- Visible keyboard focus on every interactive element (`:focus-visible`).
- A "Skip to content" link at the top of every page.
- `prefers-reduced-motion` is respected — animations disable themselves.
- Dark mode remembers the visitor's choice across visits.
- Contact form gives inline, specific error messages instead of a generic
  "invalid form" state.

## Extending toward TalentFlow AI

This static site is designed to be easy to wire up to a real backend later:

- Swap `js/form.js`'s simulated submit for a `fetch()` call to your
  FastAPI `/contact` endpoint.
- Replace the hard-coded match scores in `index.html` / `features.html`
  with live values from your scoring API.
- The pricing cards in `pricing.html` map cleanly onto Stripe or a billing
  service once you're ready to charge for plans.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari — last 2 versions).
Uses CSS custom properties, `clamp()`, `backdrop-filter`, and
`IntersectionObserver`; no polyfills are included.
