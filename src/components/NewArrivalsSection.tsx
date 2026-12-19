import React, { useMemo } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { Product, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';

interface NewArrivalsSectionProps {
  activeCategory: ProductCategory | 'all';
  onChangeCategory: (category: ProductCategory | 'all') => void;
  onQuickView: (product: Product) => void;
}

const FILTER_LABELS: Record<ProductCategory | 'all', string> = {
  all: 'All Apparel',
  'new-arrivals': 'New Arrivals',
  'winter-sale': 'Winter Sale',
  bottoms: 'Bottoms',
  't-shirt': 'T-Shirt',
  coldverse: 'Coldverse',
  tank: 'Tank',
  jewels: 'Jewels 001',
};

const QUICK_FILTERS: Array<ProductCategory | 'all'> = [
  'new-arrivals',
  'all',
  'coldverse',
  'bottoms',
  't-shirt',
  'tank',
  'winter-sale',
];

// Section 4: New Arrivals hairline product grid with live category filter pills.
export function NewArrivalsSection({
  activeCategory,
  onChangeCategory,
  onQuickView,
}: NewArrivalsSectionProps) {
  const displayedProducts = useMemo(() => {
    if (activeCategory === 'new-arrivals') {
      return PRODUCTS.filter((p) => p.isNewArrival);
    }
    if (activeCategory === 'all') {
      return PRODUCTS.filter((p) => !p.isJewelry);
    }
    if (activeCategory === 'winter-sale') {
      return PRODUCTS.filter((p) => (p.discountPercent ?? 0) >= 35 && !p.isJewelry);
    }
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-heading"
      className="scroll-mt-20 border-b border-hairline bg-white"
    >
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 border-b border-hairline px-3 py-3 sm:px-5 sm:py-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2
            id="new-arrivals-heading"
            className="font-display text-sm font-black uppercase tracking-[0.06em] text-black sm:text-base"
          >
            {activeCategory === 'new-arrivals'
              ? 'NEW ARRIVALS'
              : `NEW ARRIVALS / ${FILTER_LABELS[activeCategory].toUpperCase()}`}
          </h2>
          {activeCategory !== 'new-arrivals' && (
            <button
              type="button"
              onClick={() => onChangeCategory('new-arrivals')}
              className="text-xs font-semibold text-muted underline underline-offset-2 hover:text-black"
            >
              Reset filter
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onChangeCategory(activeCategory === 'all' ? 'new-arrivals' : 'all')}
          className="inline-flex min-h-[38px] items-center border border-hairline bg-surface px-4 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:border-black hover:bg-black hover:text-white"
        >
          {activeCategory === 'all' ? 'New Drops Only' : 'View all'}
        </button>
      </div>

      {/* Category filter strip keeps filtering reachable on mobile without leaving the homepage. */}
      <div
        role="tablist"
        aria-label="Filter apparel"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-hairline px-3 py-2 sm:px-5"
      >
        {QUICK_FILTERS.map((filter) => {
          const isActive = activeCategory === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeCategory(filter)}
              className={`min-h-[36px] shrink-0 border px-3 font-display text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                isActive
                  ? 'border-black bg-black text-white'
                  : 'border-hairline bg-white text-muted hover:border-black hover:text-black'
              }`}
            >
              {FILTER_LABELS[filter]}
            </button>
          );
        })}
      </div>

      {displayedProducts.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.06em] text-black">
            No items match this filter yet
          </p>
          <p className="mt-1 text-sm text-muted">
            Switch back to New Arrivals to browse the current drop.
          </p>
          <button
            type="button"
            onClick={() => onChangeCategory('new-arrivals')}
            className="mt-5 inline-flex min-h-[44px] items-center border border-black bg-black px-6 font-display text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-white hover:text-black"
          >
            Show New Arrivals
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 border-l border-hairline md:grid-cols-3 lg:grid-cols-4">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
}
