import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, MapPin, Mail, Phone, Sun, Moon } from 'lucide-react';
import { NAV_LINKS, CONTACT } from '../../data/siteData';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { dark, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className="w-full fixed top-0 z-50">
      {/* Top bar */}
      <div className="bg-[#8B6B0A] text-white text-sm hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 opacity-90">
            <MapPin size={13} />
            {CONTACT.address}
          </span>
          <div className="flex items-center gap-6">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:text-[#c9a84c] transition-colors">
              <Mail size={13} />{CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-1.5 hover:text-[#c9a84c] transition-colors">
              <Phone size={13} />{CONTACT.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'shadow-lg'
            : ''
        } ${dark ? 'bg-[#1f1b12] border-b border-[#3a3020]' : 'bg-white/95 backdrop-blur-sm'}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-10 bg-[#8B6B0A] rounded-lg flex items-center justify-center px-1">
              <span className="text-white font-bold text-xs tracking-tight">FCC</span>
            </div>
            <div className="leading-tight">
              <div className={`font-bold text-lg tracking-tight ${dark ? 'text-[#f5edd8]' : 'text-[#8B6B0A]'}`}>Fongang Cyril</div>
              <div className="text-xs text-[#c9a84c] font-semibold tracking-widest uppercase">Consultancy</div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="relative group">
                {link.children ? (
                  <>
                    <button className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                      dark
                        ? 'text-[#c8b98a] hover:text-[#f5edd8] hover:bg-[#2a2318]'
                        : 'text-gray-700 hover:text-[#8B6B0A] hover:bg-gray-50'
                    }`}>
                      {link.label}
                      <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                    </button>
                    <div className={`absolute top-full left-0 mt-1 w-56 rounded-xl shadow-xl border py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ${
                      dark ? 'bg-[#2a2318] border-[#3a3020]' : 'bg-white border-gray-100'
                    }`}>
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            dark
                              ? 'text-[#c8b98a] hover:text-[#f5edd8] hover:bg-[#3a3020]'
                              : 'text-gray-600 hover:text-[#8B6B0A] hover:bg-[#fdf6e3]'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    to={link.href}
                    className={`block px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                      location.pathname === link.href
                        ? 'text-[#8B6B0A] font-semibold'
                        : dark
                          ? 'text-[#c8b98a] hover:text-[#f5edd8] hover:bg-[#2a2318]'
                          : 'text-gray-700 hover:text-[#8B6B0A] hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Right side: dark toggle + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                dark
                  ? 'bg-[#2a2318] text-[#c9a84c] hover:bg-[#3a3020]'
                  : 'bg-gray-100 text-gray-600 hover:bg-[#fdf6e3]'
              }`}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#8B6B0A] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#6B5108] transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile: toggle + hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                dark ? 'bg-[#2a2318] text-[#c9a84c]' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${dark ? 'text-[#c8b98a]' : 'text-gray-700'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className={`lg:hidden px-6 py-4 border-t ${dark ? 'bg-[#1f1b12] border-[#3a3020]' : 'bg-white border-gray-100'}`}>
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <Link
                  to={link.href}
                  className={`block py-3 text-sm font-medium border-b transition-colors ${
                    dark
                      ? 'text-[#c8b98a] border-[#2a2318] hover:text-[#f5edd8]'
                      : 'text-gray-700 border-gray-50 hover:text-[#8B6B0A]'
                  }`}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className={`block py-2.5 text-sm transition-colors ${
                          dark ? 'text-[#8a7a5a] hover:text-[#c8b98a]' : 'text-gray-500 hover:text-[#8B6B0A]'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              className="mt-4 block w-full text-center bg-[#8B6B0A] text-white py-3 rounded-lg text-sm font-semibold"
            >
              Get a Quote
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
