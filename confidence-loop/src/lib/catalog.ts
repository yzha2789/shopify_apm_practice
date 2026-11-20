// Catalog adapter — DEMO DATA MODE.
// A live build would call Shopify Global Catalog MCP `search_catalog` / `get_product`
// (requires a UCP agent profile; see README). Here we do a simple keyword + budget match over fixtures.
import { products, type Product, type Size } from '../data/products';

export const LIVE_CATALOG_ENABLED = false;

export interface SearchResult {
  results: Product[];
  budget: number | null;
}

export function searchCatalog(query: string, size: Size | 'any'): SearchResult {
  const q = query.toLowerCase();
  const m = q.match(/(?:under|below|less than|<)\s*\$?\s*(\d+)/);
  const budget = m ? Number(m[1]) : null;
  const words = q.split(/[^a-z-]+/).filter(Boolean);
  const scored = products
    .filter((p) => (budget == null || p.price <= budget) && (size === 'any' || p.sizes.includes(size)))
    .map((p) => ({ p, score: words.filter((w) => p.keywords.includes(w)).length + (p.featured ? 0.5 : 0) }))
    .filter((x) => x.score >= 1 || words.length === 0)
    .sort((a, b) => b.score - a.score);
  return { results: scored.map((x) => x.p), budget };
}
