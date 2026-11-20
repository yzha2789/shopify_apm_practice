import { useEffect, useState } from 'react';
import { getProduct, type Size } from '../data/products';
import { insightDefs, reviewsFor, type Concern, type Review } from '../data/reviews';
import { merchantPolicies, type MerchantPolicy } from '../data/merchantPolicies';
import type { InsightConcern } from '../data/shopperConcerns';
import type { MerchantUpdate } from '../data/merchantUpdates';
import { useStore } from '../lib/store';
import { DressArt } from './DressArt';
import { Checkout } from './Checkout';

const TABS: { id: Concern; label: string; noun: string }[] = [
  { id: 'fit', label: 'Fit & Size', noun: 'fit-related' },
  { id: 'appearance', label: 'Looks Like Photos', noun: 'appearance' },
  { id: 'material', label: 'Material Quality', noun: 'material' },
  { id: 'purchase', label: 'Purchase Assurance', noun: 'purchase-experience' },
];
// Tabs that map onto the three Merchant Insights categories.
const TAB_TO_INSIGHT: Partial<Record<Concern, InsightConcern>> = {
  fit: 'fit_stretch',
  material: 'fabric_quality',
  purchase: 'returns_delivery',
};
const NA = <span className="na">Not available</span>;
const SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL'];

