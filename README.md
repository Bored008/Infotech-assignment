<div align="center">

# Compliance For Research Analysts

**A responsive, Figma-accurate landing page built with semantic HTML5, modular CSS3, and subtle GSAP animations.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://infotech-assignment-kd3t.netlify.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./css)
[![GSAP](https://img.shields.io/badge/GSAP%203-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](./js/main.js)
[![Assets](https://img.shields.io/badge/PNG%20Savings--65.1%25-4356D6?style=for-the-badge)](./scripts/optimize-assets.mjs)

**[View Live Site →](https://infotech-assignment-kd3t.netlify.app)** · **[GitHub Repository](https://github.com/Bored008/Infotech-assignment)**

</div>

---

## Preview Across Viewports

### Desktop (`1400px`)
![Desktop 1400px preview](docs/screenshots/desktop-1400.png)

### Tablet (`768px`) & Mobile (`375px`)
| Tablet (`768px`) | Mobile (`375px`) |
| :---: | :---: |
| ![Tablet 768px preview](docs/screenshots/tablet-768.png) | ![Mobile 375px preview](docs/screenshots/mobile-375.png) |

### Interactive Navigation Drawers
| Tablet Menu Drawer (`475px`) | Mobile Menu Drawer (`327px`) |
| :---: | :---: |
| ![Tablet navigation drawer](docs/screenshots/tablet-menu-768.png) | ![Mobile navigation drawer](docs/screenshots/mobile-menu-375.png) |

---

## Key Features

- **Pixel-accurate Figma implementation** covering all 9 frames: Desktop (`1440px`), Tablet (`768px`), Mobile (`375px`), 3 Roboto typography scales, hover states (`65:72`), and slide-out navigation drawers (`41:6825` & `3:1159`).
- **Fluid responsive layout** verified with zero horizontal overflow (`scrollWidth === innerWidth`) across `1400px`, `1280px`, `1024px`, `768px`, `480px`, `375px`, and `320px`.
- **Accessible slide-out drawer** supporting backdrop click, `Escape` key close, body scroll lock, `aria-expanded`, `inert` background focus trapping, and automatic close on desktop resize.
- **Tasteful GSAP 3 + ScrollTrigger motion**: GPU-composited hero entrance stagger, subtle ambient floating badges, and scroll-triggered section reveals — all disabled cleanly under `prefers-reduced-motion: reduce`.
- **Exact interactive hover states**: Primary filled buttons invert to outlined `#4356d6`, secondary outlined buttons fill solid `#4356d6`, and compliance cards highlight with `#051aa3` borders/titles and elevation shadow.
- **Performance-hardened static build**: Zero runtime frameworks, non-blocking Google Fonts preload, eager LCP hero preload with `fetchpriority="high"`, lazy-loaded below-the-fold images, and immutable/security HTTP headers.

---

## Design System

### Color Palette
| Token | Hex | Swatch | Usage |
| :--- | :--- | :---: | :--- |
| `--color-primary` | `#4356d6` | ![#4356d6](https://img.shields.io/badge/-%20-4356d6?style=flat-square) | Primary CTAs, accents, active nav links |
| `--color-accent-dark` | `#051aa3` | ![#051aa3](https://img.shields.io/badge/-%20-051aa3?style=flat-square) | Card hover border & title highlight |
| `--color-surface` | `#fafbff` | ![#fafbff](https://img.shields.io/badge/-%20-fafbff?style=flat-square) | Compliance feature card background |
| `--color-surface-border` | `#e2e7ff` | ![#e2e7ff](https://img.shields.io/badge/-%20-e2e7ff?style=flat-square) | Default card border |
| `--color-text` | `#000000` | ![#000000](https://img.shields.io/badge/-%20-000000?style=flat-square) | Headings & primary copy |

### Roboto Typography Scale
| Role | Mobile (`< 768px`) | Tablet (`768px+`) | Desktop (`1024px+`) | Weight |
| :--- | :--- | :--- | :--- | :--- |
| **H1** | `38px / 48px` | `54px / 75px` | `64px / 85px` | `700` (Bold) |
| **H2** | `34px / 48px` | `46px / 60px` | `48px / 70px` | `600` (SemiBold) |
| **Large Title** | `22px / 32px` | `24px / 32px` | `24px / 32px` | `600` (SemiBold) |
| **Title** | `19px / normal` | `20px / normal` | `20px / normal` | `500` (Medium) |
| **Body Regular** | `18px / 32px` | `18px / 32px` | `18px / 32px` | `400` (Regular) |
| **Body Medium** | `18px / normal` | `18px / normal` | `18px / normal` | `500` (Medium) |

---

## Asset Optimization

All exported Figma PNGs are processed through [`scripts/optimize-assets.mjs`](./scripts/optimize-assets.mjs) using `sharp` (with a conditional `ffmpeg` step if videos are added to `assets-raw/`).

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
| **Total PNG Payload** | **`80.0 KB`** | **`27.9 KB`** | **`-65.1%`** |

*(Generated WebP variants were automatically discarded because the palette-optimized PNGs were smaller.)*

---

## Project Structure

```text
infotechassignment/
├── index.html                    # Semantic HTML5 markup (header, drawer, hero, compliance)
├── css/
│   ├── tokens.css                # Design tokens & responsive Roboto typography scales
│   ├── base.css                  # Reset, container rules, reduced-motion defaults
│   ├── components.css            # Buttons (65:72), stat badges, feature cards, drawer
│   └── sections.css              # Header, Hero & Why Compliance Matters responsive grids
├── js/
│   └── main.js                   # Accessible drawer controller + GSAP/ScrollTrigger motion
├── assets/
│   ├── images/                   # Optimized hero & compliance illustrations
│   └── icons/                    # Logo, card icons, and decorative vector graphics
├── docs/
│   └── screenshots/              # Verified Desktop, Tablet, Mobile & Drawer captures
├── scripts/
│   └── optimize-assets.mjs       # Sharp PNG optimizer (+ conditional ffmpeg video support)
├── netlify.toml                  # Netlify publish & cache/security header config
├── vercel.json                   # Vercel cleanUrls & cache/security header config
└── package.json                  # Dev dependency: sharp
```

---

## Local Development

No build step is required to preview the site:

```bash
# Serve locally
npx serve .
```

To re-run asset compression after adding/updating files in `assets-raw/`:

```bash
npm install
npm run optimize
```

---

## Deployment

- **Live URL (Netlify):** https://infotech-assignment-kd3t.netlify.app
- **Pre-configured for both hosts:** [`netlify.toml`](./netlify.toml) and [`vercel.json`](./vercel.json) ship with static publish root `.`, cache headers for `/assets/*`, `/css/*`, and `/js/*`, plus `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.
