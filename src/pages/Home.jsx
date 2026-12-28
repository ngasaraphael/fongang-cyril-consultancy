import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import StatCounter from '../components/ui/StatCounter';
import ServiceCard from '../components/ui/ServiceCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import { STATS, SERVICES, TESTIMONIALS, PARTNER_COMPANIES } from '../data/siteData';
import { Link } from 'react-router-dom';
import goldCoinStacks from '../assets/gold-coin-stacks.jpg';
import goldBarsCoins from '../assets/gold-bars-coins.jpg';
import communityHandshake from '../assets/community-handshake.jpg';
import drillingCrew from '../assets/drilling-crew.jpg';

const MISSION_TABS = [
  {
    label: 'Our Mission',
    heading: 'Our Company Mission',
    paragraphs: [
      "Our mission is to serve as a trusted gateway to Central Africa's gold market, combining local knowledge, regional networks, and responsible business practices to facilitate exploration, investment, and gold transactions.",
    ],
  },
  {
    label: 'Our Vision',
    heading: 'Our Company Vision',
    paragraphs: [
      "We envision an Africa where mineral wealth is developed transparently, safely, and to the lasting benefit of the communities and nations that hold it. Africa Gateway Consultancy aims to be the continent's most trusted technical and regulatory partner for that transformation.",
      'By 2030, we aim to have supported over 200 mineral projects across Africa, setting the benchmark for how exploration, feasibility, and compliance work should be done on the continent.',
    ],
  },
  {
    label: 'Our Goal',
    heading: 'Our Company Goal',
    paragraphs: [
      'Our goal is simple: to move every project we touch — safely, profitably, and responsibly — from raw resource to realised value, without cutting corners on technical rigour or regulatory compliance.',
      'We measure our success not only in reports delivered, but in licences secured, financing unlocked, and communities that continue to benefit long after our engagement ends.',
    ],
  },
];

export default function Home() {
  const [activeMissionTab, setActiveMissionTab] = useState(0);
  const mission = MISSION_TABS[activeMissionTab];

  return (
    <main>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(26,18,5,0.88) 45%, rgba(26,18,5,0.4)), url(${goldCoinStacks})`,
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
              {['8 years of on-the-ground experience', 'Operations across Cameroon and Central Africa', 'ISO-compliant processes and reporting'].map((item) => (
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
              <img src={goldBarsCoins} alt="Gold bars and coins" className="rounded-2xl w-full h-[28rem] object-cover shadow-lg" />
              <div className="absolute bottom-4 left-4 bg-[#8B6B0A] text-white rounded-xl p-5 shadow-lg">
                <div className="text-3xl font-bold">08</div>
                <div className="text-xs text-gray-200 uppercase tracking-wider mt-1">Years of<br />Experience</div>
              </div>
            </div>
            <div>
              <SectionHeader eyebrow="Company About" title={<>One of the fastest ways to unlock <em>mineral success</em></>} center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Founded in Douala, Cameroon, in 2018, Africa Gateway Consultancy connects investors and businesses with opportunities in Cameroon's growing gold sector.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Since expanding operations to Bertoua in 2026, we have focused on gold exploration, mineral project facilitation, and connecting legitimate gold buyers and sellers within Cameroon and the wider Central African region.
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
                {MISSION_TABS.map((tab, i) => (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setActiveMissionTab(i)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${i === activeMissionTab ? 'bg-[#8B6B0A] text-white' : 'bg-white dm-surface text-gray-500 border border-gray-200 dm-border hover:border-[#8B6B0A] hover:text-[#8B6B0A]'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <h4 className="font-bold text-[#1a1205] dm-heading mb-3">{mission.heading}</h4>
              {mission.paragraphs.map((p, i) => (
                <p key={i} className={`text-gray-500 dm-muted text-sm leading-relaxed ${i < mission.paragraphs.length - 1 ? 'mb-4' : ''}`}>
                  {p}
                </p>
              ))}
            </div>
            <div className="space-y-6">
              <img src={communityHandshake} alt="Handshake at a community gathering" className="rounded-2xl w-full h-72 object-cover shadow-lg object-[50%_23%]" />
              <img src={drillingCrew} alt="Drilling crew working at a rig" className="rounded-2xl w-full h-72 object-cover object-[50%_40%] shadow-lg" />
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

      {/* PARTNER COMPANIES */}
      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Our Partners" title="Companies We Help to Obtain Permits and Offer Consultancy" subtitle="Mining companies we support with permitting, compliance, and technical consultancy across Africa." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_COMPANIES.map((c) => (
              <div key={c.name} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow h-72">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-white text-xl font-bold">{c.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Our Experiences" title="Trusted By Global Clients" subtitle="What our clients say about working with Africa Gateway Consultancy." />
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
