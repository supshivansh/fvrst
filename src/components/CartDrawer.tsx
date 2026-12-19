import React, { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import type { InfoModalType } from '../types';
import { formatINR } from '../utils/format';
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from './Icons';

interface CartDrawerProps {
  onOpenModal: (modal: InfoModalType) => void;
}

// Section 11: Right slide-in Cart Drawer with empty state, live subtotal, and Check out / View Cart.
export function CartDrawer({ onOpenModal }: CartDrawerProps) {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    prepaidTotal,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="animate-fade-in fixed inset-0 bg-black/55"
      />

      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex h-14 items-center justify-between border-b border-hairline px-5">
          <h2
            id="cart-drawer-title"
            className="font-display text-sm font-black uppercase tracking-[0.08em] text-black"
          >
            CART ({totalItems})
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart drawer"
            className="flex h-11 w-11 items-center justify-center text-black transition hover:bg-surface"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center border border-hairline bg-surface text-black">
              <BagIcon className="h-6 w-6" />
            </div>
            <p className="font-display text-base font-black uppercase tracking-[0.04em] text-black">
              Your cart is empty
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted">
              Add hoodies, jackets, denim, or Jewels 001 pieces to unlock prepaid savings.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center border border-black bg-black px-8 font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-black"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-hairline bg-surface px-5 py-2.5 text-center font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black">
              Prepaid saves 10% at checkout ({formatINR(subtotal - prepaidTotal)} off)
            </div>

            <ul className="flex-1 divide-y divide-hairline overflow-y-auto px-5">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-3.5 py-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={104}
                    className="h-24 w-20 shrink-0 border border-hairline bg-surface object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xs font-bold uppercase tracking-[0.04em] text-ink">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted">Size: {item.size}</p>
                        <p className="mt-1 text-xs font-semibold tabular-nums text-ink">
                          {formatINR(item.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center text-muted transition hover:bg-surface hover:text-sale"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-hairline">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center text-black transition hover:bg-surface"
                        >
                          <MinusIcon />
                        </button>
                        <span className="min-w-[32px] text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center text-black transition hover:bg-surface"
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <span className="text-xs font-bold tabular-nums text-ink">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-hairline bg-white px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-display text-xs font-bold uppercase tracking-[0.1em] text-black">
                  Subtotal
                </span>
                <span className="font-display text-base font-black tabular-nums text-black">
                  {formatINR(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Shipping calculated at checkout. Worldwide delivery available.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    onOpenModal('view-cart');
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center border border-black bg-white px-4 font-display text-xs font-bold uppercase tracking-[0.1em] text-black transition hover:bg-surface"
                >
                  View Cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    onOpenModal('checkout');
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center border border-black bg-black px-4 font-display text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-neutral-800"
                >
                  Check out
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
