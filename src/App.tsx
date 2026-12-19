import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { FunkFramesSection } from './components/FunkFramesSection';
import { FunkStoreSection } from './components/FunkStoreSection';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CloseIcon } from './components/Icons';
import { InfoModal } from './components/InfoModal';
import { JewelsSection } from './components/JewelsSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { ProductModal } from './components/ProductModal';
import { SearchOverlay } from './components/SearchOverlay';
import { VideoSection } from './components/VideoSection';
import { CartProvider, useCart } from './context/CartContext';
import type { InfoModalType, Product, ProductCategory } from './types';

function StorefrontShell() {
  const { toastMessage, dismissToast } = useCart();
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('new-arrivals');
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  return (
    <div className="min-h-screen bg-white text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-black focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-white"
      >
        Skip to main content
      </a>

      {/* 1. Announcement bar */}
      <AnnouncementBar onTrackClick={() => setInfoModal('track')} />

      {/* 2. Sticky header */}
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenModal={setInfoModal}
        onSelectCategory={setActiveCategory}
      />

      <main id="main-content">
        {/* 3. Hero banner */}
        <HeroBanner />

        {/* 4. New Arrivals */}
        <NewArrivalsSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onQuickView={setQuickViewProduct}
        />

        {/* 5. Funk Store category tiles */}
        <FunkStoreSection onSelectCategory={setActiveCategory} />

        {/* 6. Jewels 001 */}
        <JewelsSection onQuickView={setQuickViewProduct} />

        {/* 7. Video section with 6-product horizontal strip */}
        <VideoSection onQuickView={setQuickViewProduct} />

        {/* 8. Funk Frames lookbook gallery */}
        <FunkFramesSection onQuickView={setQuickViewProduct} />

        {/* 9. Marquee strip */}
        <MarqueeStrip />
      </main>

      {/* 10. Footer */}
      <Footer onOpenModal={setInfoModal} />

      {/* 11. Cart drawer */}
      <CartDrawer onOpenModal={setInfoModal} />

      {/* Interactive overlays supporting search, product details, and header/footer links */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setQuickViewProduct}
      />
      <ProductModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      <InfoModal
        modal={infoModal}
        onClose={() => setInfoModal(null)}
        onSwitchModal={setInfoModal}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 z-[60] flex items-center justify-between gap-3 border border-black bg-black px-4 py-3 text-white shadow-xl sm:left-auto sm:right-5 sm:max-w-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.06em]">{toastMessage}</p>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="focus-on-dark flex h-7 w-7 shrink-0 items-center justify-center text-white hover:bg-neutral-800"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <StorefrontShell />
    </CartProvider>
  );
}
