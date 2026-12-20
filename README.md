# Infotech Wizard — Compliance For Research Analysts

Responsive static HTML/CSS/JS implementation of all **9 Figma nodes** (Desktop `1440px`, Tablet `768px`, Mobile `375px`, 3 Roboto typography scales, Hover Effect states, and Tablet/Mobile slide-out navigation drawers).

## Structure

- `index.html` — Semantic markup for Header, slide-out drawer, Hero, and Why Compliance Matters sections
- `css/tokens.css` — Color palette, Roboto typography scales across Mobile/Tablet/Desktop, spacing, radii, and elevation tokens
- `css/base.css` — Reset, container, and accessibility utilities
- `css/components.css` — Primary/secondary buttons with Figma hover states (`65:72`), floating stat badges, feature cards, and drawer
- `css/sections.css` — Responsive layouts for `1440px`, `1280px`, `768px`, `375px`, and fluid scaling between breakpoints
- `js/main.js` — Accessible drawer toggle (click, backdrop, Escape key, scroll lock, `aria-expanded`, desktop resize auto-close)
- `assets/images/` & `assets/icons/` — Optimized PNG assets exported from Figma
- `scripts/optimize-assets.mjs` — `sharp` PNG optimization pipeline (with conditional `ffmpeg` video handling if videos are added to `assets-raw/`)

## Commands

```bash
npm install
npm run optimize
```

To preview locally:

```bash
npx serve .
```

## Deployment

Ready for static deployment with either **Netlify** (`netlify.toml`) or **Vercel** (`vercel.json`). No build step is required.
