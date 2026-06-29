import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Send, MessageCircle, AtSign, Share2 } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-[#1a1205] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-10 bg-[#8B6B0A] rounded-lg flex items-center justify-center px-1">
                <span className="text-white font-bold text-xs tracking-tight">FCC</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg">Fongang Cyril</div>
                <div className="text-xs text-[#c9a84c] font-semibold tracking-widest uppercase">Consultancy</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              Unlocking Africa's mineral wealth through expert guidance, ethical practice, and world-class technical knowledge.
            </p>
            <div className="flex gap-3">
              {[MessageCircle, AtSign, Share2, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-[#8B6B0A]/40 hover:bg-[#8B6B0A] rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-[#c9a84c] transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 bg-[#8B6B0A] rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2.5">
              {['Mineral Exploration', 'Feasibility Studies', 'Project Management', 'Environmental Advisory', 'Compliance & Licensing'].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-sm text-gray-400 hover:text-[#c9a84c] transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 bg-[#8B6B0A] rounded-full" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#c9a84c]" />
                {CONTACT.address}
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#c9a84c] transition-colors">
                  <Mail size={15} className="shrink-0 text-[#c9a84c]" />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#c9a84c] transition-colors">
                  <Phone size={15} className="shrink-0 text-[#c9a84c]" />
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>Â© {new Date().getFullYear()} Fongang Cyril Consultancy. All rights reserved.</span>
          <div className="flex gap-5">
            <Link to="#" className="hover:text-[#c9a84c] transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#c9a84c] transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
