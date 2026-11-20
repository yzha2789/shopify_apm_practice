import { useState } from 'react';
import { getProduct } from '../data/products';
import { seededConcernEvents, insightConcernLabels, type InsightConcern } from '../data/shopperConcerns';
import { useStore } from '../lib/store';
import { DressArt } from './DressArt';

const PRODUCT_ID = 'demo-dress-001';
const ORDER: InsightConcern[] = ['fit_stretch', 'fabric_quality', 'returns_delivery'];

export function MerchantInsights({ onViewShopper }: { onViewShopper: () => void }) {
  const product = getProduct(PRODUCT_ID)!;
  const { merchantUpdates, saveMerchantUpdate, demoEvents, resetDemo } = useStore();
  const current = merchantUpdates[PRODUCT_ID];
  const [form, setForm] = useState({
    garmentWaist: current?.garmentWaist ?? '',
    garmentLength: current?.garmentLength ?? '',
    stretchDescription: current?.stretchDescription ?? '',
  });
  const [saved, setSaved] = useState(false);

  const seeded = seededConcernEvents.filter((e) => e.productId === PRODUCT_ID);
  const counts = ORDER.map((c) => ({ c, n: seeded.filter((e) => e.concern === c).length }));
  const total = seeded.length;
  const top = [...counts].sort((a, b) => b.n - a.n)[0];
  const demo = demoEvents.filter((e) => e.productId === PRODUCT_ID);

  return (
    <div className="admin">
      <div className="admin-crumb">Products › {product.title} › <strong>Confidence Insights</strong> <span className="badge unknown-badge">Prototype · synthetic data</span></div>
      <div className="admin-grid">
        <div className="admin-col">
          <section className="card admin-product">
            <div className="admin-thumb"><DressArt product={product} /></div>
            <div>
              <h2>{product.title}</h2>
              <div className="merchant">{product.merchant} · ${product.price} {product.currency} · {product.sizes.join(', ')}</div>
              <div className="sub">ID {product.id}</div>
            </div>
          </section>

          <section className="card">
            <h3>What shoppers want to verify</h3>
            <p className="sub">Share of recorded shopper concern interactions (n = {total} seeded synthetic events, one per session &amp; concern).</p>
            {counts.map(({ c, n }) => {
              const pct = Math.round((n / total) * 100);
              return (
                <div key={c} className="bar-row">
                  <div className="bar-label"><span>{insightConcernLabels[c]}</span><span>{pct}% <span className="sub">({n})</span></span></div>
                  <div className="bar"><div className={`bar-fill ${c === top.c ? 'top' : ''}`} style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
            <p className="sub demo-events">
              + {demo.length} new demo interaction{demo.length === 1 ? '' : 's'} recorded from this browser
              {demo.length > 0 && ` (${ORDER.map((c) => `${insightConcernLabels[c]}: ${demo.filter((e) => e.concern === c).length}`).join(', ')})`}
              — shown separately, not included above.
            </p>
            <p className="sub">Not a measure of cart abandonment or lost sales.</p>
          </section>
        </div>

        <div className="admin-col">
          <section className="card suggestion">
            <div className="badge merchant-badge">Suggested action</div>
            <h3>Add actual garment measurements</h3>
            <p>
              {insightConcernLabels[top.c]} is the most frequently selected concern for this product. Providing precise garment
              measurements could help shoppers evaluate fit. Currently, only a body-measurement size guide is listed.
            </p>
          </section>

          <section className="card">
            <h3>Product information</h3>
            <form
              className="admin-form"
              onSubmit={(e) => {
                e.preventDefault();
                saveMerchantUpdate(PRODUCT_ID, form);
                setSaved(true);
              }}
            >
              <label>Garment waist (size M, flat × 2)
                <input placeholder="e.g. 27 in / 69 cm, unstretched" value={form.garmentWaist} onChange={(e) => { setForm({ ...form, garmentWaist: e.target.value }); setSaved(false); }} />
              </label>
              <label>Garment length (shoulder to hem)
                <input placeholder="e.g. 44 in / 112 cm" value={form.garmentLength} onChange={(e) => { setForm({ ...form, garmentLength: e.target.value }); setSaved(false); }} />
              </label>
              <label>Stretch description
                <textarea rows={2} placeholder="e.g. Stretches ~1.5 in at the waist; snug fit — consider sizing up if between sizes" value={form.stretchDescription} onChange={(e) => { setForm({ ...form, stretchDescription: e.target.value }); setSaved(false); }} />
              </label>
              <div className="modal-actions">
                <button type="submit" className="btn primary">Save Product Information</button>
              </div>
              {saved && (
                <div className="success">
                  ✓ Saved. Shoppers now see this under Confidence Hub → Fit &amp; Size.{' '}
                  <button type="button" className="link" onClick={onViewShopper}>View as shopper →</button>
                </div>
              )}
              {current?.updatedAt && <div className="sub">Last updated {new Date(current.updatedAt).toLocaleString()}</div>}
            </form>
          </section>
          <button className="link reset" onClick={() => { resetDemo(); setForm({ garmentWaist: '', garmentLength: '', stretchDescription: '' }); setSaved(false); }}>
            Reset demo data
          </button>
        </div>
      </div>
    </div>
  );
}
