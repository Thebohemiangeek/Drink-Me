export const SITE = {
  name: 'DrinkMe',
  url: 'https://drinkmetea.netlify.app',
  tagline: 'Magical teas to recharge your magic',
  description:
    'DrinkMe is a demo tea shop of magical loose-leaf teas and potion blends: browse the menu, filter by tea type and fill a real (test-mode) cart.',
  author: { name: 'Citron Red', url: 'https://www.citronred.com/' },
  repo: 'https://github.com/Thebohemiangeek/Drink-Me',
  /** Formspree endpoint for the contact form. */
  formspree: 'https://formspree.io/f/mdogzlga',
  /**
   * Snipcart *public* API key. It is designed to be shipped to the browser
   * (Snipcart validates prices server-side by crawling the product pages).
   */
  snipcartKey: 'ZTBmNGI0NDAtNjc2MS00ZDA3LTg3YzYtOWQ0YjViZDQwMDBiNjM3MTY1MDA2NTE2MzkyNjY1',
  snipcartVersion: '3.7.1',
  currency: 'USD',
} as const;

export const NAV = [
  { href: '/#menu', label: 'Menu' },
  { href: '/#potions', label: 'Potions' },
  { href: '/about/', label: 'Our story' },
  { href: '/#contact', label: 'Contact' },
] as const;
