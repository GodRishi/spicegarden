
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Assistant from './components/Assistant';
import Home from './pages/Home';
import MenuPage from './pages/Menu';
import ReservationPage from './pages/Reservations';
import GalleryPage from './pages/Gallery';
import ContactPage from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-spice-dark selection:bg-spice-accent selection:text-white transition-colors duration-300">
        <Navbar />
        {/* Added pb-20 md:pb-0 to prevent content from being hidden behind the sticky mobile bar */}
        <main className="flex-grow pb-24 md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reservations" element={<ReservationPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <Assistant />
        
        {/* Sticky Mobile Actions - Optimized for reachability */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-spice-dark/95 backdrop-blur-md p-4 flex gap-3 z-40 border-t border-white/5 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          <a
            href="https://wa.me/15551234567"
            className="flex-1 bg-green-600 text-white py-3.5 rounded-xl text-center font-black text-xs uppercase flex items-center justify-center space-x-2 active:scale-95 transition-transform"
          >
            <span>WhatsApp</span>
          </a>
          <a
            href="/#/reservations"
            className="flex-1 bg-spice-accent text-white py-3.5 rounded-xl text-center font-black text-xs uppercase flex items-center justify-center space-x-2 active:scale-95 transition-transform"
          >
            <span>Book Table</span>
          </a>
        </div>
      </div>
    </Router>
  );
}

export default App;
