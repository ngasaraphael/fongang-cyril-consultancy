import { MapPin, Mail, Clock } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { CONTACT } from '../data/siteData';

export default function Contact() {
  return (
    <main className="pt-28">
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.82), rgba(26,18,5,0.82)), url('https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?w=1400&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-300 text-base"><span className="text-[#c9a84c]">Africa Gateway Consultancy</span> › Contact Us</p>
        </div>
      </section>

      <section className="py-24 bg-white dm-bg">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader eyebrow="Get In Touch" title="Let's Talk About Your Project" subtitle="Reach out to our team for an initial consultation — there's no obligation and we're happy to answer any questions." />

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { icon: MapPin, label: 'Head Office', value: CONTACT.address },
              { icon: Mail, label: 'Contact Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
              { icon: Clock, label: 'Office Hours', value: CONTACT.hours },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4 p-5 bg-[#faf5ec] dm-bg-alt rounded-2xl">
                <div className="w-12 h-12 bg-[#8B6B0A] rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#8B6B0A] uppercase tracking-wider mb-1">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm text-gray-600 dm-body [overflow-wrap:anywhere] hover:text-[#8B6B0A] transition-colors">{value.split('@')[0]}<wbr />@{value.split('@')[1]}</a>
                  ) : (
                    <p className="text-sm text-gray-600 dm-body">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
