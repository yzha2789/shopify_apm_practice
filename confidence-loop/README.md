# Confidence Loop — Shopify APM practice prototype

**Discover what fits. Buy with confidence.**

A focused prototype of a shopping experience that turns product discovery into an informed decision. It also shows merchants which product details shoppers are unsure about, so they can fill those gaps.

## Run it

```bash
cd confidence-loop
npm install
npm run dev        # http://localhost:5173
```

Use `npm run build` for a type-checked production build.

## Demo journey (about 2 min)

1. **Smart Discovery.** The default query returns 3 dresses from 3 merchants. The budget is parsed from "under $150". Size chips filter the results.
2. Open **Black Stretch Midi Dress** to reach the **Confidence Hub**:
   - Four concern tabs: Fit & Size / Looks Like Photos / Material Quality / Purchase Assurance.
   - Each tab has three areas: *What the merchant says* (green), *What buyers say* (blue) and *What remains uncertain* (amber).
   - Click **Runs slightly small (8 of 11 fit-related reviews)** to see the 8 underlying reviews.
   - Filter reviews by concern and purchased size. Pick XL to see the empty state.
3. **Continue to Checkout** opens a labeled checkout simulation. It confirms the size and price and shows the illustrative UCP cart request.
4. Switch to **Merchant Preview**. It shows concern shares of 45 / 35 / 20%, computed from 20 seeded events, and the suggested action *Add actual garment measurements*.
5. Enter a waist, length and stretch description, then click **Save Product Information** and **View as shopper**. The new measurements now appear under Fit & Size. They persist across reloads via localStorage. **Reset demo data** clears them.

## Structure

```
src/data/       products, reviews, merchantPolicies, shopperConcerns, merchantUpdates (synthetic TS fixtures)
src/lib/        store.tsx (context + localStorage), catalog.ts (search adapter), ucp.ts (checkout adapter)
src/components/ Discovery, ConfidenceHub, Checkout, MerchantInsights, DressArt
```

## Data sources and integration status

| Area | Status |
|---|---|
| Product discovery | **Synthetic fixtures.** `lib/catalog.ts` does keyword + budget + size matching. Live Shopify Global Catalog (`search_catalog` / `get_product`) is not connected because it needs a UCP agent profile. `LIVE_CATALOG_ENABLED = false`. |
| Reviews (15) | **Synthetic.** Every review is labeled "Sample review — simulated order-linked feedback". Insight counts are computed from the records. |
| Merchant policies | **Synthetic, illustrative.** Unknown fields render as "Not available". |
| Concern analytics | **20 seeded synthetic events** (9 / 7 / 4). New interactions from this browser are recorded once per session and concern, and shown separately. |
| Checkout | **Simulation.** No UCP call, payment or order. Synthetic products are never mapped onto real Shopify products. `LIVE_UCP_ENABLED = false`. |
| Product images | Vector illustrations, because the fictional products have no real photos. |

## Known limitations

- Live Catalog and UCP integrations are not wired up yet. The adapters in `src/lib/` are where they would go.
- The Shopper / Merchant role switch exists only for the prototype. In production, the merchant view would be a Shopify Admin extension behind authentication.
- Only the featured product has reviews and a full policy set. The other two show transparent empty or "Not available" states.
- The merchant form edits a single product, and only the three garment fields.

## Future improvements

- Connect Global Catalog MCP search and product lookup for real products, with live and synthetic results clearly separated.
- Add a real UCP cart → checkout continuation URL for live Catalog products.
- Build Merchant Insights as a Shopify Admin UI extension.
- Add per-size garment measurements and buyer-submitted photos.
- Validate the idea: shopper decision confidence, and fit-related return rate in controlled experiments.
