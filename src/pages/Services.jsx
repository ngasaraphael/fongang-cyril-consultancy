import { Search, FileText, Settings, Leaf, Shield, BarChart2, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { SERVICES } from '../data/siteData';

const PROCESS = [
  { step: '01', title: 'Initial Consultation', text: 'We listen to understand your project stage, goals, and challenges before proposing anything.' },
  { step: '02', title: 'Scope & Proposal', text: 'A detailed technical scope and transparent fee proposal — no surprises.' },
  { step: '03', title: 'Field & Desktop Work', text: 'Our team executes to agreed scope using best-practice methodology and rigorous QA/QC.' },
  { step: '04', title: 'Reporting & Handover', text: 'Comprehensive, audit-ready deliverables with a full debrief and Q&A session.' },
];

const ENV_DELIVERABLES = [
  'Environmental & Social Impact Assessment (ESIA)',
  'Environmental Management Plan (EMP)',
  'Biodiversity Offset & Mitigation Strategy',
  'Baseline Environmental Surveys',
  'Stakeholder Engagement Reports',
  'ISO 14001 Gap Analysis & Implementation',
  'Acid Rock Drainage & Tailings Assessment',
  'Post-Closure Rehabilitation Planning',
];

const COMPLIANCE_DELIVERABLES = [
  'Mining Licence Applications & Renewals',
  'Artisanal & Small-Scale Mining (ASM) Formalisation',
  'Regulatory Due Diligence for Investors',
  'Compliance Audit & Gap Reports',
  'Export Permit & Documentation Assistance',
  'Community Development Agreement (CDA) Drafting',
  'Health, Safety & Environment (HSE) Policy Review',
  'OECD / ICGLR Conflict-Free Mineral Certification',
];

export default function Services() {
  return (
    <main className="pt-28">
      {/* Hero */}
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.82), rgba(26,18,5,0.82)), url('https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1400&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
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
                Africa Gateway Consultancy delivers comprehensive geological surveys and resource assessments across sub-Saharan Africa. From regional reconnaissance to drill-ready target definition, we apply modern remote sensing, geochemistry, and geophysical techniques to reduce exploration risk.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                Our exploration geologists have operated in over twelve countries, understanding the unique geological terranes and logistical environments that define African exploration. We produce all work to NI 43-101 and JORC Code standards.
              </p>
              <ul className="space-y-2 mb-8">
                {['Regional geological mapping & remote sensing', 'Soil geochemistry & stream sediment surveys', 'Ground & airborne geophysics', 'Drill targeting & programme management', 'Resource estimation (NI 43-101 / JORC)'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dm-body">
                    <CheckCircle2 size={15} className="text-[#8B6B0A] shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Button to="/contact" showArrow>Discuss Your Project</Button>
            </div>
            <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&q=80" alt="Mineral exploration" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
          </div>
        </div>
      </section>

      {/* ── FEASIBILITY STUDIES ── */}
      <section id="feasibility" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <img src="https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?w=700&q=80" alt="Feasibility studies" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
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
            <img src="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=700&q=80" alt="Project management" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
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
                Responsible mining demands rigorous environmental management. Our environmental scientists and social specialists deliver assessments and management plans that meet international standards — IFC Performance Standards, Equator Principles, and national regulatory requirements — while protecting the ecosystems and communities that host your project.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                We work proactively with operators to embed environmental stewardship into project design, not just compliance documentation. The result is a stronger social licence, lower risk of regulatory delays, and a project that investors and lenders can back with confidence.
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
                Navigating the regulatory landscape of African mining jurisdictions requires deep local knowledge and strong government relationships. Our compliance and licensing specialists have worked inside and alongside regulatory authorities in Cameroon, Uganda, DRC, Zambia, Ghana, and beyond — giving our clients a genuine procedural advantage.
              </p>
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-6">
                We guide clients through the full licence lifecycle: from initial application and community engagement through to renewal, transfer, and conversion. We also support investors conducting regulatory due diligence on acquisition targets and help operators achieve conflict-mineral free certification under OECD and ICGLR frameworks.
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
            <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&q=80" alt="Compliance and licensing" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
          </div>
        </div>
      </section>

      {/* ── COMMODITY TRADING ADVISORY ── */}
      <section id="trading" className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&q=80" alt="Commodity trading advisory" className="rounded-2xl w-full h-96 object-cover shadow-lg" />
            <div>
              <SectionHeader eyebrow="Service 06" title="Commodity Trading Advisory" center={false} />
              <p className="text-gray-500 dm-muted text-sm leading-relaxed mb-4">
                Understanding market dynamics is as important as understanding geology. Our commodity advisors provide real-time intelligence on pricing, offtake structures, and buyer networks for gold, copper, cobalt, tantalum, and other critical minerals produced across Africa.
              </p>
              <ul className="space-y-2 mb-8">
                {['Commodity price forecasting & market analysis', 'Offtake agreement structuring & negotiation', 'Buyer identification & introduction', 'Revenue optimisation strategies', 'Export logistics & chain-of-custody advisory'].map((item) => (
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
