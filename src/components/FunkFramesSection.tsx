import React, { useState } from 'react';
import { LOOKBOOK_FRAMES, PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { formatINR } from '../utils/format';

interface FunkFramesSectionProps {
  onQuickView: (product: Product) => void;
}

// Section 8: FUNK FRAMES lookbook gallery pairing editorial frames with linked products.
export function FunkFramesSection({ onQuickView }: FunkFramesSectionProps) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const activeFrame = LOOKBOOK_FRAMES[spotlightIndex];

  const openLinkedProduct = (productId: string) => {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (product) onQuickView(product);
  };

  const activeProduct = PRODUCTS.find((item) => item.id === activeFrame.productId);

  return (
    <section
      id="funk-frames"
      aria-labelledby="funk-frames-heading"
      className="bg-white pt-10 sm:pt-14"
    >
      <div className="mb-4 px-3 text-center sm:mb-6">
        <h2
          id="funk-frames-heading"
          className="font-display text-base font-black uppercase tracking-[0.08em] text-black sm:text-xl"
        >
          FUNK FRAMES
        </h2>
      </div>

      {/* Asymmetric full-bleed lookbook layout: hero frame + masonry editorial grid */}
      <div className="mx-auto max-w-[1600px]">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface md:aspect-[16/9] lg:max-h-[640px]">
          <button
            type="button"
            onClick={() => openLinkedProduct(activeFrame.productId)}
            aria-label={`Shop ${activeFrame.caption} from ${activeFrame.title}`}
            className="group block h-full w-full text-left"
          >
            <img
              src={activeFrame.image}
              alt={activeFrame.alt}
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pb-6 pt-16 sm:px-6"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:left-6 sm:right-6">
              <div>
                <p className="font-display text-lg font-black uppercase tracking-[0.02em] text-white sm:text-2xl">
                  {activeFrame.title}
                </p>
                {activeProduct && (
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-neutral-200">
                    {activeProduct.name} / {formatINR(activeProduct.price)}
                  </p>
                )}
              </div>
              <span className="inline-flex min-h-[42px] items-center border border-white bg-white px-5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-black transition group-hover:bg-black group-hover:text-white">
                Shop Look
              </span>
            </div>
          </button>
        </div>

        {/* Lookbook selector dots */}
        <div
          className="flex items-center justify-center gap-2 py-4"
          role="tablist"
          aria-label="Featured lookbook frame"
        >
          {LOOKBOOK_FRAMES.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              role="tab"
              aria-selected={spotlightIndex === idx}
              aria-label={`Show frame ${idx + 1}: ${frame.title}`}
              onClick={() => setSpotlightIndex(idx)}
              className="flex h-7 w-7 items-center justify-center"
            >
              <span
                className={`block transition-all ${
                  spotlightIndex === idx ? 'h-2 w-5 bg-black' : 'h-1.5 w-1.5 bg-neutral-400'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Secondary masonry-inspired editorial thumbnail grid linking directly to products */}
        <div className="grid grid-cols-2 gap-1.5 px-1.5 pb-6 sm:grid-cols-3 lg:grid-cols-6">
          {LOOKBOOK_FRAMES.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => {
                setSpotlightIndex(idx);
                openLinkedProduct(frame.productId);
              }}
              aria-label={`Open ${frame.caption} product details`}
              className="group relative aspect-[3/4] overflow-hidden bg-surface text-left"
            >
              <img
                src={frame.image}
                alt={frame.alt}
                width={500}
                height={667}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-black/75 px-2.5 py-2 font-display text-[10px] font-bold uppercase tracking-[0.06em] text-white transition group-hover:bg-black">
                {frame.caption}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
