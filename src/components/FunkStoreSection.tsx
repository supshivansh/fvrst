import React, { useRef, useState } from 'react';
import { CATEGORY_TILES } from '../data/catalog';
import type { ProductCategory } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface FunkStoreSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
}

// Section 5: FUNK STORE horizontal editorial category tiles with pagination controls.
export function FunkStoreSection({ onSelectCategory }: FunkStoreSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollByCards = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 280);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    const nextDot = Math.min(2, Math.max(0, Math.round(ratio * 2)));
    setActiveDot(nextDot);
  };

  const jumpToDot = (dotIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (maxScroll * dotIndex) / 2, behavior: 'smooth' });
    setActiveDot(dotIndex);
  };

  const handleTileClick = (category: ProductCategory, href: string) => {
    if (category !== 'jewels') {
      onSelectCategory(category);
    }
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="funk-store"
      aria-labelledby="funk-store-heading"
      className="bg-white py-8 sm:py-10"
    >
      <div className="mx-auto mb-3 flex max-w-[1600px] items-center justify-between px-3 sm:px-5">
        <h2
          id="funk-store-heading"
          className="font-display text-sm font-black uppercase tracking-[0.06em] text-black sm:text-base"
        >
          FUNK STORE
        </h2>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Scroll categories left"
            className="flex h-10 w-10 items-center justify-center border border-hairline bg-white text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Scroll categories right"
            className="flex h-10 w-10 items-center justify-center border border-hairline bg-white text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 sm:px-5"
      >
        {CATEGORY_TILES.map((tile) => (
          <article
            key={tile.id}
            className="group w-[78vw] shrink-0 snap-start border border-hairline bg-white sm:w-[44vw] lg:w-[31.5vw]"
          >
            <button
              type="button"
              onClick={() => handleTileClick(tile.category, tile.href)}
              className="block w-full text-left"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  width={720}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {tile.id === 'tile-winter-sale' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 px-4 text-center">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                      FUNKVIBES
                    </span>
                    <span className="mt-1 font-display text-3xl font-black uppercase leading-none text-white sm:text-4xl">
                      WINTER SALE
                    </span>
                    <span className="mt-2 bg-sale px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
                      UP TO 50% OFF
                    </span>
                  </div>
                )}
              </div>

              <div className="flex min-h-[54px] items-center justify-between gap-2 border-t border-hairline bg-white px-3 py-2">
                <span className="font-display text-xs font-bold uppercase tracking-[0.08em] text-black">
                  {tile.label}
                </span>
                <span className="inline-flex min-h-[34px] items-center border border-black px-3 font-display text-[10px] font-bold uppercase tracking-[0.1em] text-black transition group-hover:bg-black group-hover:text-white">
                  SHOP NOW
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Pagination indicator dots */}
      <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Category pages">
        {[0, 1, 2].map((dot) => (
          <button
            key={dot}
            type="button"
            role="tab"
            aria-selected={activeDot === dot}
            aria-label={`Jump to category group ${dot + 1}`}
            onClick={() => jumpToDot(dot)}
            className="flex h-7 w-7 items-center justify-center"
          >
            <span
              className={`block transition-all ${
                activeDot === dot ? 'h-2 w-5 bg-black' : 'h-1.5 w-1.5 bg-neutral-400'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
