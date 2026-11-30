import { getCollection, type CollectionEntry } from 'astro:content';
import { TEA_TYPES } from '../data/tea-types';
import { SITE } from '../data/site';

export type ProductCollection = 'teas' | 'potions';
export type ProductEntry = CollectionEntry<'teas'> | CollectionEntry<'potions'>;

const byOrder = (a: ProductEntry, b: ProductEntry) => a.data.order - b.data.order;

export async function getTeas() {
  return (await getCollection('teas')).sort(byOrder);
}

export async function getPotions() {
  return (await getCollection('potions')).sort(byOrder);
}

/** Canonical path of a product's detail page (also the Snipcart crawl URL). */
export function productPath(entry: ProductEntry): string {
  return `/${entry.collection}/${entry.id}/`;
}

/** Short label for the kind of product: the tea type, or "Potion". */
export function productKind(entry: ProductEntry): string {
  return 'type' in entry.data ? `${TEA_TYPES[entry.data.type]} tea` : 'Potion blend';
}

const priceFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: SITE.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatPrice = (price: number) => priceFormat.format(price);
