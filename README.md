# Crumb & Co. — Premium Cake Shop Homepage

A modern, colorful, fully responsive e-commerce homepage for a premium cake
shop, built with **React 18 + Vite** and **Tailwind CSS**.

## Design notes

- **Palette:** warm vanilla cream background, deep cocoa text, raspberry-pink
  primary accent, caramel + gold secondary accents.
- **Type:** `Fraunces` (display serif) for headings, `Plus Jakarta Sans`
  (body) for everything else — loaded from Google Fonts in `index.html`.
- **Signature motif:** a hand-piped icing "drip" SVG divider
  (`src/components/DripDivider.jsx`) separates every section, echoing the way
  a baker pipes frosting along a cake's edge.

## Structure

```
frontend/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── cake-icon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── Categories.jsx
    │   ├── Products.jsx
    │   ├── Reviews.jsx
    │   ├── Brands.jsx
    │   ├── OfferBanner.jsx
    │   ├── Footer.jsx
    │   └── DripDivider.jsx
    └── data/
        ├── categories.js
        ├── products.js
        └── reviews.js
```

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Sections included

1. **Navbar** — sticky, with mobile menu, search, and cart icons.
2. **Hero** — headline, CTA buttons, trust strip, floating product callouts.
3. **Categories** — image grid linking to product types.
4. **Products** — filterable grid of bestsellers with add-to-cart state.
5. **Reviews** — rotating customer testimonial card with star ratings.
6. **Brands** — row of partner / venue names the shop works with.
7. **Offer Banner** — promo code with live countdown and copy-to-clipboard.
8. **Footer** — newsletter signup, link columns, contact info, socials.

## Notes

- Images are pulled from Unsplash URLs for placeholder purposes — swap in
  your own product photography before going live.
- All icons come from [`lucide-react`](https://lucide.dev/).
- Built mobile-first; test breakpoints at `sm`, `md`, `lg` as you customize.
