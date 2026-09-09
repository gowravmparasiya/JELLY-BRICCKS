import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import PreLoader from './components/PreLoader';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Applications from './pages/Applications';
import Projects from './pages/Projects';
import Journal from './pages/Journal';
import Article from './pages/Article';
import Journey from './pages/Journey';
import Family from './pages/Family';
import TechnicalSpecs from './pages/TechnicalSpecs';
import Sustainability from './pages/Sustainability';
import Careers from './pages/Careers';
import Terms from './pages/Terms';

/* ── Staggered Curtain Transition ──────────────────────── */
const NUM_BARS = 5;
const barDelay = 0.05;

const PageWrapper = ({ children }) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
      
      {/* Staggered curtain bars — entry */}
      {[...Array(NUM_BARS)].map((_, i) => (
        <motion.div
          key={`bar-enter-${i}`}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{
            duration: 0.5,
            delay: i * barDelay,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed z-[70] pointer-events-none origin-bottom"
          style={{
            top: 0,
            left: `${(i / NUM_BARS) * 100}%`,
            width: `${100 / NUM_BARS + 0.5}%`,
            height: '100%',
            backgroundColor: i % 2 === 0 ? '#080808' : '#0a0a0a',
          }}
        />
      ))}

      {/* Rust accent flash */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 bg-jelly-rust z-[80] origin-top pointer-events-none"
      />
    </>
  );
};

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/products" element={<PageWrapper><Products /></PageWrapper>} />
        <Route path="/products/:category/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
        <Route path="/applications" element={<PageWrapper><Applications /></PageWrapper>} />
        <Route path="/journey" element={<PageWrapper><Journey /></PageWrapper>} />
        <Route path="/family" element={<PageWrapper><Family /></PageWrapper>} />
        <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/journal" element={<PageWrapper><Journal /></PageWrapper>} />
        <Route path="/journal/:id" element={<PageWrapper><Article /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        
        {/* Footer Pages */}
        <Route path="/technical-specs" element={<PageWrapper><TechnicalSpecs /></PageWrapper>} />
        <Route path="/sustainability" element={<PageWrapper><Sustainability /></PageWrapper>} />
        <Route path="/careers" element={<PageWrapper><Careers /></PageWrapper>} />
        <Route path="/terms" element={<PageWrapper><Terms /></PageWrapper>} />
        
        <Route path="*" element={
          <PageWrapper>
            <div className="pt-32 text-center min-h-[60vh]">
              <h2 className="text-3xl font-bold">[SECTION TO BE ADDED]</h2>
            </div>
          </PageWrapper>
        } />
      </Routes>
    </AnimatePresence>
  );
}


function App() {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />
        
        <AnimatePresence>
          {isInitialLoad && <PreLoader onComplete={() => setIsInitialLoad(false)} />}
        </AnimatePresence>

        {/* Main content wrapper — footer peeks from behind */}
        <div className="relative z-10 bg-[#080808]">
          <div className="min-h-[100dvh] flex flex-col overflow-x-hidden">
            <Navigation />
            <main className="flex-grow">
              <AnimatedRoutes />
            </main>
          </div>
        </div>

        {/* Footer sits behind main content — revealed as you scroll past */}
        <Footer />

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/917892881650"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg hover:shadow-green-500/40 transition-all duration-300 hover:scale-110"
          aria-label="Chat on WhatsApp"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </SmoothScroll>
    </Router>
  );
}

export default App;
