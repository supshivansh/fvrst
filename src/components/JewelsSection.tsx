import React, { useRef } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { ProductCard } from './ProductCard';

interface JewelsSectionProps {
  onQuickView: (product: Product) => void;
}

// Section 6: JEWELS 001 accessories slider using the same sharp editorial product card.
export function JewelsSection({ onQuickView }: JewelsSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const jewels = PRODUCTS.filter((product) => product.isJewelry);

  const scroll = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(el.clientWidth * 0.65, 260), behavior: 'smooth' });
  };

  return (
    <section
      id="jewels-001"
      aria-labelledby="jewels-heading"
      className="scroll-mt-20 border-t border-hairline bg-white"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between border-b border-hairline px-3 py-3 sm:px-5 sm:py-4">
        <h2
          id="jewels-heading"
          className="font-display text-sm font-black uppercase tracking-[0.06em] text-black sm:text-base"
        >
          JEWELS 001
        </h2>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous jewelry items"
            className="flex h-10 w-10 items-center justify-center border border-hairline bg-white text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next jewelry items"
            className="flex h-10 w-10 items-center justify-center border border-hairline bg-white text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
          <a
            href="#jewels-001"
            onClick={(e) => {
              e.preventDefault();
              scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
            }}
            className="hidden min-h-[40px] items-center border border-hairline bg-surface px-4 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:border-black hover:bg-black hover:text-white sm:inline-flex"
          >
            View all
          </a>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto border-l border-hairline"
      >
        {jewels.map((product) => (
          <div
            key={product.id}
            className="w-[64vw] shrink-0 snap-start sm:w-[40vw] md:w-[30vw] lg:w-[22.5vw]"
          >
            <ProductCard product={product} onQuickView={onQuickView} />
          </div>
        ))}
      </div>
    </section>
  );
}
