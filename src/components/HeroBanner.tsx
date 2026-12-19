import React from 'react';
import { HERO_MEDIA } from '../data/catalog';

// Section 3: Full-width hero banner with separate desktop and mobile images and eager LCP loading.
export function HeroBanner() {
  return (
    <section
      id="top"
      aria-label="Featured Winter Drop"
      className="relative w-full overflow-hidden bg-black"
    >
      <div className="relative aspect-[3/4] w-full md:aspect-[16/9] lg:max-h-[760px]">
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={HERO_MEDIA.desktopImage} />
          <img
            src={HERO_MEDIA.mobileImage}
            alt={HERO_MEDIA.alt}
            width={1800}
            height={1012}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </picture>

        {/* Solid dark scrim over the bottom edge keeps overlaid headline and CTA above WCAG AA contrast. */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] flex-col items-center justify-end px-4 pb-10 text-center sm:pb-14">
          <h1 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-white">
            WEAR YOUR VIBE
          </h1>
          <p className="mt-2.5 max-w-md text-xs font-medium uppercase tracking-[0.14em] text-neutral-200 sm:text-sm">
            Winter Drop &amp; Archive Streetwear
          </p>
          <a
            href="#new-arrivals"
            className="focus-on-dark mt-6 inline-flex min-h-[46px] items-center justify-center border border-white bg-white px-9 font-display text-xs font-bold uppercase tracking-[0.14em] text-black transition duration-200 hover:bg-black hover:text-white active:scale-[0.98]"
          >
            SHOP NOW
          </a>
        </div>
      </div>
    </section>
  );
}
