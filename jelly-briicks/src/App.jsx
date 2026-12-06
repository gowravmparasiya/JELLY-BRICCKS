import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import PreLoader from './components/PreLoader';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Applications = lazy(() => import('./pages/Applications'));
const Journal = lazy(() => import('./pages/Journal'));
const Article = lazy(() => import('./pages/Article'));
const Journey = lazy(() => import('./pages/Journey'));
const Family = lazy(() => import('./pages/Family'));
const TechnicalSpecs = lazy(() => import('./pages/TechnicalSpecs'));
const Sustainability = lazy(() => import('./pages/Sustainability'));
const Terms = lazy(() => import('./pages/Terms'));
const Manufacturing = lazy(() => import('./pages/Manufacturing'));
const Estimator = lazy(() => import('./pages/Estimator'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

/* ── Staggered Masonry Course Route Transition (no transform on content wrapper so sticky works) ── */
const PageWrapper = ({ children }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* Course 1 — Top Masonry Band */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: '100%' }}
        exit={{ x: '0%' }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 left-0 right-0 h-1/3 bg-[#080808] z-[100] pointer-events-none border-b border-white/[0.08]"
      />

      {/* Course 2 — Middle Accent Masonry Band */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: '-100%' }}
        exit={{ x: '0%' }}
        transition={{ duration: 0.42, delay: 0.04, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-1/3 left-0 right-0 h-1/3 bg-[#0c0c0c] z-[100] pointer-events-none border-y border-jelly-rust/40"
      />

      {/* Course 3 — Bottom Masonry Band */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: '100%' }}
        exit={{ x: '0%' }}
        transition={{ duration: 0.4, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
        className="fixed bottom-0 left-0 right-0 h-1/3 bg-[#080808] z-[100] pointer-events-none border-t border-white/[0.08]"
      />
    </>
  );
};

const RouteFallback = () => (
  <div className="min-h-[100dvh] bg-[#080808] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-jelly-rust border-t-transparent animate-spin" />
  </div>
);

function AnimatedRoutes({ ready }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home ready={ready} /></PageWrapper>} />
          <Route path="/products" element={<PageWrapper><Products /></PageWrapper>} />
          <Route path="/products/:category/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
          <Route path="/manufacturing" element={<PageWrapper><Manufacturing /></PageWrapper>} />
          <Route path="/quality" element={<PageWrapper><Manufacturing /></PageWrapper>} />
          <Route path="/estimator" element={<PageWrapper><Estimator /></PageWrapper>} />
          <Route path="/estimator/:mode" element={<PageWrapper><Estimator /></PageWrapper>} />
          <Route path="/applications" element={<PageWrapper><Applications /></PageWrapper>} />
          <Route path="/journey" element={<PageWrapper><Journey /></PageWrapper>} />
          <Route path="/family" element={<PageWrapper><Family /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/journal" element={<PageWrapper><Journal /></PageWrapper>} />
          <Route path="/knowledge" element={<PageWrapper><Journal /></PageWrapper>} />
          <Route path="/journal/:id" element={<PageWrapper><Article /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />

          {/* Footer Pages */}
          <Route path="/technical-specs" element={<PageWrapper><TechnicalSpecs /></PageWrapper>} />
          <Route path="/sustainability" element={<PageWrapper><Sustainability /></PageWrapper>} />
          <Route path="/privacy-policy" element={<PageWrapper><PrivacyPolicy /></PageWrapper>} />
          <Route path="/terms" element={<PageWrapper><Terms /></PageWrapper>} />

          <Route
            path="*"
            element={
              <PageWrapper>
                <div className="bg-[#080808] text-white min-h-[75dvh] pt-36 pb-24 px-8 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-6">
                    404 — PAGE NOT FOUND
                  </div>
                  <h1 className="font-display text-5xl md:text-7xl text-white mb-6">
                    Page not found<span className="text-jelly-rust">.</span>
                  </h1>
                  <p className="text-white/60 font-light max-w-md mb-10 text-sm leading-relaxed">
                    The page you are looking for has moved or does not exist. Explore our material catalog or return home.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Link
                      to="/"
                      className="px-8 py-4 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors"
                    >
                      RETURN HOME
                    </Link>
                    <Link
                      to="/products"
                      className="px-8 py-4 border border-white/15 text-white/75 text-[11px] font-bold tracking-[0.2em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-colors"
                    >
                      VIEW CATALOG
                    </Link>
                  </div>
                </div>
              </PageWrapper>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />

        <AnimatePresence>
          {showPreloader && <PreLoader onComplete={handlePreloaderComplete} />}
        </AnimatePresence>

        {/* Main content wrapper — footer peeks from behind */}
        <div className="relative z-10 bg-[#080808]">
          <div className="min-h-[100dvh] flex flex-col overflow-clip">
            <Navigation />
            <main className="flex-grow">
              <AnimatedRoutes ready={!showPreloader} />
            </main>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </SmoothScroll>
    </Router>
  );
}

export default App;
