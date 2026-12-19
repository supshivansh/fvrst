import React from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { BagIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  compact?: boolean;
}

// Reusable editorial product card matching the sharp 0px corners and black badges in the reference.
export function ProductCard({ product, onQuickView, compact = false }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex h-full flex-col border-b border-r border-hairline bg-white">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="block h-full w-full text-left"
        >
          <img
            src={product.image}
            alt={product.alt}
            width={600}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105"
          />
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            width={600}
            height={800}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        </button>

        {/* Top-left discount badge */}
        {product.discountPercent ? (
          <span className="pointer-events-none absolute left-2 top-2 bg-black px-2 py-1 font-display text-[10px] font-bold uppercase tracking-[0.06em] text-white">
            -{product.discountPercent}%
          </span>
        ) : null}

        {/* Top-right Sold out badge */}
        {product.soldOut ? (
          <span className="pointer-events-none absolute right-2 top-2 bg-black px-2 py-1 font-display text-[10px] font-bold uppercase tracking-[0.06em] text-white">
            SOLD OUT
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[11px] font-bold uppercase tracking-[0.04em] text-ink sm:text-xs">
              <button
                type="button"
                onClick={() => onQuickView(product)}
                className="max-w-full truncate text-left hover:underline"
              >
                {product.name}
              </button>
            </h3>
            <div className="mt-1 flex flex-wrap items-baseline gap-2">
              <span
                className={`text-xs font-semibold tabular-nums ${
                  product.compareAtPrice ? 'text-sale' : 'text-ink'
                }`}
              >
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice ? (
                <span className="text-[11px] tabular-nums text-muted line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            disabled={product.soldOut}
            onClick={() => addToCart(product)}
            aria-label={
              product.soldOut
                ? `${product.name} is sold out`
                : `Quick add ${product.name} to cart`
            }
            className={`flex h-10 w-10 shrink-0 items-center justify-center border transition ${
              product.soldOut
                ? 'border-hairline bg-surface text-muted'
                : 'border-hairline bg-white text-black hover:border-black hover:bg-black hover:text-white active:scale-95'
            }`}
          >
            <BagIcon className="h-4 w-4" />
          </button>
        </div>

        {!compact && (
          <button
            type="button"
            disabled={product.soldOut}
            onClick={() => onQuickView(product)}
            className={`min-h-[44px] w-full border font-display text-[11px] font-bold uppercase tracking-[0.1em] transition ${
              product.soldOut
                ? 'border-hairline bg-surface text-muted'
                : 'border-black bg-white text-black hover:bg-black hover:text-white active:scale-[0.99]'
            }`}
          >
            {product.soldOut ? 'SOLD OUT' : 'SHOP NOW'}
          </button>
        )}
      </div>
    </article>
  );
}
