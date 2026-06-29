import { Star } from 'lucide-react';

export default function TestimonialCard({ name, role, text, rating }) {
  return (
    <div className="dm-surface dm-border bg-white rounded-2xl p-8 shadow-sm border hover:shadow-lg transition-shadow">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-[#c9a84c] text-[#c9a84c]" />
        ))}
      </div>
      <p className="text-gray-600 dm-muted text-sm leading-relaxed mb-6 italic">"{text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#8B6B0A] rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-semibold text-[#1a1205] dm-heading text-sm">{name}</div>
          <div className="text-xs text-gray-400 dm-muted">{role}</div>
        </div>
      </div>
    </div>
  );
}
