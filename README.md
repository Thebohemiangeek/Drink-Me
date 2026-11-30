# DrinkMe

A demo tea shop of magical loose-leaf teas and potion blends. Browse the menu, filter it by tea type, read each blend's brewing notes and fill a real Snipcart cart.

**Live:** https://drinkmetea.netlify.app/

> DrinkMe is a portfolio project by [John Diaz / Citron Red](https://www.citronred.com/). It's a demo: the cart works, but no real orders are taken and nothing is ever shipped.

Originally built in 2020, rebuilt in 2026.

## Stack

- [Astro 7](https://astro.build/) with TypeScript (strict), fully static output
- Astro content collections (Markdown + Zod schemas) for teas and potions
- `astro:assets` for responsive AVIF/WebP images, and the Astro Fonts API for self-hosted Fraunces and Figtree
- [Snipcart v3](https://snipcart.com/) for the cart and checkout, loaded on demand
- [Formspree](https://formspree.io/) for the contact form
- Hosted on [Netlify](https://www.netlify.com/)

## Features

- **Tea menu with a type filter** (All, Pu-erh, Green, Black). It's a small custom element: the page works without JavaScript, the selected filter is kept in the URL (`/?type=black`) and the result count is announced to screen readers.
- **Product pages** for every tea and potion, with tasting notes, a brewing guide, related blends, `Product` structured data and per-product social images.
- **Cart without the weight.** Snipcart's ~200 KB bundle is only fetched after the first sign of interaction. A click on "Add to cart" that lands before it's ready is held and replayed through the Snipcart API, so nothing gets lost. Every buy button points Snipcart's price crawler at the product's own page.
- **Contact form** that submits in the background with clear status messages, and falls back to a normal form post without JavaScript.
- **Accessible and mobile-first**: semantic landmarks, skip link, visible focus styles, real alt text, `aria-pressed` filters, AA contrast on a dark palette, and animations that switch off with `prefers-reduced-motion`.
- **SEO**: canonical URLs, Open Graph and Twitter cards, JSON-LD, sitemap and `robots.txt`.

## What changed from the 2020 version

The original was Gatsby 2, React 16 and Bootstrap 4, with the menu and products in Contentful. Access to that Contentful space was lost, so the 2026 rebuild moves all content (names, prices, descriptions, tea types and photos) into the repo as Markdown, with the old copy proofread along the way. The original logo is kept and recoloured for the new midnight-apothecary design.

## Running locally

Requires Node 22 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks (astro check), then builds to dist/
npm run preview   # serves dist/
```

No environment variables are needed. The Snipcart key in `src/data/site.ts` is Snipcart's *public* API key, which is meant to be shipped to the browser.

### Adding a tea

Add a Markdown file to `src/content/teas/` (or `src/content/potions/`) and its photo to `src/assets/teas/`. The schema in `src/content.config.ts` validates every field at build time. To normalise a new photo before committing it:

```sh
npm run images -- <input-dir> src/assets/teas
```

## Project structure

```
src/
  assets/         logo, hero and product photos (optimised at build time)
  components/     Header, Footer, ProductCard, TeaMenu, ProductDetail, ...
  content/        teas/*.md and potions/*.md
  data/           site settings and tea types
  layouts/        Base layout with SEO tags
  pages/          home, about, 404, teas/[slug], potions/[slug]
  scripts/        on-demand Snipcart loader
```

## Credits

Product and background photos are from [Unsplash](https://unsplash.com/) (Igor Miske, Alice Pasqual, Alexander Mils, Louis Hansel, Ornella Binni and others) and the original 2020 shop. Logo by Citron Red.

## License

MIT
