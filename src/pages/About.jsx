import { CheckCircle2, Award, Users, Target, Eye } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import StatCounter from '../components/ui/StatCounter';
import { STATS } from '../data/siteData';
import explorationCamp from '../assets/exploration-camp.jpg';

const VALUES = [
  { icon: Award, title: 'Integrity', text: 'We hold ourselves to the highest ethical standards in every client engagement, data report, and business relationship.' },
  { icon: Target, title: 'Excellence', text: 'Our multidisciplinary team delivers work that stands up to international technical scrutiny — every time.' },
  { icon: Users, title: 'Partnership', text: 'We work alongside our clients as genuine partners, not vendors. Your success is the measure of ours.' },
  { icon: Eye, title: 'Transparency', text: 'Clear communication, honest assessments, and no hidden agendas. We tell clients what they need to hear, not what they want to.' },
];

export default function About() {
  return (
    <main className="pt-28">
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.82), rgba(26,18,5,0.82)), url('https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?w=1400&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-gray-300 text-base"><span className="text-[#c9a84c]">Africa Gateway Consultancy</span> › About Us</p>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <img src={explorationCamp} alt="Two men at an exploration camp with a drill rig behind them" className="rounded-2xl w-full h-96 object-cover" />
              <div className="absolute -bottom-6 -right-6 bg-[#8B6B0A] text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <div className="text-4xl font-bold">08</div>
                <div className="text-xs uppercase tracking-wider text-gray-200 mt-1">Years of<br />Experience</div>
              </div>
            </div>
            <div>
              <SectionHeader eyebrow="Our Story" title="Your Gateway to Central Africa's Gold Market" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Founded in Douala, Cameroon, in 2018, Africa Gateway Consultancy connects investors and businesses with opportunities in Cameroon's growing gold sector.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Since expanding operations to Bertoua in 2026, we have focused on gold exploration, mineral project facilitation, and connecting legitimate gold buyers and sellers within Cameroon and the wider Central African region.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Our mission is to serve as a trusted gateway to Central Africa's gold market, combining local knowledge, regional networks, and responsible business practices to facilitate exploration, investment, and gold transactions.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {['Gold exploration', 'Mineral project facilitation', 'Gold buyer & seller connections', 'Responsible business practices'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />{item}
                  </div>
                ))}
              </div>
              <Button to="/contact" showArrow>Work With Us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#8B6B0A] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s) => <StatCounter key={s.label} {...s} />)}
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="py-24 bg-[#faf5ec] dm-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="What Drives Us" title="Our Core Values" subtitle="The principles that guide every engagement, every report, and every relationship." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white dm-surface rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-[#fdf6e3] dm-bg-alt rounded-xl flex items-center justify-center mx-auto mb-5">
                  <Icon size={24} className="text-[#8B6B0A]" />
                </div>
                <h3 className="font-bold text-[#1a1205] dm-heading mb-3">{title}</h3>
                <p className="text-sm text-gray-500 dm-muted leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
