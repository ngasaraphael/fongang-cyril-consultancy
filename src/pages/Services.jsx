import { Search, FileText, Settings, Leaf, Shield, BarChart2, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { SERVICES } from '../data/siteData';
import drillRigControls from '../assets/drill-rig-controls.jpg';
import drillCoreSampling from '../assets/drill-core-sampling.jpg';
import rockSamples from '../assets/rock-samples-drill-pipes.jpg';
import drillingCrew from '../assets/drilling-crew.jpg';
import communityGathering from '../assets/community-gathering.jpg';
import goldBarsCoins from '../assets/gold-bars-coins.jpg';

const PROCESS = [
  { step: '01', title: 'Initial Consultation', text: 'We listen to understand your project stage, goals, and challenges before proposing anything.' },
  { step: '02', title: 'Scope & Proposal', text: 'A detailed technical scope and transparent fee proposal — no surprises.' },
  { step: '03', title: 'Field & Desktop Work', text: 'Our team executes to agreed scope using best-practice methodology and rigorous QA/QC.' },
  { step: '04', title: 'Reporting & Handover', text: 'Comprehensive, audit-ready deliverables with a full debrief and Q&A session.' },
];

const ENV_DELIVERABLES = [
  'Environmental & Social Impact Assessment (ESIA)',
  'Environmental Management Plans',
  'Baseline Surveys',
  'Biodiversity Assessments',
  'Stakeholder Engagement',
  'Rehabilitation Planning',
];

const COMPLIANCE_DELIVERABLES = [
  'Mining & exploration licence support',
  'Regulatory and compliance assistance',
  'Gold trading and export documentation support',
  'Community & stakeholder engagement',
  'Regulatory due diligence',
  'Artisanal & small-scale mining formalisation support',
  'Local project representation and government liaison',
];

export default function Services() {
  return (
    <main className="pt-28">
      {/* Hero */}
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.7), rgba(26,18,5,0.7)), url(${drillRigControls})`, backgroundSize: 'cover', backgroundPosition: 'center 22%' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-gray-300 text-base"><span className="text-[#c9a84c]">Africa Gateway Consultancy</span> › Services</p>
        </div>
      </section>

      {/* Service overview grid */}
      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="What We Offer"
            title="Full-Spectrum Mineral Consultancy"
            subtitle="Tailored solutions for every stage of your project's lifecycle — from grassroots exploration to commercial production."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => {
              const icons = { Search, FileText, Settings, Leaf, Shield, BarChart2 };
              const Icon = icons[s.icon] || Search;
              return (
                <a key={s.id} href={`#${s.id}`} className="bg-[#faf5ec] dm-bg-alt rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1 group block">
                  <div className="w-14 h-14 bg-white dm-surface rounded-xl flex items-center justify-center mb-5 shadow-sm group-hover:bg-[#8B6B0A] transition-colors">
                    <Icon size={24} className="text-[#8B6B0A] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1205] dm-heading mb-2">{s.title}</h3>
                  <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-3">{s.description}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B6B0A]">Learn more <ArrowRight size={12} /></span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MINERAL EXPLORATION ── */}
      <section id="exploration" className="py-24 bg-[#faf5ec] dm-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeader eyebrow="Service 01" title="Mineral Exploration" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Africa Gateway Consultancy provides gold exploration and geological project coordination across Cameroon and the wider Central African region. We lead local exploration activities from reconnaissance and target generation through sampling, geophysical surveys, and drill-target development.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Our responsibilities include field coordination, geological data collection, exploration programme management, stakeholder engagement, and project logistics. For advanced technical studies, resource estimation, laboratory analysis, and feasibility studies, we work with specialist partners including SGS and SRK Consulting.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Our goal is to identify promising mineral opportunities and advance them toward technically credible, investment-ready projects.
              </p>
              <ul className="space-y-2 mb-8">
                {['Reconnaissance & target generation', 'Sampling & geophysical surveys', 'Drill-target development', 'Field coordination & geological data collection', 'Exploration programme management & logistics'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Button to="/contact" showArrow>Discuss Your Project</Button>
            </div>
            <img src={drillCoreSampling} alt="Checking drill core samples beside a drill rig" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
          </div>
        </div>
      </section>

      {/* ── FEASIBILITY STUDIES ── */}
      <section id="feasibility" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <img src={rockSamples} alt="Examining rock samples beside stacked drill pipes" className="rounded-2xl w-full h-96 object-cover shadow-lg object-[80%_50%]" />
            <div>
              <SectionHeader eyebrow="Service 02" title="Feasibility Studies" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                A well-executed feasibility study is the foundation of every successful mine financing. Our multidisciplinary team produces scoping, pre-feasibility, and bankable feasibility studies that meet the standards demanded by lenders, equity investors, and stock exchange requirements.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                We manage and integrate all technical disciplines — geology, mining, metallurgy, infrastructure, environment, and economics — into a single coherent document that tells your project's story with credibility and rigour.
              </p>
              <ul className="space-y-2 mb-8">
                {['Scoping studies (order-of-magnitude)', 'Pre-Feasibility Studies (PFS)', 'Definitive / Bankable Feasibility Studies (DFS)', 'Capital & operating cost estimation', 'Financial modelling & sensitivity analysis'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Button to="/contact" showArrow>Request a Proposal</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECT MANAGEMENT ── */}
      <section id="management" className="py-24 bg-[#faf5ec] dm-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeader eyebrow="Service 03" title="Project Management" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                From first drill hole through to commissioning, our project management team acts as owner's engineer or independent project manager. We provide the technical oversight and programme management discipline that keeps African mining projects on time and on budget.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                With experience managing projects across challenging jurisdictions, we understand the procurement, logistics, and community dynamics that make or break project delivery in Africa.
              </p>
              <ul className="space-y-2 mb-8">
                {["Owner's engineer & technical oversight", 'Contractor tendering & management', 'Progress reporting & schedule control', 'Cost tracking & variance analysis', 'Commissioning & ramp-up support'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Button to="/contact" showArrow>Talk to Our Team</Button>
            </div>
            <img src={drillingCrew} alt="Drilling crew working at a rig" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
          </div>
        </div>
      </section>

      {/* ── ENVIRONMENTAL ADVISORY ── */}
      <section id="environmental" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&q=80" alt="Environmental advisory" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
            <div>
              <SectionHeader eyebrow="Service 04" title="Environmental Advisory" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Africa Gateway Consultancy coordinates environmental and social assessments for mineral projects across Cameroon, helping clients integrate responsible environmental management into project development.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Our services include ESIA, environmental management plans, baseline surveys, biodiversity assessments, stakeholder engagement, and rehabilitation planning.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                For specialized environmental studies and regulatory compliance, we work with accredited environmental consultants in Cameroon, including Bioconcept International, while Africa Gateway manages local coordination and project integration.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                {ENV_DELIVERABLES.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0 mt-0.5" />{item}
                  </div>
                ))}
              </div>
              <Button to="/contact" showArrow>Get an ESIA Quote</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE & LICENSING ── */}
      <section id="compliance" className="py-24 bg-[#faf5ec] dm-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeader eyebrow="Service 05" title="Compliance & Licensing" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Navigating Cameroon's gold sector requires more than technical expertise—it requires a deep understanding of regulations, local communities, government procedures, and the realities of the gold business.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Africa Gateway Consultancy helps clients navigate the regulatory and operational requirements of gold exploration, development, and trading in Cameroon. We coordinate licensing and permitting, regulatory documentation, local stakeholder engagement, community relations, and compliance requirements, helping projects operate responsibly and within the applicable legal framework.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Our local knowledge allows us to bridge the gap between investors, government authorities, local communities, project owners, and gold-market participants—reducing regulatory risk and creating a smoother path from opportunity to execution.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                {COMPLIANCE_DELIVERABLES.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0 mt-0.5" />{item}
                  </div>
                ))}
              </div>
              <Button to="/contact" showArrow>Speak to a Specialist</Button>
            </div>
            <img src={communityGathering} alt="People meeting at a community gathering" className="rounded-2xl w-full h-96 object-cover shadow-lg object-[50%_25%]" />
          </div>
        </div>
      </section>

      {/* ── GOLD TRADING ADVISORY ── */}
      <section id="trading" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <img src={goldBarsCoins} alt="Gold bars and coins" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
            <div>
              <SectionHeader eyebrow="Service 06" title="Gold Trading Advisory" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Understanding the gold market requires strong knowledge of local supply, pricing, regulations, buyers, logistics, and the realities of doing business in Cameroon.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Africa Gateway Consultancy facilitates connections between legitimate gold producers, sellers, buyers, investors, and international trading partners, helping clients navigate the commercial and regulatory aspects of gold transactions.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Our focus is to create trusted, compliant, and commercially viable connections across Cameroon and the Central African gold market.
              </p>
              <ul className="space-y-2 mb-8">
                {['Gold market intelligence & pricing guidance', 'Buyer and seller identification', 'Transaction facilitation & commercial negotiations', 'Export documentation & logistics coordination', 'Supply-chain and transaction due diligence', 'Gold project and offtake opportunities'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Button to="/contact" showArrow>Discuss Your Offtake</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-[#8B6B0A]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="How We Work" title="Our Engagement Process" subtitle="A clear, structured approach designed to deliver certainty and value at every stage." light />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map(({ step, title, text }) => (
              <div key={step} className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white">
                <div className="text-4xl font-bold text-[#c9a84c] mb-4">{step}</div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dm-bg">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <SectionHeader eyebrow="Get Started" title="Ready to Discuss Your Project?" subtitle="Our team is ready to provide expert guidance tailored to your specific mineral project needs." />
          <Button to="/contact" showArrow>Contact Our Team</Button>
        </div>
      </section>
    </main>
  );
}
