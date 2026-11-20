import { useState } from 'react';
import type { Product, Size } from '../data/products';
import type { MerchantPolicy } from '../data/merchantPolicies';
import { buildCartRequest, simulateCheckout } from '../lib/ucp';

export function Checkout({ product, size, policy, onClose }: { product: Product; size: Size; policy: MerchantPolicy; onClose: () => void }) {
  const [status, setStatus] = useState<'confirm' | 'loading' | 'done'>('confirm');
  const shipping =
    policy.freeShippingThreshold != null && product.price >= policy.freeShippingThreshold
      ? 'Free (order over threshold)'
      : policy.standardShipping != null
        ? `$${policy.standardShipping.toFixed(2)} standard (free over $${policy.freeShippingThreshold})`
        : 'Not available — shown at merchant checkout';

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="sim-banner">Checkout simulation · no live UCP call, no payment, no order</div>
        {status !== 'done' ? (
          <>
            <h3>Confirm your selection</h3>
            <dl className="facts">
              <dt>Item</dt><dd>{product.title}</dd>
              <dt>Merchant</dt><dd>{product.merchant}</dd>
              <dt>Size</dt><dd>{size}</dd>
              <dt>Current price</dt><dd>${product.price} {product.currency}</dd>
              <dt>Shipping</dt><dd>{shipping}</dd>
              <dt>Tax & delivery date</dt><dd className="na">Determined at merchant checkout</dd>
            </dl>
            <details>
              <summary>UCP cart request (illustrative)</summary>
              <pre>{JSON.stringify(buildCartRequest(product, size), null, 2)}</pre>
            </details>
            <div className="modal-actions">
              <button className="btn secondary" onClick={onClose}>Back</button>
              <button
                className="btn primary"
                disabled={status === 'loading'}
                onClick={async () => {
                  setStatus('loading');
                  await simulateCheckout(product, size);
                  setStatus('done');
                }}
              >
                {status === 'loading' ? 'Creating cart…' : 'Create cart & continue'}
              </button>
            </div>
          </>
        ) : (
          <>
            <h3>✓ Simulated cart created</h3>
            <p>
              In a live build, a UCP cart would be created with {product.merchant} and you would be handed off to the
              merchant’s own checkout to enter shipping and payment. The merchant remains responsible for the transaction.
            </p>
            <p className="na">This product is a synthetic fixture, so there is no real merchant checkout to open.</p>
            <div className="modal-actions"><button className="btn primary" onClick={onClose}>Done</button></div>
          </>
        )}
      </div>
    </div>
  );
}
