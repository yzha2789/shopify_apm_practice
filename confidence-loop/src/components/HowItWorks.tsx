// "How it works" modal — explains where Shopify Catalog and UCP fit, and what is live vs simulated.
import { LIVE_CATALOG_ENABLED } from '../lib/catalog';
import { LIVE_UCP_ENABLED } from '../lib/ucp';

export type Stage = 'discover' | 'hub' | 'merchant';

const status = (live: boolean) =>
  live ? <span className="badge merchant-badge">Live</span> : <span className="badge unknown-badge">Simulated in prototype</span>;

export function HowItWorks({ current, onClose }: { current: Stage; onClose: () => void }) {
  const here = (s: Stage) => (current === s ? <span className="here">● You are here</span> : null);
  return (
    <div className="modal-bg center" onClick={onClose}>
      <div className="modal how" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="How it works">
        <div className="how-head">
          <h3>How it works</h3>
          <button className="link" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <p className="sub how-lead">
          Shopify provides <strong>discovery</strong> (Catalog) and <strong>purchase</strong> (UCP). Confidence Loop is the layer
          in between: it helps shoppers decide, and tells merchants what shoppers are unsure about.
        </p>

        <div className="flow">
          <div className="node shopify">
            <div className="node-top"><span className="node-kicker">Shopify</span>{status(LIVE_CATALOG_ENABLED)}</div>
            <h4>1 · Catalog — find products</h4>
            <p>Searches products across Shopify merchants: title, price, images, merchant, variants (sizes).</p>
            <p className="node-code">Prototype: <code>src/lib/catalog.ts</code> searches 3 synthetic fixtures</p>
            {here('discover')}
          </div>
          <div className="arrow">↓ product + variant IDs</div>

          <div className="node ours">
            <div className="node-top"><span className="node-kicker">Confidence Loop (our product)</span><span className="badge buyer-badge">Our value</span></div>
            <h4>2 · Confidence Hub — decide</h4>
            <p>Organizes merchant facts, buyer feedback and unknowns by shopper concern (fit, photos, material, purchase terms).</p>
            <p className="node-code">Reviews & concern data: our own source — Catalog doesn't provide detailed reviews</p>
            {here('hub')}
            <div className="loop">
              <span>⟲ concern signals</span>
              <span>better product info ⟳</span>
            </div>
            <h4>Merchant Insights — improve</h4>
            <p>Shows merchants which concerns shoppers check most, and lets them fill the information gap.</p>
            {here('merchant')}
          </div>
          <div className="arrow">↓ selected variant</div>

          <div className="node shopify">
            <div className="node-top"><span className="node-kicker">Shopify</span>{status(LIVE_UCP_ENABLED)}</div>
            <h4>3 · UCP — buy</h4>
            <p>Creates a cart with the merchant and returns a checkout link. Payment happens on the merchant's checkout.</p>
            <p className="node-code">Prototype: <code>src/lib/ucp.ts</code> simulates the cart — no order, no payment</p>
          </div>
        </div>

        <h4 className="how-sub">Real vs. simulated in this prototype</h4>
        <table className="size-table">
          <tbody>
            <tr><td>Products & merchants</td><td>Synthetic fixtures</td></tr>
            <tr><td>Buyer reviews (15)</td><td>Synthetic, labeled on every review</td></tr>
            <tr><td>Concern analytics (20 events)</td><td>Synthetic seed + your clicks in this browser</td></tr>
            <tr><td>Merchant edits → shopper view</td><td>Working (saved in this browser)</td></tr>
            <tr><td>Checkout</td><td>Simulation</td></tr>
          </tbody>
        </table>
        <p className="sub">To go live, only the two adapter files change; the screens stay the same. A live checkout must only use live Catalog products, never a synthetic one.</p>
      </div>
    </div>
  );
}
