# Yousef Harby — Portfolio

Bilingual (English / Arabic) portfolio site. Plain HTML, CSS and JavaScript — no build step.
GSAP, ScrollTrigger and Lenis are vendored in `public/vendor/`; fonts are local.

## Run it locally

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080/>. Opening `index.html` straight from disk does not work
(ES modules and fonts need `http://`). Add `?lang=ar` to start in Arabic; the language
toggle in the top bar is remembered between visits.

## Layout

```
index.html            markup, SVG sprite, JSON-LD
site.webmanifest      web app manifest
src/css/tokens.css    design tokens and @font-face
src/css/base.css      reset, top bar, cursor, preloader, menu, buttons
src/css/sections.css  hero, work, systems, services, about, contact, footer, case overlay
src/css/motion.css    split-text and reduced-motion rules
src/js/data.js        projects, marquee, EN / AR dictionary
src/js/main.js        animation and interaction
public/               images, fonts, icons, vendor scripts, og-image.jpg
assets/               original source images that the crops in public/ were made from
```

## Before publishing

Search `index.html` for `[EDIT]`:

1. **Hero counters** (three of them): change `data-count="0"` to the real number and delete
   `data-placeholder`. The number then counts up on load and the `[EDIT]` chip disappears.
2. **Canonical / Open Graph URLs**: update them if the site is not deployed at
   `https://yousefharby.github.io/new/`.

## Deploy on GitHub Pages

1. Push this branch, then merge it into `main` (or publish this branch directly).
2. Repository → **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)` → **Save**.
4. When the `github-pages` workflow finishes, the site is live at
   <https://yousefharby.github.io/new/>.

`.nojekyll` is included, so the files are served as-is.
