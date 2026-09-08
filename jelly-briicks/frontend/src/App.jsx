import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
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

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:category/:id" element={<ProductDetail />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/family" element={<Family />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:id" element={<Article />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback route for placeholders */}
            <Route path="*" element={
              <div className="pt-32 text-center min-h-[60vh]">
                <h2 className="text-3xl font-bold">[SECTION TO BE ADDED]</h2>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
