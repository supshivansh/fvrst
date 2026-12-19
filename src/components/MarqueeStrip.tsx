import React, { useState } from 'react';
import { PauseIcon, PlayIcon } from './Icons';

const REPEATED_ITEMS = Array.from({ length: 12 }, (_, idx) => idx);

// Section 9: Full-width continuously scrolling SHIPPING WORLDWIDE ticker with pause control.
export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative flex h-10 items-center overflow-hidden border-y border-black bg-black text-white"
      role="region"
      aria-label="Shipping worldwide ticker"
    >
      <div
        className={`flex w-max items-center motion-safe-animate animate-marquee ${
          paused ? 'marquee-paused' : ''
        }`}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {REPEATED_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="flex items-center font-display text-[11px] font-bold uppercase tracking-[0.16em] text-white"
              >
                <span className="px-6">SHIPPING WORLDWIDE</span>
                <span className="h-1 w-1 bg-white" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? 'Resume marquee text' : 'Pause marquee text'}
        className="focus-on-dark absolute right-0 top-0 flex h-10 w-10 items-center justify-center border-l border-neutral-800 bg-black text-white transition hover:bg-neutral-900"
      >
        {paused ? <PlayIcon className="h-3 w-3" /> : <PauseIcon className="h-3 w-3" />}
      </button>
    </div>
  );
}
