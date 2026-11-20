import { useState } from 'react';
import { StoreProvider } from './lib/store';
import { Discovery } from './components/Discovery';
import { ConfidenceHub } from './components/ConfidenceHub';
import { MerchantInsights } from './components/MerchantInsights';

type Role = 'shopper' | 'merchant';

export default function App() {
  const [role, setRole] = useState<Role>('shopper');
  const [productId, setProductId] = useState<string | null>(null);

  return (
    <StoreProvider>
      <div className={`app role-${role}`}>
        <header className="topbar">
          <div className="brand"><span className="logo">◎</span> Confidence Loop</div>
          <div className="role-switch" role="group" aria-label="Prototype role switch">
            <button className={role === 'shopper' ? 'active' : ''} onClick={() => setRole('shopper')}>Shopper</button>
            <button className={role === 'merchant' ? 'active' : ''} onClick={() => setRole('merchant')}>Merchant Preview</button>
          </div>
        </header>
        {role === 'merchant' && (
          <div className="proto-note">Prototype-only switch. In production, merchant insights would live in Shopify Admin behind authentication.</div>
        )}
        <main>
          {role === 'shopper' ? (
            productId ? (
              <ConfidenceHub key={productId} productId={productId} onBack={() => setProductId(null)} />
            ) : (
              <Discovery onSelect={(id) => { setProductId(id); window.scrollTo(0, 0); }} />
            )
          ) : (
            <MerchantInsights onViewShopper={() => { setProductId('demo-dress-001'); setRole('shopper'); window.scrollTo(0, 0); }} />
          )}
        </main>
      </div>
    </StoreProvider>
  );
}
