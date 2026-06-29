import SectionHeader from '../components/ui/SectionHeader';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const POSTS = [
  { title: "Critical Minerals and Africa's Role in the Global Energy Transition", date: 'June 15, 2025', category: 'Industry Insights', excerpt: 'As the world pivots to clean energy, demand for cobalt, lithium, and manganese is surging. We examine what this means for African producers and how to position your project for success.', image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=600&q=80' },
  { title: 'Navigating Mining Regulations in East Africa: A 2025 Overview', date: 'May 28, 2025', category: 'Regulatory', excerpt: 'Regulatory frameworks in Uganda, Tanzania, and Kenya have evolved significantly. This guide breaks down the key changes and what they mean for project timelines and compliance.', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80' },
  { title: 'The Role of Independent Technical Reports in Securing Mining Finance', date: 'April 10, 2025', category: 'Finance & Investment', excerpt: 'Lenders and equity investors increasingly rely on rigorous NI 43-101 and JORC-compliant reports. We explain how a quality technical report de-risks your capital raise.', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80' },
];

export default function Blog() {
  return (
    <main className="pt-28">
      <section
        className="py-20 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(26,18,5,0.82), rgba(26,18,5,0.82)), url('https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1400&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Latest News</h1>
          <p className="text-gray-300 text-base"><span className="text-[#c9a84c]">Fongang Cyril Consultancy</span> › Blog</p>
        </div>
      </section>

      <section className="py-24 bg-white dm-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Latest News Update" title="Insights from Our Experts" subtitle="Industry analysis, regulatory updates, and technical guidance from the Fongang Cyril team." />
          <div className="grid md:grid-cols-3 gap-7">
            {POSTS.map((post) => (
              <article key={post.title} className="group rounded-2xl overflow-hidden border border-gray-100 dm-border shadow-sm hover:shadow-xl transition-shadow">
                <div className="relative overflow-hidden h-52">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-4 left-4 bg-[#8B6B0A] text-white text-xs font-semibold px-3 py-1 rounded-full">{post.category}</span>
                </div>
                <div className="p-6 bg-white dm-surface">
                  <p className="text-xs text-gray-400 dm-muted mb-2">{post.date}</p>
                  <h3 className="font-bold text-[#1a1205] dm-heading text-base mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-sm text-gray-500 dm-muted leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <Link to="#" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B0A] hover:gap-2.5 transition-all">
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
