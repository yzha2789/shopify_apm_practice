import { useState } from 'react';
import { searchCatalog } from '../lib/catalog';
import type { Size } from '../data/products';
import { DressArt } from './DressArt';

const DEFAULT_QUERY = 'Find a stretchy black dress under $150 for a formal dinner.';

export function Discovery({ onSelect }: { onSelect: (id: string) => void }) {
  const [input, setInput] = useState(DEFAULT_QUERY);
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [size, setSize] = useState<Size | 'any'>('any');
  const { results, budget } = searchCatalog(query, size);

  return (
    <div className="screen">
      <h1 className="hero">Discover what fits.<br />Buy with confidence.</h1>
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(input);
        }}
      >
        <textarea rows={2} value={input} onChange={(e) => setInput(e.target.value)} aria-label="What are you shopping for?" />
        <button type="submit" className="btn primary">Search</button>
      </form>
      <div className="chips">
        {budget != null && <span className="chip active">Under ${budget}</span>}
        {(['any', 'XS', 'S', 'M', 'L', 'XL'] as const).map((s) => (
          <button key={s} className={`chip ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>
            {s === 'any' ? 'Any size' : `Size ${s}`}
          </button>
        ))}
      </div>
      <p className="data-note">Demo data mode · 3 fictional products from fictional merchants (not live Shopify Catalog)</p>

      {results.length === 0 && <div className="empty">No products match. Try a higher budget or a different size.</div>}
      <div className="results">
        {results.map((p) => (
          <article key={p.id} className="card product-card" onClick={() => onSelect(p.id)}>
            <DressArt product={p} />
            <div className="card-body">
              <div className="merchant">{p.merchant}</div>
              <h3>{p.title}</h3>
              <div className="price">${p.price} {p.currency}</div>
              <div className="sizes">Sizes: {p.sizes.join(' · ')}</div>
              <p className="why"><strong>Why it matches:</strong> {p.matchReason}</p>
              <button className="btn secondary" onClick={(e) => { e.stopPropagation(); onSelect(p.id); }}>
                View confidence details
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
