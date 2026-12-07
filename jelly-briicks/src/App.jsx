import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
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
const Projects = lazy(() => import('./pages/Projects'));
const Journal = lazy(() => import('./pages/Journal'));
const Article = lazy(() => import('./pages/Article'));
const Journey = lazy(() => import('./pages/Journey'));
const Family = lazy(() => import('./pages/Family'));
const TechnicalSpecs = lazy(() => import('./pages/TechnicalSpecs'));
const Sustainability = lazy(() => import('./pages/Sustainability'));
const Terms = lazy(() => import('./pages/Terms'));
const Manufacturing = lazy(() => import('./pages/Manufacturing'));
const Simulator = lazy(() => import('./pages/Simulator'));
const Estimator = lazy(() => import('./pages/Estimator'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

/* ── Lightweight Editorial Route Transition (opacity-only wrapper preserves position:sticky) ── */
const PageWrapper = ({ children }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* Subtle non-blocking top concrete-grey route transition hairline */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 0 }}
        exit={{ scaleX: 0, opacity: 0.45 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9ca3af] via-white/80 to-transparent z-[100] pointer-events-none"
      />
    </>
  );
};

const RouteFallback = () => (
  <div className="min-h-[100dvh] bg-[#080808] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-[#9ca3af] border-t-transparent animate-spin" />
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
          <Route path="/products/:category" element={<PageWrapper><Products /></PageWrapper>} />
          <Route path="/products/:category/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
          <Route path="/manufacturing" element={<PageWrapper><Manufacturing /></PageWrapper>} />
          <Route path="/simulator" element={<PageWrapper><Simulator /></PageWrapper>} />
          <Route path="/quality" element={<PageWrapper><Manufacturing /></PageWrapper>} />
          <Route path="/estimator" element={<PageWrapper><Estimator /></PageWrapper>} />
          <Route path="/estimator/:mode" element={<PageWrapper><Estimator /></PageWrapper>} />
          <Route path="/applications" element={<PageWrapper><Applications /></PageWrapper>} />
          <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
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
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  );
}

export default App;
