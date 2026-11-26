import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/navigation/Header';
import { SearchOverlay } from './components/navigation/SearchOverlay';
import { ProductQuickModal } from './components/products/ProductQuickModal';
import { Footer } from './components/footer/Footer';
import { LoadingScreen } from './components/layout/LoadingScreen';
import { Ambient3DBeansLayer } from './components/three-d/Ambient3DBeansLayer';
import { HomePage } from './pages/HomePage';
import { prefersReducedMotion } from './lib/utils';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load secondary routes for optimal initial bundle performance
const AboutPage = React.lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const MenuPage = React.lazy(() =>
  import('./pages/MenuPage').then((m) => ({ default: m.MenuPage }))
);
const ProductDetailPage = React.lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const StoresPage = React.lazy(() =>
  import('./pages/StoresPage').then((m) => ({ default: m.StoresPage }))
);
const StoreDetailPage = React.lazy(() =>
  import('./pages/StoreDetailPage').then((m) => ({ default: m.StoreDetailPage }))
);
const OffersPage = React.lazy(() =>
  import('./pages/OffersPage').then((m) => ({ default: m.OffersPage }))
);
const ContactPage = React.lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = React.lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.FaqPage }))
);
const CareersPage = React.lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.CareersPage }))
);
const PrivacyPage = React.lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = React.lazy(() =>
  import('./pages/InfoPages').then((m) => ({ default: m.TermsPage }))
);

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-[#0D0907] flex items-center justify-center">
    <p className="font-display text-2xl text-[#E5B869]">Preparing...</p>
  </div>
);

const ToastBanner: React.FC = () => {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-6 right-6 z-[95] px-4 py-3 rounded-lg bg-[#1A120E] border border-[#E5B869]/60 text-xs font-medium text-[#FAF6F0] shadow-xl"
          role="status"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AppShell: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [location.pathname]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      lerp: 0.16,
      wheelMultiplier: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.15,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0907] text-[#FAF6F0]">
      <LoadingScreen />
      <Header />
      <SearchOverlay />
      <ProductQuickModal />
      <ToastBanner />

      {location.pathname !== '/' && (
        <Ambient3DBeansLayer showCup={!location.pathname.startsWith('/menu/')} />
      )}

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={prefersReducedMotion() ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion() ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex-1"
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/menu/:slug" element={<ProductDetailPage />} />
              <Route path="/stores" element={<StoresPage />} />
              <Route path="/stores/:slug" element={<StoreDetailPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  );
}
