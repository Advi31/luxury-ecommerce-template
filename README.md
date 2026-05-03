# Luxury Ecommerce Template

A lightweight, ultra-premium static ecommerce template inspired by Apple-level minimalism and quiet-luxury brands. Pure HTML, CSS, and vanilla JavaScript — no frameworks, no build step, no backend.

## Quick start

Just open `index.html` in your browser.

```bash
# Or serve locally with any static server
npx serve .
# or
python3 -m http.server 8000
```

That's it — there is no install step.

## File structure

```
/luxury-ecommerce-template
  /assets           images, icons, favicon
  /css              styles.css
  /js               data.js, app.js
  /preview-images   marketplace showcase images (homepage.png, product.png)
  index.html
  product.html
  README.md
```

### Preview images

The `/preview-images` folder contains ready-to-use showcase images for product
listings on marketplaces such as **Gumroad**, **Payhip**, **ThemeForest**, and
**Creative Market**:

- `homepage.png` — homepage layout preview
- `product.png`  — product detail page preview

These are bundled purely for marketplace listings and are not referenced by the
template itself — feel free to remove the folder before deploying.

## Sections

- **Hero** — luxury headline with animated orb and dual CTA
- **Trust badges** — secure checkout, quality, delivery
- **Featured Products** — responsive product grid with hover zoom
- **Categories** — curated collection cards
- **Offers banner** — discount banner with animated badge
- **Story / Atelier** — editorial brand storytelling
- **Reviews** — customer testimonials
- **CTA** — final call-to-action block
- **Footer** — links, socials, newsletter

## Features (UI only, no backend)

- ✅ Add to cart button (UI demo)
- ✅ Product cards with wishlist, quick add, low-stock badges
- ✅ Discount / offers banner
- ✅ Cart drawer with localStorage persistence (demo only)
- ✅ Animated "added to cart" toast
- ✅ Fake live purchase notifications
- ✅ Top countdown bar (resets every 24h)
- ✅ Floating "Buy now" CTA on scroll
- ✅ Newsletter form (UI only)
- ✅ Mobile, tablet, and desktop responsive
- ✅ Smooth scroll-reveal animations
- ✅ Optimized images & fonts for fast loading

## No coding needed

Pure HTML / CSS / JS. No build tools, no npm, no compiling. Edit text in
`index.html`, swap images in `assets/`, tweak colors at the top of
`css/styles.css` — done.

## Customizing

- **Products** — edit `js/data.js`. Drop new images into `assets/` and reference them.
- **Colors / typography** — edit the `:root` variables at the top of `css/styles.css`.
- **Brand name & favicon** — search for `Maison Or` in the HTML files; replace `assets/favicon.png` and `assets/apple-touch-icon.png`.

## Deploy as a static site

### Vercel
1. Push the folder to a Git repo (or drag-and-drop the folder into Vercel).
2. Framework preset: **Other** (no build command, output directory `.`).
3. Deploy — done.

### Netlify
1. Drag-and-drop the folder onto https://app.netlify.com/drop.
2. Or connect a Git repo, leave build command empty, publish directory `.`.

### GitHub Pages
1. Push to a repo, enable Pages on the `main` branch root, done.

### Any static host
Upload the folder over FTP / S3 / Cloudflare Pages / Surge — anywhere that can serve static files.

## License

**Personal License** — Use for learning and personal projects.

**Commercial License** — Use for client projects is allowed.

**Restriction** — You may **NOT** resell, redistribute, or republish the template (in original or modified form) as a template, theme, or starter kit. Crediting is appreciated but not required.

---

Built with care. Crafted for resale-quality demos.
