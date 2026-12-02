# Vendored libraries (pinned)

| File | Library | Version | License |
| --- | --- | --- | --- |
| `gsap.min.js` | GSAP core | 3.15.1 | GSAP standard "no charge" license — https://gsap.com/standard-license |
| `ScrollTrigger.min.js` | GSAP ScrollTrigger | 3.15.1 | same as GSAP |
| `lenis.min.js` | Lenis smooth scroll | 1.3.30 | MIT |

They are loaded as classic scripts (`defer`) and expose `window.gsap`,
`window.ScrollTrigger` and `window.Lenis`.

To upgrade: `npm pack gsap@<version> lenis@<version>`, then copy
`dist/gsap.min.js`, `dist/ScrollTrigger.min.js` and `dist/lenis.min.js` here.
