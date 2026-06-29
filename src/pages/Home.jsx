import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import StatCounter from '../components/ui/StatCounter';
import ServiceCard from '../components/ui/ServiceCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import { STATS, SERVICES, TESTIMONIALS, PROJECTS } from '../data/siteData';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(26,18,5,0.88) 45%, rgba(26,18,5,0.4)), url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-32 lg:py-40">
          <div className="max-w-2xl">
            <span className="inline-block bg-[#c9a84c]/20 text-[#c9a84c] text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-6">
              Africa's Mineral Experts
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Unlocking Africa's{' '}
              <span className="italic text-[#c9a84c]">Mineral Potential</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              From exploration to export, we provide end-to-end mineral consultancy services grounded in technical excellence, ethical practice, and deep African market knowledge.
            </p>
            <ul className="space-y-2.5 mb-10">
              {['15+ years of on-the-ground expertise', 'Operations across 12 African countries', 'ISO-compliant processes and reporting'].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-200">
                  <CheckCircle2 size={16} className="text-[#c9a84c] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Button to="/services" showArrow>Explore Our Services</Button>
              <Button to="/contact" variant="outline-white">Get a Free Quote</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80" alt="Mining operations" className="rounded-2xl w-full h-64 object-cover" />
                <img src="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=500&q=80" alt="Mineral samples" className="rounded-2xl w-full h-64 object-cover mt-8" />
              </div>
              <div className="absolute bottom-4 left-4 bg-[#8B6B0A] text-white rounded-xl p-5 shadow-lg">
                <div className="text-3xl font-bold">15<span className="text-[#c9a84c]">+</span></div>
                <div className="text-xs text-gray-200 uppercase tracking-wider mt-1">Years of<br />Experience</div>
              </div>
            </div>
            <div>
              <SectionHeader eyebrow="Company About" title={<>One of the fastest ways to unlock <em>mineral success</em></>} center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Fongang Cyril Consultancy partners with mining companies, exploration firms, and investors across sub-Saharan Africa. We bring technical rigour, regulatory expertise, and decades of field experience to every engagement — from grassroots exploration through to project delivery.
              </p>
              <div className="font-semibold text-[#1a1205] dm-heading text-sm mb-3">Our Core Specialisations:</div>
              <div className="grid grid-cols-2 gap-2 mb-8">
                {['Emergency Solutions 24/7', 'Transparent Reporting', 'Competitive Fee Structures', 'Experienced Technical Team'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Button to="/about" showArrow>Learn More About Us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#8B6B0A] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s) => <StatCounter key={s.label} {...s} />)}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-24 bg-[#faf5ec] dm-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeader eyebrow="About Mission" title={<>Our Main Goal: Serving <em>Local & Global Clients</em></>} center={false} />
              <div className="flex gap-2 mb-6 flex-wrap">
                {['Our Mission', 'Our Vision', 'Our Goal'].map((tab, i) => (
                  <span key={tab} className={`px-4 py-2 rounded-full text-sm font-semibold cursor-default ${i === 0 ? 'bg-[#8B6B0A] text-white' : 'bg-white dm-surface text-gray-500 border border-gray-200 dm-border'}`}>
                    {tab}
                  </span>
                ))}
              </div>
              <h4 className="font-bold text-[#1a1205] dm-heading mb-3">Our Company Mission</h4>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Africa holds vast mineral wealth that, when responsibly developed, can drive transformative economic growth. Our mission is to be the trusted bridge between mineral resources and the capital, expertise, and governance needed to unlock that potential.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed">
                We operate with absolute transparency, rigorous technical standards, and a deep respect for the communities in which we work. Every project we take on is an opportunity to demonstrate that responsible mining and commercial success are complementary.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?w=700&q=80" alt="Team collaborating" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="What We Do" title="Comprehensive Mineral Consultancy Services" subtitle="From exploration geology to regulatory compliance, our multidisciplinary team delivers the expertise your project needs at every stage." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => <ServiceCard key={s.id} {...s} />)}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 bg-[#faf5ec] dm-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Our Portfolio" title="Featured Projects" subtitle="A selection of landmark engagements across the continent." />
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {PROJECTS.map((p) => (
              <div key={p.title} className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                <div className="relative overflow-hidden h-56">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#8B6B0A] text-white text-xs font-semibold px-3 py-1 rounded-full">{p.type}</span>
                  </div>
                </div>
                <div className="bg-white dm-surface p-5">
                  <h3 className="font-bold text-[#1a1205] dm-heading mb-1">{p.title}</h3>
                  <p className="text-sm text-gray-400 dm-muted">{p.country}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button to="/projects" variant="outline" showArrow>View All Projects</Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Our Experiences" title="Trusted By Global Clients" subtitle="What our clients say about working with Fongang Cyril Consultancy." />
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => <TestimonialCard key={t.name} {...t} />)}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20" style={{ backgroundImage: `linear-gradient(135deg, #8B6B0A 0%, #1a1205 100%)` }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Advance Your Mineral Project?</h2>
          <p className="text-gray-300 text-base mb-8 max-w-xl mx-auto">
            Get in touch with our team of experts for a free initial consultation. We'll help you assess your project and chart the right path forward.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button to="/contact" variant="white" showArrow>Start a Conversation</Button>
            <Button to="/services" variant="outline-white">View Our Services</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
