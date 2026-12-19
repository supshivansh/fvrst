import React from 'react';
import { FOOTER_OCEAN_IMAGE } from '../data/catalog';
import type { InfoModalType } from '../types';
import { InstagramIcon, PaymentBadges } from './Icons';

interface FooterProps {
  onOpenModal: (modal: InfoModalType) => void;
}

// Section 10: Three-column light-grey footer, black legal/payments bar, and ocean brand banner.
export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="bg-footer text-ink">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-8 lg:px-8 lg:py-16">
        {/* Brand script wordmark */}
        <div>
          <a
            href="#top"
            className="inline-block font-script text-4xl leading-none text-black sm:text-5xl"
            aria-label="FUNKVIBES back to top"
          >
            funkvibes
          </a>
          <p className="mt-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-neutral-700">
            WEAR YOUR VIBE
          </p>
        </div>

        {/* Policies column */}
        <div>
          <h3 className="font-display text-xs font-black uppercase tracking-[0.1em] text-black">
            POLICIES
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4A4A4A]">
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('privacy')}
                className="transition hover:text-black hover:underline"
              >
                Privacy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('exchange')}
                className="transition hover:text-black hover:underline"
              >
                Return/Exchange
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('shipping')}
                className="transition hover:text-black hover:underline"
              >
                Shipping
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('terms')}
                className="transition hover:text-black hover:underline"
              >
                Terms of Service
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('contact-info')}
                className="transition hover:text-black hover:underline"
              >
                Contact Information
              </button>
            </li>
          </ul>
        </div>

        {/* Explore column */}
        <div>
          <h3 className="font-display text-xs font-black uppercase tracking-[0.1em] text-black">
            EXPLORE
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4A4A4A]">
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('story')}
                className="transition hover:text-black hover:underline"
              >
                Story
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                className="transition hover:text-black hover:underline"
              >
                Contact
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('track')}
                className="transition hover:text-black hover:underline"
              >
                Track Now
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenModal('exchange')}
                className="transition hover:text-black hover:underline"
              >
                Exchange
              </button>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="font-display text-xs font-black uppercase tracking-[0.1em] text-black">
            CONTACT
          </h3>
          <a
            href="mailto:customer@funkvibes.com"
            className="mt-4 block text-sm font-medium text-ink underline-offset-2 hover:underline"
          >
            customer@funkvibes.com
          </a>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="inline-flex min-h-[44px] items-center border border-black bg-black px-5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-white hover:text-black"
            >
              Connect
            </button>
            <a
              href="https://www.instagram.com/funkvibes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-black bg-transparent px-4 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:bg-black hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>

      {/* Black bar: Copyright + Payment Icons */}
      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center lg:px-8">
          <p className="text-xs text-neutral-300">
            &copy; 2026 FUNKVIBES. All rights reserved.
          </p>
          <PaymentBadges />
        </div>
      </div>

      {/* Bottom ocean texture signature strip matching the attached reference screenshot */}
      <div className="relative h-36 w-full overflow-hidden bg-[#0A1D2B] sm:h-48 lg:h-56">
        <img
          src={FOOTER_OCEAN_IMAGE}
          alt=""
          aria-hidden="true"
          width={1600}
          height={600}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 px-4">
          <p
            aria-hidden="true"
            className="select-none font-display text-[clamp(2.8rem,12vw,9rem)] font-black uppercase leading-none tracking-[-0.04em] text-white/55 mix-blend-overlay"
          >
            FUNKVIBES
          </p>
        </div>
      </div>
    </footer>
  );
}
