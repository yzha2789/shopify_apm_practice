// UCP checkout adapter — SIMULATION ONLY in this prototype.
// The selected products are synthetic fixtures, so there is no real merchant/variant to hand off to.
// Per the consistency rule, we never map a synthetic product onto an unrelated live Shopify product.
// In a live build this would call a UCP-compatible cart/checkout capability (see shopify.dev/docs/agents/carts-and-checkout)
// and return the merchant's checkout continuation URL.
import type { Product, Size } from '../data/products';

export const LIVE_UCP_ENABLED = false;

export function buildCartRequest(product: Product, size: Size, quantity = 1) {
  return {
    _note: 'Illustrative request shape — not sent. Field names are placeholders, not the exact UCP schema.',
    merchant: product.merchantId,
    line_items: [{ product_id: product.id, variant: { size }, quantity }],
    currency: product.currency,
  };
}

export async function simulateCheckout(product: Product, size: Size) {
  await new Promise((r) => setTimeout(r, 700));
  return {
    mode: 'simulation' as const,
    cartId: `sim-cart-${product.id}-${size}`,
    continueUrl: null as string | null, // A live UCP response would supply the merchant checkout URL.
  };
}
