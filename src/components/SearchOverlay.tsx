import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { CloseIcon, SearchIcon } from './Icons';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

// Live product search overlay supporting keyboard Escape and empty/no-result states.
export function SearchOverlay({ isOpen, onClose, onSelectProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-overlay-title"
    >
      <div className="w-full border-b border-hairline bg-white shadow-2xl">
        <div className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-3 border-b-2 border-black pb-2">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <SearchIcon className="h-5 w-5 shrink-0 text-black" />
              <label htmlFor="store-search-input" className="sr-only">
                Search products
              </label>
              <input
                ref={inputRef}
                id="store-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jackets, hoodies, denim, pendants..."
                className="w-full bg-transparent text-base text-black placeholder:text-muted focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-10 w-10 shrink-0 items-center justify-center text-black transition hover:bg-surface"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4">
            <h2
              id="search-overlay-title"
              className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-muted"
            >
              {query.trim()
                ? `${results.length} result${results.length === 1 ? '' : 's'} for "${query.trim()}"`
                : 'Popular drops'}
            </h2>

            {results.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-display text-sm font-bold uppercase text-black">
                  No products found
                </p>
                <p className="mt-1 text-sm text-muted">
                  Try searching for Jacket, Hoodie, Denim, Pendant, or Crown.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-4 inline-flex min-h-[42px] items-center border border-black px-5 font-display text-xs font-bold uppercase tracking-[0.08em] text-black transition hover:bg-black hover:text-white"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <ul className="mt-3 grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto pb-2 sm:grid-cols-3 md:grid-cols-6">
                {results.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="group block w-full border border-hairline text-left transition hover:border-black"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
                        <img
                          src={product.image}
                          alt={product.alt}
                          width={300}
                          height={400}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {product.soldOut && (
                          <span className="absolute right-1.5 top-1.5 bg-black px-1.5 py-0.5 font-display text-[9px] font-bold uppercase text-white">
                            Sold out
                          </span>
                        )}
                      </div>
                      <div className="p-2">
                        <p className="truncate font-display text-[11px] font-bold uppercase text-ink">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold tabular-nums text-sale">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Close search overlay"
        onClick={onClose}
        className="flex-1"
      />
    </div>
  );
}
