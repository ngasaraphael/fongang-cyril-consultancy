import SectionHeader from '../components/ui/SectionHeader';
import { MapPin } from 'lucide-react';

const ALL_PROJECTS = [
  { title: 'Kitwe Copper Belt Assessment', country: 'Zambia', type: 'Feasibility Study', year: '2023', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', description: 'Independent technical review and updated resource estimate for a copper project in the Copperbelt Province.' },
  { title: 'Liptako Gold Corridor', country: 'Burkina Faso', type: 'Exploration', year: '2022', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80', description: 'Regional-scale soil geochemistry and airborne geophysics programme covering 450 km².' },
  { title: 'Katanga Cobalt Project', country: 'DRC', type: 'Project Management', year: '2022', image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=600&q=80', description: "Owner's engineer services for a junior miner developing a cobalt-copper deposit in Katanga." },
  { title: 'Volta River Basin ESIA', country: 'Ghana', type: 'Environmental Advisory', year: '2021', image: 'https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?w=600&q=80', description: 'Full environmental and social impact assessment for a placer gold operation in the Brong-Ahafo region.' },
  { title: 'Niobium Prospect Scoping', country: 'Uganda', type: 'Feasibility Study', year: '2021', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80', description: 'Scoping study and preliminary economic assessment for a rare earth and niobium prospect.' },
  { title: 'Tanzanite Licence Portfolio', country: 'Tanzania', type: 'Compliance & Licensing', year: '2020', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', description: 'Compliance audit and mining licence renewal for a coloured gemstone portfolio in Arusha Region.' },
];

export default function Projects() {
  return (
    <main className="pt-28">
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.82), rgba(26,18,5,0.82)), url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Projects</h1>
          <p className="text-gray-300 text-base"><span className="text-[#c9a84c]">Fongang Cyril Consultancy</span> › Projects</p>
        </div>
      </section>

      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Our Portfolio" title="Landmark Engagements Across Africa" subtitle="A selection of completed projects that demonstrate the breadth and depth of our expertise." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ALL_PROJECTS.map((p) => (
              <div key={p.title} className="group rounded-2xl overflow-hidden border border-gray-100 dm-border shadow-sm hover:shadow-xl transition-shadow">
                <div className="relative overflow-hidden h-52">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#8B6B0A] text-white text-xs font-semibold px-3 py-1 rounded-full">{p.type}</span>
                    <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full">{p.year}</span>
                  </div>
                </div>
                <div className="p-6 bg-white dm-surface">
                  <h3 className="font-bold text-[#1a1205] dm-heading mb-1">{p.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-[#8B6B0A] mb-3"><MapPin size={12} />{p.country}</div>
                  <p className="text-sm text-gray-500 dm-muted leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
