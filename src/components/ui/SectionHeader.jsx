export default function SectionHeader({ eyebrow, title, subtitle, light = false, center = true }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className={`text-xs font-bold tracking-[0.2em] uppercase mb-3 block ${light ? 'text-[#c9a84c]' : 'text-[#8B6B0A]'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl lg:text-4xl font-bold leading-tight dm-heading ${light ? 'text-white' : 'text-[#1a1205]'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed max-w-2xl dm-muted ${center ? 'mx-auto' : ''} ${light ? 'text-gray-300' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
