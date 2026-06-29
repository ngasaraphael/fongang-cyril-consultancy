import { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { CONTACT } from '../data/siteData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <main className="pt-28">
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.82), rgba(26,18,5,0.82)), url('https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?w=1400&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-300 text-base"><span className="text-[#c9a84c]">Fongang Cyril Consultancy</span> › Contact Us</p>
        </div>
      </section>

      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Get In Touch" title="Let's Talk About Your Project" subtitle="Reach out to our team for an initial consultation — there's no obligation and we're happy to answer any questions." />

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Info cards */}
            <div className="lg:col-span-2 space-y-5">
              {[
                { icon: MapPin, label: 'Our Office', value: CONTACT.address },
                { icon: Mail, label: 'Email Us', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
                { icon: Phone, label: 'Call Us', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
                { icon: Clock, label: 'Office Hours', value: CONTACT.hours },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 p-5 bg-[#faf5ec] dm-bg-alt rounded-2xl">
                  <div className="w-12 h-12 bg-[#8B6B0A] rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#8B6B0A] uppercase tracking-wider mb-1">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm text-gray-600 dm-body hover:text-[#8B6B0A] transition-colors">{value}</a>
                    ) : (
                      <p className="text-sm text-gray-600 dm-body">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3 bg-white dm-surface rounded-2xl border border-gray-100 dm-border shadow-sm p-8">
              {submitted ? (
                <div className="h-full flex items-center justify-center text-center py-12">
                  <div>
                    <div className="w-16 h-16 bg-[#fdf6e3] dm-bg-alt rounded-full flex items-center justify-center mx-auto mb-5">
                      <Send size={28} className="text-[#8B6B0A]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1a1205] dm-heading mb-2">Message Sent!</h3>
                    <p className="text-gray-500 dm-muted text-sm">Thank you for reaching out. We'll be in touch within one business day.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dm-body mb-1.5">Full Name *</label>
                      <input type="text" name="name" required value={form.name} onChange={handleChange}
                        className="w-full border border-gray-200 dm-border dm-surface rounded-xl px-4 py-3 text-sm dm-body focus:outline-none focus:border-[#8B6B0A] focus:ring-2 focus:ring-[#8B6B0A]/10 transition bg-white"
                        placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dm-body mb-1.5">Email Address *</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange}
                        className="w-full border border-gray-200 dm-border dm-surface rounded-xl px-4 py-3 text-sm dm-body focus:outline-none focus:border-[#8B6B0A] focus:ring-2 focus:ring-[#8B6B0A]/10 transition bg-white"
                        placeholder="you@example.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dm-body mb-1.5">Phone Number</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                        className="w-full border border-gray-200 dm-border dm-surface rounded-xl px-4 py-3 text-sm dm-body focus:outline-none focus:border-[#8B6B0A] focus:ring-2 focus:ring-[#8B6B0A]/10 transition bg-white"
                        placeholder="+1 234 567 890" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dm-body mb-1.5">Service of Interest</label>
                      <select name="service" value={form.service} onChange={handleChange}
                        className="w-full border border-gray-200 dm-border dm-surface rounded-xl px-4 py-3 text-sm text-gray-600 dm-body focus:outline-none focus:border-[#8B6B0A] focus:ring-2 focus:ring-[#8B6B0A]/10 transition bg-white">
                        <option value="">Select a service…</option>
                        <option>Mineral Exploration</option>
                        <option>Feasibility Studies</option>
                        <option>Project Management</option>
                        <option>Environmental Advisory</option>
                        <option>Compliance & Licensing</option>
                        <option>Commodity Trading Advisory</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dm-body mb-1.5">Your Message *</label>
                    <textarea name="message" required rows={5} value={form.message} onChange={handleChange}
                      className="w-full border border-gray-200 dm-border dm-surface rounded-xl px-4 py-3 text-sm dm-body focus:outline-none focus:border-[#8B6B0A] focus:ring-2 focus:ring-[#8B6B0A]/10 transition resize-none bg-white"
                      placeholder="Tell us about your project…" />
                  </div>
                  <button type="submit" className="w-full bg-[#8B6B0A] text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-[#6B5108] transition-colors flex items-center justify-center gap-2">
                    Send Message <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
