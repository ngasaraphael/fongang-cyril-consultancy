import { CheckCircle2, Award, Users, Target, Eye } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import StatCounter from '../components/ui/StatCounter';
import { STATS } from '../data/siteData';

const TEAM = [
  { name: 'Dr. Amara Diallo', role: 'Chief Executive Officer', bio: 'PhD in Economic Geology (Wits). 20 years leading mineral projects across West and Central Africa.' },
  { name: 'Eng. Kofi Mensah', role: 'Head of Exploration', bio: 'BSc Mining Engineering (KNUST), MSc (UCT). Specialist in airborne geophysics and resource estimation.' },
  { name: 'Dr. Fatima Osei', role: 'Environmental Director', bio: 'Environmental Scientist with expertise in ESIA, biodiversity offsets, and ISO 14001 compliance.' },
  { name: 'Mr. Brian Ssemakula', role: 'Regulatory Affairs Lead', bio: "Former senior officer at Uganda's Directorate of Geological Survey and Mines. 15 years in compliance." },
];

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
              <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&q=80" alt="Our story" className="rounded-2xl w-full h-96 object-cover" />
              <div className="absolute -bottom-6 -right-6 bg-[#8B6B0A] text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <div className="text-4xl font-bold">15<span className="text-[#c9a84c]">+</span></div>
                <div className="text-xs uppercase tracking-wider text-gray-200 mt-1">Years of<br />Excellence</div>
              </div>
            </div>
            <div>
              <SectionHeader eyebrow="Our Story" title="Built on Decades of African Mineral Expertise" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Founded in 2009 in Kampala, Uganda, Africa Gateway Consultancy was established by a team of geologists and mining engineers who saw a critical gap in the market: African mineral projects needed world-class technical expertise delivered with a deep understanding of local contexts, regulations, and communities.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Over fifteen years, we have grown from a boutique geological practice into a full-spectrum mineral consultancy with a presence in twelve countries. Our clients range from junior explorers to major mining houses, as well as development finance institutions and governments seeking independent technical opinions.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {['Grassroots exploration', 'NI 43-101 / JORC reporting', 'Environmental & social impact', 'Regulatory compliance'].map((item) => (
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

      {/* Team */}
      <section id="team" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Our People" title="Meet the Leadership Team" subtitle="Seasoned professionals with deep technical expertise and African market knowledge." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="group bg-white dm-surface rounded-2xl overflow-hidden border border-gray-100 dm-border shadow-sm hover:shadow-lg transition-shadow text-center">
                <div className="h-40 bg-gradient-to-br from-[#8B6B0A] to-[#1a1205] flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                    {member.name.split(' ').pop().charAt(0)}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#1a1205] dm-heading text-sm mb-1">{member.name}</h3>
                  <p className="text-xs text-[#8B6B0A] font-semibold mb-3">{member.role}</p>
                  <p className="text-xs text-gray-400 dm-muted leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
