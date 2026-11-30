import { defineCollection } from 'astro:content';
import type { SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TEA_TYPE_IDS } from './data/tea-types';

/** Fields shared by everything that can go in the cart. */
const productSchema = ({ image }: SchemaContext) =>
  z.object({
    name: z.string(),
    /** Price in USD. Snipcart validates this against the rendered buy button. */
    price: z.number().positive(),
    /** One-line description, shown on cards. */
    tagline: z.string(),
    /** What the potion does, in the shop's own magical terms. */
    effect: z.string(),
    size: z.string(),
    image: image(),
    imageAlt: z.string(),
    notes: z.array(z.string()).min(1),
    brew: z.object({
      amount: z.string(),
      temperature: z.string(),
      time: z.string(),
    }),
    /** Sort order within its collection. */
    order: z.number().int(),
  });

/** Loose-leaf teas on the menu, filterable by tea type. */
const teas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/teas' }),
  schema: (ctx) => productSchema(ctx).extend({ type: z.enum(TEA_TYPE_IDS) }),
});

/** Signature potion blends. */
const potions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/potions' }),
  schema: productSchema,
});

export const collections = { teas, potions };
