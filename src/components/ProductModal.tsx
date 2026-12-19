import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { CloseIcon } from './Icons';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

// Product quick-view dialog allowing size selection before adding to cart.
export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] ?? 'ONE SIZE');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <button
        type="button"
        aria-label="Close product dialog"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-black/60"
      />

      <div className="relative z-10 grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-black bg-white shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-2 top-2 z-20 flex h-10 w-10 items-center justify-center border border-hairline bg-white text-black transition hover:border-black hover:bg-black hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="relative aspect-[3/4] w-full bg-surface md:aspect-auto md:min-h-[460px]">
          <img
            src={product.image}
            alt={product.alt}
            width={600}
            height={800}
            className="h-full w-full object-cover"
          />
          {product.discountPercent ? (
            <span className="absolute left-3 top-3 bg-black px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-white">
              -{product.discountPercent}%
            </span>
          ) : null}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7">
          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
              FUNKVIBES / {product.category.replace('-', ' ')}
            </p>
            <h2
              id="quick-view-title"
              className="mt-1.5 font-display text-xl font-black uppercase leading-tight tracking-[-0.02em] text-black sm:text-2xl"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-display text-lg font-black tabular-nums text-sale">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice ? (
                <span className="text-sm tabular-nums text-muted line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              ) : null}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-700">
              {product.description}
            </p>

            <fieldset className="mt-6">
              <legend className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-black">
                Select Size
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-h-[42px] min-w-[52px] border px-3 font-display text-xs font-bold uppercase transition ${
                        active
                          ? 'border-black bg-black text-white'
                          : 'border-hairline bg-white text-black hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="mt-8 space-y-2.5">
            <button
              type="button"
              disabled={product.soldOut}
              onClick={() => {
                addToCart(product, selectedSize);
                onClose();
              }}
              className={`min-h-[48px] w-full border font-display text-xs font-bold uppercase tracking-[0.12em] transition ${
                product.soldOut
                  ? 'border-hairline bg-surface text-muted'
                  : 'border-black bg-black text-white hover:bg-neutral-800'
              }`}
            >
              {product.soldOut ? 'Sold out' : `Add to Cart · ${formatINR(product.price)}`}
            </button>
            <p className="text-center text-xs text-muted">
              Extra 10% savings apply on prepaid orders. Worldwide shipping available.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
