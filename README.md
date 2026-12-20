<div align="center">

# Compliance for Research Analysts

A responsive landing page built from a Figma file with HTML5, CSS3, and GSAP animations.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://infotech-assignment-kd3t.netlify.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./css)
[![GSAP](https://img.shields.io/badge/GSAP%203-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](./js/main.js)
[![Assets](https://img.shields.io/badge/PNG%20Savings--65.1%25-4356D6?style=for-the-badge)](./scripts/optimize-assets.mjs)

**[View live site](https://infotech-assignment-kd3t.netlify.app)** · **[GitHub repository](https://github.com/Bored008/Infotech-assignment)**

</div>

---

## Preview across viewports

### Desktop (`1400px`)
![Desktop 1400px preview](docs/screenshots/desktop-1400.png)

### Tablet (`768px`) and mobile (`375px`)
| Tablet (`768px`) | Mobile (`375px`) |
| :---: | :---: |
| ![Tablet 768px preview](docs/screenshots/tablet-768.png) | ![Mobile 375px preview](docs/screenshots/mobile-375.png) |

### Navigation drawers
| Tablet menu drawer (`475px`) | Mobile menu drawer (`327px`) |
| :---: | :---: |
| ![Tablet navigation drawer](docs/screenshots/tablet-menu-768.png) | ![Mobile navigation drawer](docs/screenshots/mobile-menu-375.png) |

---

## What it includes

- Nine Figma frames implemented in HTML and CSS. These cover Desktop (`1440px`), Tablet (`768px`), Mobile (`375px`), three Roboto typography scales, hover states (`65:72`), and the tablet and mobile drawers (`41:6825` and `3:1159`).
- Zero horizontal overflow at `1400px`, `1280px`, `1024px`, `768px`, `480px`, `375px`, and `320px`. Verified by checking `scrollWidth === innerWidth` in headless Chromium.
- A slide-out navigation drawer that closes on backdrop click, the `Escape` key, or resizing to `1024px` and wider. When open, it locks body scroll, sets `aria-expanded="true"`, and marks `header` and `main` as `inert` so keyboard focus stays inside the drawer.
- GSAP 3 and ScrollTrigger animations loaded with `defer`. The hero content staggers in on load, the stat badges float gently, and the compliance section reveals once on scroll. All animations skip when `prefers-reduced-motion: reduce` is set.
- Hover states matching Figma node `65:72`. Filled primary buttons invert to outlined `#4356d6`, outlined secondary buttons fill with `#4356d6`, and compliance cards switch to `#051aa3` borders and titles with a `0 4px 4px rgba(0, 0, 0, 0.1)` shadow.
- Google Fonts loads through `rel="preload" as="style"` with a `<noscript>` fallback. The hero image uses a `<link rel="preload">` and `fetchpriority="high"`, and the six images below the fold use `loading="lazy" decoding="async"`.

---

## Design system

### Color palette
| Token | Hex | Swatch | Usage |
| :--- | :--- | :---: | :--- |
| `--color-primary` | `#4356d6` | ![#4356d6](https://img.shields.io/badge/-%20-4356d6?style=flat-square) | Primary buttons, accents, active navigation links |
| `--color-accent-dark` | `#051aa3` | ![#051aa3](https://img.shields.io/badge/-%20-051aa3?style=flat-square) | Card hover border and title |
| `--color-surface` | `#fafbff` | ![#fafbff](https://img.shields.io/badge/-%20-fafbff?style=flat-square) | Compliance card background |
| `--color-surface-border` | `#e2e7ff` | ![#e2e7ff](https://img.shields.io/badge/-%20-e2e7ff?style=flat-square) | Default card border |
| `--color-text` | `#000000` | ![#000000](https://img.shields.io/badge/-%20-000000?style=flat-square) | Headings and primary copy |

### Roboto typography scale
| Role | Mobile (`< 768px`) | Tablet (`768px+`) | Desktop (`1024px+`) | Weight |
| :--- | :--- | :--- | :--- | :--- |
| H1 | `38px / 48px` | `54px / 75px` | `64px / 85px` | `700` (Bold) |
| H2 | `34px / 48px` | `46px / 60px` | `48px / 70px` | `600` (SemiBold) |
| Large title | `22px / 32px` | `24px / 32px` | `24px / 32px` | `600` (SemiBold) |
| Title | `19px / normal` | `20px / normal` | `20px / normal` | `500` (Medium) |
| Body regular | `18px / 32px` | `18px / 32px` | `18px / 32px` | `400` (Regular) |
| Body medium | `18px / normal` | `18px / normal` | `18px / normal` | `500` (Medium) |

---

## Asset optimization

[`scripts/optimize-assets.mjs`](./scripts/optimize-assets.mjs) compresses the exported Figma PNGs with `sharp`. It also compresses video files with `ffmpeg` if any exist in `assets-raw/`.

| Asset | Before | After | Reduction |
| :--- | ---: | ---: | ---: |
| `hero-illustration.png` | `39.8 KB` | `13.6 KB` | `-65.9%` |
| `why-compliance-illustration.png` | `29.8 KB` | `10.2 KB` | `-65.7%` |
| `logo.png` | `3.3 KB` | `1.5 KB` | `-56.3%` |
| `icon-risk.png` | `1.9 KB` | `0.6 KB` | `-68.6%` |
| `decor-swirl-arrow.png` | `2.2 KB` | `0.8 KB` | `-62.1%` |
| `decor-chevrons.png` | `1.3 KB` | `0.6 KB` | `-57.3%` |
| `icon-regulatory.png` | `1.0 KB` | `0.4 KB` | `-59.5%` |
| `icon-filings.png` | `0.6 KB` | `0.3 KB` | `-52.4%` |
| Total PNG payload | `80.0 KB` | `27.9 KB` | `-65.1%` |

The script discards generated WebP copies because the palette-compressed PNGs are smaller.

---

## Project structure

```text
infotechassignment/
├── index.html                    # Header, drawer, hero, and compliance sections
├── css/
│   ├── tokens.css                # Colors and responsive Roboto typography tokens
│   ├── base.css                  # Reset, container rules, and reduced-motion styles
│   ├── components.css            # Buttons (65:72), stat badges, cards, and drawer
│   └── sections.css              # Header, hero, and compliance responsive layouts
├── js/
│   └── main.js                   # Drawer controller and GSAP animations
├── assets/
│   ├── images/                   # Optimized hero and compliance illustrations
│   └── icons/                    # Logo, card icons, and decorative graphics
├── docs/
│   └── screenshots/              # Verified viewport and drawer captures
├── scripts/
│   └── optimize-assets.mjs       # Sharp PNG optimizer and optional ffmpeg step
├── netlify.toml                  # Netlify publish directory and HTTP headers
├── vercel.json                   # Vercel cleanUrls and HTTP headers
└── package.json                  # Dev dependency: sharp
```

---

## Local development

Preview the site without a build step:

```bash
npx serve .
```

Re-run asset compression after updating files in `assets-raw/`:

```bash
npm install
npm run optimize
```

---

## Deployment

The site is live at https://infotech-assignment-kd3t.netlify.app.

Both [`netlify.toml`](./netlify.toml) and [`vercel.json`](./vercel.json) publish `.` directly. They set `Cache-Control` headers for `/assets/*`, `/css/*`, and `/js/*`, plus `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.
