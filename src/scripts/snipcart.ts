/**
 * Loads Snipcart v3 on demand instead of on every page view.
 *
 * Snipcart's bundle is ~200 KB, so it is only fetched after the first sign of
 * intent (pointer, keyboard, touch or scroll). If someone clicks "Add to cart"
 * or the cart button before it has finished loading, the click is held and
 * replayed through the Snipcart JS API as soon as it is ready.
 */

interface SnipcartApi {
  api: {
    cart: { items: { add(item: Record<string, unknown>): Promise<unknown> } };
    theme: { cart: { open(): void } };
  };
}

declare global {
  interface Window {
    Snipcart?: SnipcartApi;
    SnipcartSettings?: Record<string, unknown>;
  }
}

const SELECTOR = '.snipcart-add-item, .snipcart-checkout';
const INTENT_EVENTS = ['pointerover', 'pointerdown', 'keydown', 'touchstart', 'scroll', 'focusin'] as const;

type State = 'idle' | 'loading' | 'ready';
let state: State = 'idle';
let pending: HTMLElement | null = null;

function load() {
  if (state !== 'idle') return;
  state = 'loading';
  for (const type of INTENT_EVENTS) window.removeEventListener(type, load, { capture: true });

  const config = document.getElementById('snipcart');
  const version = config?.dataset.loaderVersion ?? '3.7.1';
  // Snipcart >= 3.4 expects its settings on window (the #snipcart element is kept as a fallback).
  window.SnipcartSettings = {
    publicApiKey: config?.dataset.apiKey,
    modalStyle: config?.dataset.configModalStyle ?? 'side',
    currency: config?.dataset.currency ?? 'usd',
    version,
  };
  const base = `https://cdn.snipcart.com/themes/v${version}/default`;

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = `${base}/snipcart.css`;
  document.head.append(css);

  const js = document.createElement('script');
  js.src = `${base}/snipcart.js`;
  js.async = true;
  js.addEventListener('error', () => {
    state = 'idle';
    release();
  });
  document.head.append(js);
}

function release() {
  pending?.removeAttribute('aria-busy');
  pending = null;
}

function itemFrom(el: HTMLElement) {
  const d = el.dataset;
  return {
    id: d.itemId,
    name: d.itemName,
    price: Number(d.itemPrice),
    url: d.itemUrl,
    description: d.itemDescription,
    image: d.itemImage,
    quantity: 1,
  };
}

async function replay(el: HTMLElement) {
  const snipcart = window.Snipcart;
  if (!snipcart) return;
  if (!el.classList.contains('snipcart-checkout')) {
    await snipcart.api.cart.items.add(itemFrom(el));
  }
  // Match Snipcart's own behaviour for buy buttons: show the cart.
  snipcart.api.theme.cart.open();
}

/** Hold cart clicks until Snipcart is ready, so none are lost. */
function onClick(event: MouseEvent) {
  if (state === 'ready') return;
  const el = (event.target as Element | null)?.closest<HTMLElement>(SELECTOR);
  if (!el) return;
  event.preventDefault();
  event.stopPropagation();
  pending?.removeAttribute('aria-busy');
  pending = el;
  el.setAttribute('aria-busy', 'true');
  load();
}

export function initSnipcart() {
  for (const type of INTENT_EVENTS) {
    window.addEventListener(type, load, { capture: true, passive: true, once: true });
  }
  document.addEventListener('click', onClick, { capture: true });
  document.addEventListener('snipcart.ready', () => {
    state = 'ready';
    const el = pending;
    if (el) replay(el).finally(release);
  });
}
