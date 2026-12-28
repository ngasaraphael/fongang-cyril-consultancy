import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

// Navbar height offset so sections aren't hidden behind the fixed header
const NAVBAR_OFFSET = 110;

function ScrollHandler() {
  // key changes on every click, so re-clicking the current page's link scrolls back up
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      // Give the page a moment to render after route change before scrolling
      const id = hash.replace('#', '');
      const attempt = (retries = 8) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
          window.scrollTo({ top, behavior: 'smooth' });
        } else if (retries > 0) {
          setTimeout(() => attempt(retries - 1), 80);
        }
      };
      attempt();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]);

  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollHandler />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
