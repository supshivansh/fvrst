import React, { useEffect, useRef, useState } from 'react';
import { APPAREL_MENU_ITEMS } from '../data/catalog';
import { useCart } from '../context/CartContext';
import type { InfoModalType, ProductCategory } from '../types';
import {
  AccountIcon,
  BagIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
} from './Icons';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenModal: (modal: InfoModalType) => void;
  onSelectCategory: (category: ProductCategory | 'all') => void;
}

// Section 2: Sticky header with centered logo, APPAREL thumbnail dropdown, mobile drawer, and cart badge.
export function Header({ onOpenSearch, onOpenModal, onSelectCategory }: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [apparelOpenDesktop, setApparelOpenDesktop] = useState(false);
  const [apparelOpenMobile, setApparelOpenMobile] = useState(true);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const apparelButtonRef = useRef<HTMLButtonElement>(null);
  const apparelPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false);
          menuTriggerRef.current?.focus();
        }
        setApparelOpenDesktop(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !apparelButtonRef.current?.contains(target) &&
        !apparelPanelRef.current?.contains(target)
      ) {
        setApparelOpenDesktop(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleCategoryJump = (category: ProductCategory | 'all', targetId = '#new-arrivals') => {
    onSelectCategory(category);
    setApparelOpenDesktop(false);
    setMenuOpen(false);
    const target = document.querySelector(targetId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-hairline bg-white">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-2 sm:h-16 sm:px-5">
          {/* Left: Hamburger trigger + desktop Track Now / Apparel nav */}
          <div className="flex min-w-0 flex-1 items-center gap-1 lg:gap-4">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center text-black transition hover:bg-surface lg:w-auto lg:gap-2 lg:px-2"
            >
              <MenuIcon className="h-5 w-5" />
              <span className="hidden font-display text-[11px] font-bold uppercase tracking-[0.08em] sm:inline lg:hidden">
                Menu
              </span>
            </button>

            <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
              <button
                ref={apparelButtonRef}
                type="button"
                onClick={() => setApparelOpenDesktop((prev) => !prev)}
                aria-expanded={apparelOpenDesktop}
                aria-haspopup="true"
                className="flex h-11 items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:text-muted"
              >
                <span>APPAREL</span>
                <ChevronDownIcon
                  className={`h-3 w-3 transition-transform duration-200 ${
                    apparelOpenDesktop ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <a
                href="#jewels-001"
                className="flex h-11 items-center font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:text-muted"
              >
                ACCESSORIES
              </a>
              <button
                type="button"
                onClick={() => onOpenModal('track')}
                className="flex h-11 items-center font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:text-muted"
              >
                TRACK NOW
              </button>
            </nav>
          </div>

          {/* Center: Bold FUNKVIBES wordmark */}
          <div className="shrink-0 text-center">
            <a
              href="#top"
              className="inline-flex h-11 items-center px-2 font-display text-lg font-black uppercase tracking-[-0.04em] text-black sm:text-2xl"
              aria-label="FUNKVIBES home"
            >
              FUNKVIBES
            </a>
          </div>

          {/* Right: Search, Account, Cart */}
          <div className="flex min-w-0 flex-1 items-center justify-end gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="hidden h-11 items-center px-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:text-muted xl:flex"
            >
              CONTACT
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('exchange')}
              className="hidden h-11 items-center px-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:text-muted xl:flex"
            >
              EXCHANGE/RETURN
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="flex h-11 w-11 items-center justify-center text-black transition hover:bg-surface"
            >
              <SearchIcon className="h-[19px] w-[19px]" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('account')}
              aria-label="Open account"
              className="hidden h-11 w-11 items-center justify-center text-black transition hover:bg-surface sm:flex"
            >
              <AccountIcon className="h-[19px] w-[19px]" />
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${totalItems} item${totalItems === 1 ? '' : 's'}`}
              className="relative flex h-11 w-11 items-center justify-center text-black transition hover:bg-surface"
            >
              <BagIcon className="h-[19px] w-[19px]" />
              <span
                data-testid="cart-count"
                className="absolute right-1 top-1.5 flex h-[18px] min-w-[18px] items-center justify-center bg-black px-1 font-display text-[10px] font-bold leading-none text-white"
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Anchored relative to the sticky header so it stays flush both at top and when scrolled. */}
        {apparelOpenDesktop && (
          <div
            ref={apparelPanelRef}
            className="absolute left-0 right-0 top-full z-40 hidden border-b border-hairline bg-white shadow-lg lg:block"
          >
            <div className="mx-auto max-w-[1600px] px-6 py-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  SHOP APPAREL
                </span>
                <button
                  type="button"
                  onClick={() => handleCategoryJump('all')}
                  className="border border-black px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black transition hover:bg-black hover:text-white"
                >
                  View All Apparel
                </button>
              </div>
              <ul className="grid grid-cols-5 gap-4">
                {APPAREL_MENU_ITEMS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleCategoryJump(item.category)}
                      className="group block w-full text-left"
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden border border-hairline bg-surface">
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={400}
                          height={500}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-2 block font-display text-xs font-bold uppercase tracking-[0.06em] text-black group-hover:underline">
                        {item.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </header>

      {/* Left slide-in Navigation Drawer (mobile + desktop full menu) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="animate-fade-in fixed inset-0 bg-black/50"
          />

          <div className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-hairline px-4">
              <span className="font-display text-sm font-black uppercase tracking-[-0.02em] text-black">
                FUNKVIBES
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center text-black transition hover:bg-surface"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 divide-y divide-hairline">
              {/* APPAREL Accordion with thumbnails */}
              <div className="px-4 py-2">
                <button
                  type="button"
                  onClick={() => setApparelOpenMobile((prev) => !prev)}
                  aria-expanded={apparelOpenMobile}
                  className="flex min-h-[44px] w-full items-center justify-between font-display text-sm font-bold uppercase tracking-[0.08em] text-black"
                >
                  <span>APPAREL</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform duration-200 ${
                      apparelOpenMobile ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {apparelOpenMobile && (
                  <ul className="mt-2 grid grid-cols-2 gap-3 pb-3">
                    {APPAREL_MENU_ITEMS.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleCategoryJump(item.category)}
                          className="group flex w-full items-center gap-2.5 border border-hairline p-1.5 text-left transition hover:border-black"
                        >
                          <img
                            src={item.image}
                            alt={item.alt}
                            width={48}
                            height={56}
                            loading="lazy"
                            className="h-14 w-12 shrink-0 object-cover"
                          />
                          <span className="font-display text-[11px] font-bold uppercase tracking-[0.04em] text-black">
                            {item.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <a
                href="#jewels-001"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center px-4 font-display text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:bg-surface"
              >
                ACCESSORIES
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal('track');
                }}
                className="flex min-h-[48px] w-full items-center px-4 text-left font-display text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:bg-surface"
              >
                TRACK NOW
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal('contact');
                }}
                className="flex min-h-[48px] w-full items-center px-4 text-left font-display text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:bg-surface"
              >
                CONTACT
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal('exchange');
                }}
                className="flex min-h-[48px] w-full items-center px-4 text-left font-display text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:bg-surface"
              >
                EXCHANGE/RETURN
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal('account');
                }}
                className="flex min-h-[48px] w-full items-center gap-2 px-4 text-left font-display text-sm font-bold uppercase tracking-[0.08em] text-black transition hover:bg-surface"
              >
                <AccountIcon className="h-4 w-4" />
                <span>ACCOUNT</span>
              </button>
            </div>

            <div className="border-t border-hairline bg-surface px-4 py-4">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-black">
                WEAR YOUR VIBE
              </p>
              <p className="mt-1 text-xs text-muted">
                Extra 10% savings on prepaid orders. Worldwide shipping active.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
