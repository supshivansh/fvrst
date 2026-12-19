import React, { useEffect, useRef, useState } from 'react';
import { CAMPAIGN_VIDEO, PRODUCTS } from '../data/catalog';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { BagIcon, PauseIcon, PlayIcon } from './Icons';

interface VideoSectionProps {
  onQuickView: (product: Product) => void;
}

// Section 7: Full-width muted looping campaign video with pause toggle and 6-card product strip.
export function VideoSection({ onQuickView }: VideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const { addToCart } = useCart();

  const stripProducts = PRODUCTS.filter((p) => p.isVideoStrip).slice(0, 6);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section aria-labelledby="campaign-video-heading" className="border-t border-hairline bg-white">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-black sm:aspect-[16/9] lg:max-h-[680px]">
        <video
          ref={videoRef}
          src={CAMPAIGN_VIDEO.src}
          poster={CAMPAIGN_VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          width={1280}
          height={720}
          className="h-full w-full object-cover object-center"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] flex-col items-start justify-end gap-4 px-4 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-10">
          <div className="max-w-2xl">
            <h2
              id="campaign-video-heading"
              className="font-display text-[clamp(1.65rem,4.2vw,3.15rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-white"
            >
              {CAMPAIGN_VIDEO.headline}
            </h2>
            <a
              href="#new-arrivals"
              className="focus-on-dark mt-4 inline-flex min-h-[44px] items-center border border-white bg-white px-7 font-display text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:bg-black hover:text-white"
            >
              Shop The Drop
            </a>
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause campaign video' : 'Play campaign video'}
            className="focus-on-dark inline-flex min-h-[44px] items-center gap-2 border border-white bg-black/75 px-4 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-white hover:text-black"
          >
            {isPlaying ? <PauseIcon className="h-3.5 w-3.5" /> : <PlayIcon className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause Video' : 'Play Video'}</span>
          </button>
        </div>
      </div>

      {/* Horizontal strip of 6 featured cards with regular and sale prices */}
      <div className="border-b border-hairline bg-white">
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-3 py-4 sm:px-5 lg:grid lg:grid-cols-6 lg:gap-0 lg:px-0 lg:py-0">
          {stripProducts.map((product) => (
            <article
              key={product.id}
              className="group flex w-[235px] shrink-0 items-center gap-3 border border-hairline bg-white p-2.5 transition hover:border-black lg:w-auto lg:border-b-0 lg:border-l-0 lg:border-t-0"
            >
              <button
                type="button"
                onClick={() => onQuickView(product)}
                aria-label={`Inspect ${product.name}`}
                className="h-20 w-16 shrink-0 overflow-hidden bg-surface"
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  width={128}
                  height={160}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-display text-[11px] font-bold uppercase tracking-[0.04em] text-ink">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="max-w-full truncate text-left hover:underline"
                  >
                    {product.name}
                  </button>
                </h3>
                <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-xs font-semibold tabular-nums text-sale">
                    {formatINR(product.price)}
                  </span>
                  {product.compareAtPrice ? (
                    <span className="text-[11px] tabular-nums text-muted line-through">
                      {formatINR(product.compareAtPrice)}
                    </span>
                  ) : null}
                </div>
                <button
                  type="button"
                  disabled={product.soldOut}
                  onClick={() => addToCart(product)}
                  className={`mt-2 inline-flex min-h-[32px] items-center gap-1.5 px-2.5 font-display text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                    product.soldOut
                      ? 'bg-surface text-muted'
                      : 'bg-black text-white hover:bg-neutral-800'
                  }`}
                >
                  <BagIcon className="h-3 w-3" />
                  <span>{product.soldOut ? 'Sold out' : 'Add'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
