import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { POLICY_COPY } from '../data/catalog';
import type { InfoModalType } from '../types';
import { formatINR } from '../utils/format';
import { CloseIcon } from './Icons';

interface InfoModalProps {
  modal: InfoModalType;
  onClose: () => void;
  onSwitchModal: (next: InfoModalType) => void;
}

// Handles header/footer links (Track Now, Contact, Exchange, Account, Policies, View Cart, Checkout).
export function InfoModal({ modal, onClose, onSwitchModal }: InfoModalProps) {
  const { items, subtotal, prepaidTotal, updateQuantity, removeItem, clearCart } = useCart();

  const [orderId, setOrderId] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [paymentMode, setPaymentMode] = useState<'prepaid' | 'cod'>('prepaid');
  const [shippingName, setShippingName] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'success'; text: string } | null>(
    null
  );

  useEffect(() => {
    setFeedback(null);
    if (!modal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  const isPolicy =
    modal === 'privacy' ||
    modal === 'shipping' ||
    modal === 'terms' ||
    modal === 'story' ||
    modal === 'contact-info';

  const handleTrackSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!orderId.trim()) {
      setFeedback({ kind: 'error', text: 'Enter your order ID to look up shipping status.' });
      return;
    }
    setFeedback({
      kind: 'success',
      text: `Demo mode: order "${orderId.trim()}" is not connected to a live courier API yet. Connect your shipping provider to display live tracking.`,
    });
  };

  const handleContactSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) {
      setFeedback({ kind: 'error', text: 'Please fill out your name, email, and message.' });
      return;
    }
    setFeedback({
      kind: 'success',
      text: 'Demo submission recorded locally. Email customer@funkvibes.com directly for live support.',
    });
    setContactMsg('');
  };

  const handleExchangeSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!orderId.trim() || !contactEmail.trim()) {
      setFeedback({ kind: 'error', text: 'Enter both your order ID and email address.' });
      return;
    }
    setFeedback({
      kind: 'success',
      text: `Demo request saved for order "${orderId.trim()}". Wire this form to your returns portal before launch.`,
    });
  };

  const handleCheckoutSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!shippingName.trim() || !shippingPhone.trim() || !shippingAddress.trim()) {
      setFeedback({ kind: 'error', text: 'Complete name, phone number, and delivery address.' });
      return;
    }
    clearCart();
    setFeedback({
      kind: 'success',
      text: 'Demo order placed locally. Connect a payment gateway (Razorpay, Stripe, or Shopify Checkout) for real orders.',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-black/60"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto border border-black bg-white p-5 shadow-2xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-hairline pb-3">
          <h2
            id="info-modal-title"
            className="font-display text-lg font-black uppercase tracking-[0.04em] text-black"
          >
            {isPolicy && POLICY_COPY[modal].title}
            {modal === 'track' && 'TRACK YOUR ORDER'}
            {modal === 'contact' && 'CONNECT WITH US'}
            {modal === 'exchange' && 'EXCHANGE / RETURN'}
            {modal === 'account' && 'ACCOUNT'}
            {modal === 'view-cart' && 'YOUR CART'}
            {modal === 'checkout' && 'CHECKOUT PREVIEW'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-black transition hover:border-black hover:bg-black hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            className={`mb-4 border px-3 py-2.5 text-sm ${
              feedback.kind === 'error'
                ? 'border-sale bg-red-50 text-sale'
                : 'border-black bg-surface text-black'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {isPolicy && (
          <div className="space-y-3 text-sm leading-relaxed text-neutral-700">
            {POLICY_COPY[modal].paragraphs.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        )}

        {modal === 'track' && (
          <form onSubmit={handleTrackSubmit} className="space-y-4">
            <p className="text-sm text-muted">
              Enter the order ID from your confirmation email to check dispatch status.
            </p>
            <div>
              <label
                htmlFor="track-order-id"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Order ID
              </label>
              <input
                id="track-order-id"
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. FV-1042"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm text-black focus:border-black"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] w-full border border-black bg-black font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800"
            >
              Track Now
            </button>
          </form>
        )}

        {modal === 'contact' && (
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <p className="text-sm text-muted">
              Reach us at{' '}
              <a
                href="mailto:customer@funkvibes.com"
                className="font-semibold text-black underline"
              >
                customer@funkvibes.com
              </a>{' '}
              or send a message below.
            </p>
            <div>
              <label
                htmlFor="contact-name"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your Name"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm text-black focus:border-black"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="email@example.com"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm text-black focus:border-black"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Drop your message here..."
                className="mt-1.5 w-full border border-neutral-400 p-3 text-sm text-black focus:border-black"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] w-full border border-black bg-black font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800"
            >
              Send Message
            </button>
          </form>
        )}

        {modal === 'exchange' && (
          <form onSubmit={handleExchangeSubmit} className="space-y-4">
            <p className="text-sm text-muted">
              Start an exchange or return request with your order number and email.
            </p>
            <div>
              <label
                htmlFor="exchange-order-id"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Order ID
              </label>
              <input
                id="exchange-order-id"
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. FV-1042"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm text-black focus:border-black"
              />
            </div>
            <div>
              <label
                htmlFor="exchange-email"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Email Address
              </label>
              <input
                id="exchange-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="email@example.com"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm text-black focus:border-black"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] w-full border border-black bg-black font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800"
            >
              Submit Request
            </button>
          </form>
        )}

        {modal === 'account' && (
          <div className="space-y-4 text-sm text-neutral-700">
            <p>
              Customer accounts are coming soon in this storefront preview. Use Track Now to check
              an existing order or Contact to speak with support.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSwitchModal('track')}
                className="min-h-[44px] border border-black bg-black px-5 font-display text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-neutral-800"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => onSwitchModal('contact')}
                className="min-h-[44px] border border-black bg-white px-5 font-display text-xs font-bold uppercase tracking-[0.1em] text-black transition hover:bg-surface"
              >
                Contact Support
              </button>
            </div>
          </div>
        )}

        {modal === 'view-cart' && (
          <div>
            {items.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted">Your cart is empty.</p>
            ) : (
              <>
                <ul className="divide-y divide-hairline">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          width={56}
                          height={72}
                          className="h-16 w-12 shrink-0 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-xs font-bold uppercase">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted">
                            {item.size} · Qty {item.quantity}
                          </p>
                          <div className="mt-1 flex gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.productId, item.size, -1)}
                              className="underline"
                            >
                              -1
                            </button>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.productId, item.size, 1)}
                              className="underline"
                            >
                              +1
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId, item.size)}
                              className="text-sale underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 font-semibold tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-hairline pt-4">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Prepaid total (10% off): {formatINR(prepaidTotal)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSwitchModal('checkout')}
                    className="mt-4 min-h-[46px] w-full border border-black bg-black font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800"
                  >
                    Proceed to Check out
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {modal === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="space-y-4">
            <div className="border border-hairline bg-surface p-3 text-xs">
              <div className="flex justify-between font-bold text-black">
                <span>
                  {paymentMode === 'prepaid' ? 'Prepaid Total (10% saved)' : 'COD Total'}
                </span>
                <span className="tabular-nums">
                  {formatINR(paymentMode === 'prepaid' ? prepaidTotal : subtotal)}
                </span>
              </div>
              <p className="mt-1 text-muted">
                Demo checkout only. No real payment is charged.
              </p>
            </div>

            <fieldset className="grid grid-cols-2 gap-2">
              <legend className="mb-1.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black">
                Payment Method
              </legend>
              <button
                type="button"
                aria-pressed={paymentMode === 'prepaid'}
                onClick={() => setPaymentMode('prepaid')}
                className={`min-h-[44px] border px-3 font-display text-[11px] font-bold uppercase ${
                  paymentMode === 'prepaid'
                    ? 'border-black bg-black text-white'
                    : 'border-hairline bg-white text-black'
                }`}
              >
                Prepaid (-10%)
              </button>
              <button
                type="button"
                aria-pressed={paymentMode === 'cod'}
                onClick={() => setPaymentMode('cod')}
                className={`min-h-[44px] border px-3 font-display text-[11px] font-bold uppercase ${
                  paymentMode === 'cod'
                    ? 'border-black bg-black text-white'
                    : 'border-hairline bg-white text-black'
                }`}
              >
                Cash on Delivery
              </button>
            </fieldset>

            <div>
              <label
                htmlFor="ship-name"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Full Name
              </label>
              <input
                id="ship-name"
                type="text"
                value={shippingName}
                onChange={(e) => setShippingName(e.target.value)}
                placeholder="Your Name"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm focus:border-black"
              />
            </div>

            <div>
              <label
                htmlFor="ship-phone"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Phone Number
              </label>
              <input
                id="ship-phone"
                type="tel"
                value={shippingPhone}
                onChange={(e) => setShippingPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="mt-1.5 min-h-[44px] w-full border border-neutral-400 px-3 text-sm focus:border-black"
              />
            </div>

            <div>
              <label
                htmlFor="ship-address"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-black"
              >
                Delivery Address
              </label>
              <textarea
                id="ship-address"
                rows={2}
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="House number, street, city, PIN code"
                className="mt-1.5 w-full border border-neutral-400 p-3 text-sm focus:border-black"
              />
            </div>

            <button
              type="submit"
              disabled={items.length === 0 && feedback?.kind !== 'success'}
              className="min-h-[46px] w-full border border-black bg-black font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800 disabled:border-hairline disabled:bg-surface disabled:text-muted"
            >
              Place Demo Order
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
