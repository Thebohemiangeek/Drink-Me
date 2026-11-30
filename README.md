# DrinkMe

A demo tea shop: magical loose-leaf "potions" you can browse, filter by tea type and add to a cart.

**Live:** https://drinkmetea.netlify.app/

Built in 2020 as a portfolio project by [John Diaz / Citron Red](https://www.citronred.com/). It's a demo, so no real orders are taken.

## Stack

- [Gatsby 2](https://www.gatsbyjs.com/) (React 16) with `gatsby-image`
- [Contentful](https://www.contentful.com/) as the headless CMS for the menu and products
- [Snipcart v3](https://snipcart.com/) for the cart and checkout
- Bootstrap 4 for layout, [Formspree](https://formspree.io/) for the contact form
- Hosted on Netlify

## Features

- Menu filtered by tea type (All, Puer, Green, Black), built from Contentful data at build time
- Product cards with Snipcart "add to cart" buttons and a cart in the navbar
- Responsive layout with a collapsible navbar

## Running locally

Needs Node 14 and a `.env.development` with:

```
CONTENTFUL_SPACE_ID=...
CONTENTFUL_ACCESS_TOKEN=...
SNIPCART_APIKEY=...
```

```
npm install --legacy-peer-deps
npm run develop
```