export function ConfidenceHub({ productId, onBack }: { productId: string; onBack: () => void }) {
  const product = getProduct(productId)!;
  const policy = merchantPolicies[product.merchantId];
  const { merchantUpdates, recordConcern } = useStore();
  const update = merchantUpdates[productId];
  const allReviews = reviewsFor(productId);

  const [tab, setTab] = useState<Concern>('fit');
  const [size, setSize] = useState<Size>(product.sizes.includes('M') ? 'M' : product.sizes[0]);
  const [openInsight, setOpenInsight] = useState<string | null>(null);
  const [concernFilter, setConcernFilter] = useState<Concern | 'all'>('fit');
  const [sizeFilter, setSizeFilter] = useState<Size | 'all'>('all');
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    const ic = TAB_TO_INSIGHT[tab];
    if (ic) recordConcern(productId, ic);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, productId]);

  const selectTab = (t: Concern) => {
    setTab(t);
    setOpenInsight(null);
    setConcernFilter(t);
  };

  const avg = allReviews.length ? allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length : null;
  const concernReviews = allReviews.filter((r) => r.concernTags.includes(tab));
  const tabMeta = TABS.find((t) => t.id === tab)!;
  const filtered = allReviews.filter(
    (r) => (concernFilter === 'all' || r.concernTags.includes(concernFilter)) && (sizeFilter === 'all' || r.purchasedSize === sizeFilter),
  );

  return (
    <div className="screen hub">
      <button className="link back" onClick={onBack}>← Back to results</button>

      <header className="hub-header card">
        <div className="hub-art"><DressArt product={product} /></div>
        <div>
          <div className="merchant">{product.merchant}</div>
          <h2>{product.title}</h2>
          <div className="price">${product.price} {product.currency}</div>
          <div className="rating">
            {avg != null ? <>★ {avg.toFixed(1)} · {allReviews.length} sample reviews</> : <span className="na">No reviews in demo data</span>}
          </div>
          <label className="size-select">
            Size
            <select value={size} onChange={(e) => setSize(e.target.value as Size)}>
              {product.sizes.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
      </header>

      <h3 className="ask">What do you want to verify?</h3>
      <nav className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => selectTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>

      <section className="card evidence merchant-ev">
        <div className="ev-head"><span className="badge merchant-badge">Merchant-provided</span><h4>What the merchant says</h4></div>
        <MerchantEvidence tab={tab} policy={policy} update={update} product={product} />
      </section>

      <section className="card evidence buyer-ev">
        <div className="ev-head"><span className="badge buyer-badge">Buyer feedback · sample</span><h4>What buyers say</h4></div>
        <p className="provenance">Sample reviews — simulated order-linked feedback. Not real customers.</p>
        {allReviews.length === 0 ? (
          <div className="empty">No buyer feedback is available for this product in the demo dataset.</div>
        ) : (
          <>
            <div className="insights">
              {insightDefs[tab].map((d) => {
                const n = concernReviews.filter((r) => r.insightTags.includes(d.tag)).length;
                const open = openInsight === d.tag;
                return (
                  <div key={d.tag}>
                    <button className={`insight ${open ? 'open' : ''}`} onClick={() => setOpenInsight(open ? null : d.tag)} disabled={n === 0}>
                      <strong>{d.label}</strong>
                      <span>{n} of {concernReviews.length} {tabMeta.noun} reviews</span>
                      <span className="chev">{open ? '▴' : '▾'}</span>
                    </button>
                    {open && (
                      <div className="drilldown">
                        {concernReviews.filter((r) => r.insightTags.includes(d.tag)).map((r) => <ReviewCard key={r.reviewId} r={r} />)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="filters">
              <label>Concern
                <select value={concernFilter} onChange={(e) => setConcernFilter(e.target.value as Concern | 'all')}>
                  <option value="all">All</option>
                  {TABS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
              </label>
              <label>Purchased size
                <select value={sizeFilter} onChange={(e) => setSizeFilter(e.target.value as Size | 'all')}>
                  <option value="all">All</option>
                  {SIZES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            <div className="count">{filtered.length} of {allReviews.length} reviews shown</div>
            {filtered.length === 0 ? (
              <div className="empty">No sample reviews match these filters{sizeFilter !== 'all' ? ` — no feedback from size ${sizeFilter} buyers yet` : ''}.</div>
            ) : (
              <div className="review-list">{filtered.map((r) => <ReviewCard key={r.reviewId} r={r} />)}</div>
            )}
          </>
        )}
      </section>

      <section className="card evidence uncertain-ev">
        <div className="ev-head"><span className="badge unknown-badge">Unknown</span><h4>What remains uncertain</h4></div>
        <ul>
          {uncertainties(tab, policy, update, allReviews, size).map((u) => <li key={u}>{u}</li>)}
        </ul>
      </section>

      <div className="assurance-strip">
        <span>↩ Returns: {policy.returnWindowDays ? `${policy.returnWindowDays} days` : 'Not available'}</span>
        <span>🚚 {policy.freeShippingThreshold ? `Free over $${policy.freeShippingThreshold}` : 'Shipping: Not available'}</span>
        <span>🏷 {policy.priceAdjustment ? 'Price adjustment (example)' : 'Price protection: Not available'}</span>
      </div>

      <div className="cta-bar">
        <div><strong>${product.price}</strong> · Size {size}</div>
        <button className="btn primary" onClick={() => setCheckoutOpen(true)}>Continue to Checkout</button>
      </div>

      {checkoutOpen && <Checkout product={product} size={size} policy={policy} onClose={() => setCheckoutOpen(false)} />}
    </div>
  );
}

function MerchantEvidence({ tab, policy, update, product }: { tab: Concern; policy: MerchantPolicy; update?: MerchantUpdate; product: NonNullable<ReturnType<typeof getProduct>> }) {
  if (tab === 'fit') {
    const hasUpdate = update && (update.garmentWaist || update.garmentLength || update.stretchDescription);
    return (
      <>
        <dl className="facts">
          <dt>Stretch</dt><dd>{product.stretch} ({product.material})</dd>
        </dl>
        {hasUpdate ? (
          <div className="updated">
            <div className="updated-tag">✓ Garment measurements added by merchant · {new Date(update!.updatedAt!).toLocaleString()}</div>
            <dl className="facts">
              <dt>Garment waist</dt><dd>{update!.garmentWaist || NA}</dd>
              <dt>Garment length</dt><dd>{update!.garmentLength || NA}</dd>
              <dt>Stretch detail</dt><dd>{update!.stretchDescription || NA}</dd>
            </dl>
          </div>
        ) : (
          <dl className="facts"><dt>Garment measurements</dt><dd>{NA}</dd></dl>
        )}
        {policy.sizeGuide ? (
          <>
            <div className="sub">Body measurement guide (not garment measurements)</div>
            <table className="size-table">
              <thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th></tr></thead>
              <tbody>{policy.sizeGuide.map((r) => <tr key={r.size}><td>{r.size}</td><td>{r.bust}</td><td>{r.waist}</td><td>{r.hip}</td></tr>)}</tbody>
            </table>
          </>
        ) : <dl className="facts"><dt>Size guide</dt><dd>{NA}</dd></dl>}
      </>
    );
  }
  if (tab === 'appearance') {
    return (
      <>
        <div className="photo-row">
          {policy.merchantPhotos.map((ph) => <div key={ph} className="photo"><DressArt product={product} label={ph} /></div>)}
        </div>
        <dl className="facts"><dt>Description</dt><dd>{product.description}</dd><dt>Finish / sheen</dt><dd>{NA}</dd></dl>
      </>
    );
  }
  if (tab === 'material') {
    return (
      <dl className="facts">
        <dt>Composition</dt><dd>{product.material}</dd>
        <dt>Stretch</dt><dd>{product.stretch}</dd>
        <dt>Care</dt><dd>{policy.care ?? NA}</dd>
        <dt>Construction</dt><dd>{policy.construction ?? NA}</dd>
      </dl>
    );
  }
  return (
    <dl className="facts">
      <dt>Return window</dt><dd>{policy.returnWindowDays ? `${policy.returnWindowDays} days` : NA}</dd>
      <dt>Return shipping</dt><dd>{policy.returnShipping ?? NA}</dd>
      <dt>Shipping</dt>
      <dd>
        {policy.freeShippingThreshold ? `Free domestic shipping over $${policy.freeShippingThreshold}` : NA}
        {policy.standardShipping != null && `; $${policy.standardShipping.toFixed(2)} standard below threshold`}
      </dd>
      <dt>Delivery date</dt><dd>{policy.deliveryEstimate ?? <span className="na">Not available until destination is known</span>}</dd>
      <dt>Price protection</dt><dd>{policy.priceAdjustment ?? NA}</dd>
    </dl>
  );
}

function uncertainties(tab: Concern, policy: MerchantPolicy, update: MerchantUpdate | undefined, reviews: Review[], size: Size): string[] {
  const out: string[] = [];
  if (reviews.length === 0) out.push('No buyer feedback is available for this product in the demo dataset.');
  if (tab === 'fit') {
    if (!update?.garmentWaist) out.push('Garment waist measurements are not provided.');
    if (!update?.garmentLength) out.push('Garment length is not provided.');
    const n = reviews.filter((r) => r.purchasedSize === size && r.concernTags.includes('fit')).length;
    if (reviews.length && n < 2) out.push(`Not enough buyer feedback for size ${size} (${n} fit review${n === 1 ? '' : 's'}).`);
  }
  if (tab === 'appearance') {
    if (!reviews.some((r) => r.imageRef)) out.push('No buyer-submitted photos are available; real-light appearance relies on written feedback.');
    out.push('Merchant photos are studio-lit; fabric sheen is not described by the merchant.');
  }
  if (tab === 'material') out.push('Fabric weight and opacity are not provided.');
  if (tab === 'purchase') {
    if (!policy.deliveryEstimate) out.push('Current delivery date cannot be verified until a destination is known.');
    out.push('Final tax is calculated at the merchant’s checkout.');
  }
  return out.length ? out : ['No major gaps identified for this concern.'];
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <div className="review">
      <div className="review-top">
        <span className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
        <span className="meta">Size {r.purchasedSize}{r.reviewerHeight ? ` · ${r.reviewerHeight}` : ''} · {r.reviewDate}</span>
      </div>
      <p>{r.reviewText}</p>
      <div className="prov">
        Sample review — simulated order-linked feedback
        {r.incentiveDisclosureStatus === 'free_product_disclosed' && <span className="incent"> · Reviewer disclosed free product</span>}
      </div>
    </div>
  );
}
