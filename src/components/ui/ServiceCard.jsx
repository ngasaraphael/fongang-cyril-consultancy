import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ icon, title, description, id }) {
  const Icon = Icons[icon] || Icons.Gem;

  return (
    <div className="group dm-surface dm-border rounded-2xl p-7 shadow-sm border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
      <div className="w-14 h-14 bg-[#fdf6e3] dm-bg-alt rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#8B6B0A] transition-colors">
        <Icon size={24} className="text-[#8B6B0A] group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-lg font-bold text-[#1a1205] dm-heading mb-3">{title}</h3>
      <p className="text-sm text-gray-500 dm-muted leading-relaxed mb-5">{description}</p>
      <Link
        to={`/services#${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B0A] hover:gap-2.5 transition-all"
      >
        Learn More <ArrowRight size={14} />
      </Link>
    </div>
  );
}
