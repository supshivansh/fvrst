import React, { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '../data/catalog';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from './Icons';

interface AnnouncementBarProps {
  onTrackClick: () => void;
}

// Section 1: Announcement bar with rotating messages, pause toggle, and Track Now action.
export function AnnouncementBar({ onTrackClick }: AnnouncementBarProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  const showPrev = () =>
    setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  const showNext = () => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);

  return (
    <div
      className="relative z-40 flex min-h-[36px] items-center justify-between bg-black px-2 text-white sm:px-4"
      role="region"
      aria-label="Store announcements"
    >
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Resume announcements' : 'Pause announcements'}
          className="focus-on-dark flex h-8 w-8 items-center justify-center text-white/90 transition hover:text-white"
        >
          {isPaused ? <PlayIcon className="h-3 w-3" /> : <PauseIcon className="h-3 w-3" />}
        </button>
        <button
          type="button"
          onClick={showPrev}
          aria-label="Previous announcement"
          className="focus-on-dark hidden h-8 w-7 items-center justify-center text-white/80 transition hover:text-white sm:flex"
        >
          <ChevronLeftIcon className="h-3 w-3" />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-3 px-2">
        <p
          aria-live="polite"
          className="truncate font-display text-[11px] font-bold uppercase tracking-[0.12em] text-white sm:text-xs"
        >
          {ANNOUNCEMENTS[index]}
        </p>
        <span className="hidden text-neutral-500 sm:inline" aria-hidden="true">
          |
        </span>
        <button
          type="button"
          onClick={onTrackClick}
          className="focus-on-dark hidden shrink-0 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white underline underline-offset-2 transition hover:text-neutral-300 sm:inline-block"
        >
          TRACK NOW
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={showNext}
          aria-label="Next announcement"
          className="focus-on-dark hidden h-8 w-7 items-center justify-center text-white/80 transition hover:text-white sm:flex"
        >
          <ChevronRightIcon className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={onTrackClick}
          className="focus-on-dark flex h-8 items-center px-1.5 font-display text-[10px] font-bold uppercase tracking-[0.08em] text-white underline underline-offset-2 transition hover:text-neutral-300 sm:hidden"
        >
          TRACK
        </button>
      </div>
    </div>
  );
}
