import type { Product } from '../data/products';

// Simple vector illustration used instead of photos (synthetic products have no real imagery).
export function DressArt({ product, label }: { product: Product; label?: string }) {
  const { color, accent, style } = product.art;
  return (
    <div className="dress-art" role="img" aria-label={`Illustration of ${product.title}${label ? ` — ${label}` : ''}`}>
      <svg viewBox="0 0 120 160" width="100%" height="100%">
        <rect width="120" height="160" fill="#efeae2" />
        {style === 'longsleeve' && (
          <>
            <path d="M42 28 L22 80 L30 82 L46 44 Z" fill={accent} />
            <path d="M78 28 L98 80 L90 82 L74 44 Z" fill={accent} />
          </>
        )}
        <path
          d={
            style === 'cowl'
              ? 'M44 24 Q60 40 76 24 L82 60 Q74 72 80 120 L40 120 Q46 72 38 60 Z'
              : 'M46 22 Q60 30 74 22 L80 58 Q72 70 82 140 L38 140 Q48 70 40 58 Z'
          }
          fill={color}
        />
        {style === 'cowl' && <path d="M46 28 Q60 46 74 28" stroke={accent} strokeWidth="3" fill="none" />}
        <path d="M44 58 Q60 64 76 58" stroke={accent} strokeWidth="2" fill="none" />
      </svg>
      {label && <span className="art-label">{label}</span>}
    </div>
  );
}
